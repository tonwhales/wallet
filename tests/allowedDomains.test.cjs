// From wallet root: node --test tests/allowedDomains.test.cjs
const ts = require("typescript"),
  fs = require("fs"),
  assert = require("node:assert/strict"),
  test = require("node:test");
function load(path, mocks = {}, slice = (x) => x) {
  const code = ts.transpileModule(slice(fs.readFileSync(path, "utf8")), {
    fileName: path,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.React,
      esModuleInterop: true,
    },
  }).outputText;
  const out = {};
  new Function("exports", "require", code)(
    out,
    (id) => mocks[id] ?? require(id),
  );
  return out;
}
const engine = "app/engine/",
  clients = { queryClient: { getQueryCache: () => ({}) } },
  noop = () => {};
let response, cached, opts;
const api = load(engine + "api/fetchAllowedDomains.ts", {
  "../clients": clients,
  axios: {
    get: async () => {
      if (response instanceof Error) throw response;
      return response;
    },
  },
});
const hooks = load(engine + "hooks/dapps/useAllowedDomains.ts", {
  "../../clients": clients,
  "../../api/fetchAllowedDomains": api,
  "../../queries": { Queries: { AllowedDomains: () => [] } },
  "../../utils/getQueryData": { getQueryData: () => cached },
  "@tanstack/react-query": {
    useQuery: (o) => {
      opts = o;
      return { data: cached };
    },
  },
});
const extract = load(engine + "utils/extractDomain.ts");
const nav = load(
  "app/fragments/apps/components/protect/protectNavigation.ts",
  {
    "../../../../engine/utils/extractDomain": extract,
    "../../../../engine/hooks/dapps/useAllowedDomains": hooks,
  },
);
const app = "https://app.test",
  url = "https://frame.test",
  valid = { status: 200, data: { domains: ["frame.test", ".group.test"] } };
async function refresh(res) {
  response = res;
  hooks.useAllowedDomains();
  cached = await opts.queryFn();
}
test("cold failure rejects and retries", async () => {
  cached = null;
  assert.equal(hooks.useAllowedDomains().hasConfig, false);
  cached = undefined;
  assert.equal(hooks.useAllowedDomains().hasConfig, false);
  await assert.rejects(refresh(new Error("offline")));
  assert(!nav.protectNavigation(url, app));
  assert.equal(hooks.useAllowedDomains().hasConfig, false);
  assert(opts.retry > 0);
  await refresh(valid);
  assert.equal(hooks.useAllowedDomains().hasConfig, true);
  assert(nav.protectNavigation(url, app));
});
test("valid, suffix and unknown", async () => {
  await refresh(valid);
  assert.equal(hooks.useAllowedDomains().hasConfig, true);
  assert(nav.protectNavigation(url, app));
  assert(nav.protectNavigation("https://a.group.test", app));
  assert(!nav.protectNavigation("https://badgroup.test", app));
  assert(!nav.protectNavigation(url + ".evil.test", app));
});
for (const [name, res] of Object.entries({
  offline: new Error("offline"),
  http: { status: 503 },
  malformed: { status: 200, data: { domains: [123] } },
  pattern: { status: 200, data: { domains: [".test"] } },
}))
  test(name + " keeps last valid", async () => {
    await refresh(valid);
    await assert.rejects(refresh(res));
    assert.equal(hooks.useAllowedDomains().hasConfig, true);
    assert(nav.protectNavigation(url, app));
    assert(!nav.protectNavigation("https://unknown.test", app));
  });
test("blocked child never handed to browser", () => {
  const { run } = load(
    "app/fragments/holders/components/HoldersAppComponent.tsx",
    {},
    (s) =>
      "export function run(endpoint,extractDomain,protectNavigation,Linking,resolveUrl,linkNavigator,isTestnet){return " +
      s
        .split("const loadWithRequest = useCallback(")[1]
        .split("}, [endpoint")[0] +
      "}}",
  );
  const opened = [];
  const handler = run(
    app,
    extract.extractDomain,
    nav.protectNavigation,
    { openURL: (x) => opened.push(x) },
    noop,
    noop,
    false,
  );
  const unknown = "https://unknown.invalid";
  assert.equal(handler({ url: unknown, isTopFrame: false }), false);
  assert.equal(opened.length, 0);
  handler({ url: unknown, isTopFrame: true });
  assert.deepEqual(opened, [unknown]);
});
