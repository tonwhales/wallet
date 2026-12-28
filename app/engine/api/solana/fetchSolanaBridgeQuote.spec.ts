import axios from "axios";
import { bridgeSources, fetchSolanaBridgeQuote, getBridgeTarget } from "./fetchSolanaBridgeQuote";

jest.mock('axios');
const post = axios.post as jest.Mock;
const base = bridgeSources[0];
const mint = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';
const path = '/bridge/base/usdc/solana/usdc/';

function example() {
    return {
        executable: false, submitted: false, warning: null, reviewUrl: path, amount: '100000000',
        minOut: '99123450', outAmount: '99200000', expiresAt: Date.now() + 25000,
        source: { chainId: base.chainId, address: base.usdc, symbol: 'USDC', decimals: 6, isVerified: true },
        destination: { chainId: 'solana:mainnet', address: mint, symbol: 'USDC', decimals: 6, isVerified: true },
        fee: {
            state: 'quoted', basis: 'source-input', bps: 40, expectedBaseUnits: '400000',
            sourceAsset: base.usdc, chainId: base.chainId
        },
        additionalSourceFee: { amount: '1000000000000000', decimals: 18, symbol: 'ETH' }
    };
}

function quote(data: unknown, target: 'SOL' | 'USDC' = 'USDC') {
    post.mockResolvedValueOnce({ data: { resource: 'agent.bridgeQuote', state: 'available', data } });
    return fetchSolanaBridgeQuote(base, target, new AbortController().signal);
}

describe('Solana receive bridge', () => {
    it('only accepts native SOL and the exact USDC mainnet mint', () => {
        expect(getBridgeTarget()).toBe('SOL');
        expect(getBridgeTarget({ mint })).toBe('USDC');
        expect(getBridgeTarget({ mint: 'USDC' })).toBeNull();
        expect(getBridgeTarget({ mint: mint.toLowerCase() })).toBeNull();
    });

    it('sends a fixed example without a recipient and separates the extra charge', async () => {
        const result = await quote(example());
        expect(post.mock.calls[0][1]).toEqual({
            sourceChain: 'evm:8453', destinationChain: 'solana:mainnet',
            from: base.usdc, to: mint, slippageBps: 50, amount: '100000000'
        });
        expect(result).toMatchObject({
            minimum: '99.12345 USDC', sourceFee: '0.001 ETH', url: 'https://www.bitpont.com' + path
        });
    });

    it('uses the native SOL address and nine decimals', async () => {
        const data = example();
        const result = await quote({
            ...data, reviewUrl: '/bridge/base/usdc/solana/sol/', minOut: '1000000001', outAmount: '1001000000',
            destination: { ...data.destination, address: '11111111111111111111111111111111', symbol: 'SOL', decimals: 9 }
        }, 'SOL');
        expect(result.minimum).toBe('1.000000001 SOL');
    });

    it.each([
        { reviewUrl: 'https://example.org' },
        { amount: '100' },
        { executable: true },
        { submitted: true },
        { warning: 'value loss' },
        { expiresAt: 0 },
        { minOut: '99200001' },
        { outAmount: '100000001' },
        { minOut: '0.1' },
        { source: { ...example().source, chainId: 'evm:1' } },
        { destination: { ...example().destination, address: 'USDC' } },
        { destination: { ...example().destination, isVerified: false } },
        { fee: { ...example().fee, expectedBaseUnits: '500000' } },
        { additionalSourceFee: null },
        { additionalSourceFee: { ...example().additionalSourceFee, symbol: 'POL' } }
    ])('rejects unsafe or inconsistent response %#', async change => {
        await expect(quote({ ...example(), ...change })).rejects.toThrow();
    });
});
