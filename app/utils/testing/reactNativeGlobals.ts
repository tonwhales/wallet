// React Native defines `window` (without addEventListener). react-query reads its absence as
// "server" and then never starts refetch timers, so import this before react-query in specs
(globalThis as any).window = globalThis;

export { };
