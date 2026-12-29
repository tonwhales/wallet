import '../../../utils/testing/reactNativeGlobals';
import { render } from '../../../utils/testing/renderer';
import { solanaFetch } from '../../solana/preflight';
import { useSolanaClients } from './useSolanaClient';

const mockConnections: unknown[][] = [];
jest.mock('..', () => ({ useNetwork: () => ({ isTestnet: false }) }));
jest.mock('@assets/keys.json', () => ({}), { virtual: true });
jest.mock('@solana/web3.js', () => ({
    Connection: class { constructor(...args: unknown[]) { mockConnections.push(args); } }
}));

// Without it a payment could unlock after a hidden HTTP 429 retry
it('tracks rate limits on both the primary and the fallback RPC', async () => {
    const Clients = () => { useSolanaClients(); return null; };
    const { unmount } = await render(<Clients />);
    expect(mockConnections.map(([, config]) => config)).toEqual([{ fetch: solanaFetch }, { fetch: solanaFetch }]);
    await unmount();
});
