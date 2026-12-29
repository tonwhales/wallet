import axios from "axios";
import { bridgeSources, fetchSolanaBridgeQuote, getBridgeTarget } from "./fetchSolanaBridgeQuote";

jest.mock('axios');
const post = axios.post as jest.Mock;
const base = bridgeSources[0];
const mint = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';
const path = '/bridge/base/usdc/solana/usdc/';

function example() {
    return {
        provider: 'debridge', executable: false, submitted: false, warning: null, reviewUrl: path, amount: '100000000',
        minOut: '99123450', outAmount: '99200000', expiresAt: Date.now() + 25000,
        source: { chainId: base.chainId, address: base.address, symbol: 'USDC', decimals: 6, isVerified: true },
        destination: { chainId: 'solana:mainnet', address: mint, symbol: 'USDC', decimals: 6, isVerified: true },
        fee: {
            state: 'quoted', basis: 'source-input', bps: 40, expectedBaseUnits: '400000',
            sourceAsset: base.address, chainId: base.chainId
        },
        additionalSourceFee: { amount: '1000000000000000', decimals: 18, symbol: 'ETH' }
    };
}

function quote(data: unknown, target: 'SOL' | 'USDC' = 'USDC') {
    post.mockResolvedValueOnce({ data: { resource: 'agent.bridgeQuote', state: 'available', servedAt: Date.now(), data } });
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
            from: base.address, to: mint, slippageBps: 50, amount: '100000000'
        });
        expect(result).toMatchObject({
            minimum: '99.12345 USDC', sourceFee: '0.001 ETH', url: 'https://www.bitpont.com' + path + '#bridgeTicket'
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

    const bnb = bridgeSources.find(source => source.slug === 'evm-56' && source.symbol === 'USDC')!;
    const bnbPath = '/bridge/evm-56/usdc/solana/usdc/';
    function binancePeg() {
        const data = example();
        return {
            ...data, reviewUrl: bnbPath, amount: '1000000000000000000000',
            source: { ...data.source, address: bnb.address, chainId: 'evm:56', decimals: 18 },
            fee: { ...data.fee, chainId: 'evm:56', sourceAsset: bnb.address, expectedBaseUnits: '4000000000000000000' },
            additionalSourceFee: null, outAmount: '994879903', minOut: '994879903'
        };
    }

    it('previews Binance-Peg USDC using 18 input decimals and 6 output decimals', async () => {
        post.mockResolvedValueOnce({ data: { resource: 'agent.bridgeQuote', state: 'available', servedAt: Date.now(), data: binancePeg() } });
        const result = await fetchSolanaBridgeQuote(bnb, 'USDC', new AbortController().signal);
        expect(post.mock.calls[post.mock.calls.length - 1][1]).toEqual({
            sourceChain: 'evm:56', destinationChain: 'solana:mainnet',
            from: '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d', to: mint,
            amount: '1000000000000000000000', slippageBps: 50
        });
        expect(result).toMatchObject({
            minimum: '994.879903 USDC', sourceFee: null, url: 'https://www.bitpont.com' + bnbPath + '#bridgeTicket'
        });
    });

    const tether = bridgeSources.find(source => source.symbol === 'USDT')!;
    const tetherPath = '/bridge/evm-56/usdt/solana/usdc/';

    function tetherExample() {
        const data = binancePeg();
        return {
            ...data, reviewUrl: tetherPath,
            source: { ...data.source, address: tether.address, symbol: 'USDT' },
            fee: { ...data.fee, sourceAsset: tether.address }
        };
    }

    function requestTether(data: unknown) {
        post.mockResolvedValueOnce({ data: { resource: 'agent.bridgeQuote', state: 'available', servedAt: Date.now(), data } });
        return fetchSolanaBridgeQuote(tether, 'USDC', new AbortController().signal);
    }

    it('quotes Binance-Peg USDT in the source token and delivers only native Solana USDC', async () => {
        const result = await requestTether(tetherExample());
        expect(post.mock.calls[post.mock.calls.length - 1][1]).toEqual({
            sourceChain: 'evm:56', destinationChain: 'solana:mainnet',
            from: '0x55d398326f99059ff775485246999027b3197955', to: mint,
            amount: '1000000000000000000000', slippageBps: 50
        });
        expect(result).toMatchObject({
            sourceSymbol: 'USDT', minimum: '994.879903 USDC', sourceFee: null,
            url: 'https://www.bitpont.com' + tetherPath + '#bridgeTicket'
        });
    });

    it.each([
        { reviewUrl: bnbPath },
        { source: { ...tetherExample().source, address: bnb.address } },
        { source: { ...tetherExample().source, symbol: 'USDC' } },
        { source: { ...tetherExample().source, decimals: 6 } },
        { fee: binancePeg().fee },
        { fee: { ...tetherExample().fee, expectedBaseUnits: '4000000' } },
        { additionalSourceFee: { amount: '1', symbol: 'BNB', decimals: 18 } },
        { destination: { ...tetherExample().destination, address: mint.toLowerCase() } }
    ])('rejects a mismatched USDT route or fee %#', async change => {
        await expect(requestTether({ ...tetherExample(), ...change })).rejects.toThrow();
    });

    it('does not request a BNB Smart Chain preview for native SOL', async () => {
        const calls = post.mock.calls.length;
        await expect(fetchSolanaBridgeQuote(tether, 'SOL', new AbortController().signal)).rejects.toThrow();
        await expect(fetchSolanaBridgeQuote(bnb, 'SOL', new AbortController().signal)).rejects.toThrow();
        expect(post.mock.calls).toHaveLength(calls);
    });

    it.each([
        { amount: '1000000000' },
        { outAmount: '1000000001' },
        { additionalSourceFee: { amount: '1', symbol: 'BNB', decimals: 18 } },
        { additionalSourceFee: undefined },
        { provider: 'other' },
        { reviewUrl: path }
    ])('rejects inconsistent Binance-Peg estimates %#', async change => {
        const data = { ...binancePeg(), ...change };
        post.mockResolvedValueOnce({ data: { resource: 'agent.bridgeQuote', state: 'available', servedAt: Date.now(), data } });
        await expect(fetchSolanaBridgeQuote(bnb, 'USDC', new AbortController().signal)).rejects.toThrow();
    });

    it('rejects six-decimal source or fee units on BNB Smart Chain', async () => {
        const valid = binancePeg();
        for (const change of [
            { source: { ...valid.source, decimals: 6 } },
            { fee: { ...valid.fee, expectedBaseUnits: '4000000' } }
        ]) {
            const data = { ...valid, ...change };
            post.mockResolvedValueOnce({ data: { resource: 'agent.bridgeQuote', state: 'available', servedAt: Date.now(), data } });
            await expect(fetchSolanaBridgeQuote(bnb, 'USDC', new AbortController().signal)).rejects.toThrow();
        }
    });

    it.each([-20000, 20000, 120000])('uses server validity with a %i ms local clock offset', async offset => {
        const serverNow = 1800000000000;
        const localNow = serverNow + offset;
        const data = { ...example(), expiresAt: serverNow + 30000 };
        const clock = jest.spyOn(Date, 'now').mockReturnValue(localNow);
        try {
            post.mockResolvedValueOnce({
                data: { resource: 'agent.bridgeQuote', state: 'available', servedAt: serverNow, data }
            });
            const result = await fetchSolanaBridgeQuote(base, 'USDC', new AbortController().signal);
            expect(result.expiresAt).toBe(localNow + 30000);
        } finally {
            clock.mockRestore();
        }
    });

    it('does not extend the lifetime by the time spent waiting for the response', async () => {
        const serverNow = 1800000000000;
        const data = { ...example(), expiresAt: serverNow + 30000 };
        const clock = jest.spyOn(Date, 'now').mockReturnValue(serverNow);
        try {
            post.mockImplementationOnce(async () => {
                clock.mockReturnValue(serverNow + 25500);
                return { data: { resource: 'agent.bridgeQuote', state: 'available', servedAt: serverNow, data } };
            });
            await expect(fetchSolanaBridgeQuote(base, 'USDC', new AbortController().signal)).rejects.toThrow();
        } finally {
            clock.mockRestore();
        }
    });

    it.each([undefined, null, 0, 'not a timestamp', Date.now() - 120000])('rejects unusable server time %#', async servedAt => {
        post.mockResolvedValueOnce({
            data: { resource: 'agent.bridgeQuote', state: 'available', servedAt, data: example() }
        });
        await expect(fetchSolanaBridgeQuote(base, 'USDC', new AbortController().signal)).rejects.toThrow();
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
