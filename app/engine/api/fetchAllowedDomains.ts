import axios from "axios";
import { z } from "zod";
import { whalesConnectEndpoint } from "../clients";

// Exact hosts or a leading-dot suffix. Reject the whole update on a bad entry.
const hostPattern = z.string().max(254).refine(pattern => {
    const labels = (pattern.startsWith('.') ? pattern.slice(1) : pattern).split('.');
    return labels.length >= 2 && labels.every(label =>
        /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label)
    );
});

const allowedDomainsCodec = z.object({ domains: z.array(hostPattern) });
export type AllowedDomains = z.infer<typeof allowedDomainsCodec>;

export async function fetchAllowedDomains(): Promise<AllowedDomains> {
    // A successful null would replace the last good query and suppress retries.
    const res = await axios.get(`${whalesConnectEndpoint}/protect/allowed-domains`, { timeout: 10000 });
    if (res.status !== 200) {
        throw new Error('Allowed domains unavailable');
    }
    return allowedDomainsCodec.parse(res.data);
}
