import axios from "axios";
import { z } from "zod";
import { SOLANA_USDC_MINT_MAINNET } from "../../../utils/solana/address";

export const bridgeSources = [
    { name: 'Base', slug: 'base', chainId: 'evm:8453', symbol: 'USDC', address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913' },
    { name: 'Arbitrum', slug: 'arbitrum', chainId: 'evm:42161', symbol: 'USDC', address: '0xaf88d065e77c8cc2239327c5edb3a432268e5831' },
    { name: 'OP Mainnet', slug: 'optimism', chainId: 'evm:10', symbol: 'USDC', address: '0x0b2c639c533813f4aa9d7837caf62653d097ff85' },
    { name: 'Ethereum', slug: 'ethereum', chainId: 'evm:1', symbol: 'USDC', address: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48' },
    { name: 'Polygon', slug: 'polygon', chainId: 'evm:137', symbol: 'USDC', address: '0x3c499c542cef5e3811e1192ce70d8cc03d5c3359' },
    { name: 'BNB Smart Chain', slug: 'evm-56', chainId: 'evm:56', symbol: 'USDC', address: '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d' },
    { name: 'BNB Smart Chain', slug: 'evm-56', chainId: 'evm:56', symbol: 'USDT', address: '0x55d398326f99059ff775485246999027b3197955' }
] as const;

const targets = {
    SOL: { address: '11111111111111111111111111111111', decimals: 9 },
    USDC: { address: SOLANA_USDC_MINT_MAINNET, decimals: 6 }
};

export type BridgeTarget = keyof typeof targets;
export type BridgeSource = typeof bridgeSources[number];

export function getBridgeTarget(asset?: { mint: string }): BridgeTarget | null {
    if (asset === undefined) return 'SOL';
    return asset?.mint === SOLANA_USDC_MINT_MAINNET ? 'USDC' : null;
}

// Both Binance-Peg assets have 18 decimals. Keep base units as strings, including the 0.40% fee.
const standard = { label: '100 USDC', input: '100000000', decimals: 6, fee: '400000', maxUsdc: 100000000 } as const;
const binancePeg = {
    input: '1000000000000000000000', decimals: 18,
    fee: '4000000000000000000', maxUsdc: 1000000000
} as const;

export function bridgeExample(source: BridgeSource) {
    return source.slug === 'evm-56'
        ? { ...binancePeg, label: '1000 Binance-Peg ' + source.symbol }
        : standard;
}

const units = z.string().regex(/^[1-9]\d{0,14}$/);

function formatUnits(value: string, decimals: number) {
    const padded = value.padStart(decimals + 1, '0');
    return (padded.slice(0, -decimals) + '.' + padded.slice(-decimals)).replace(/0+$/, '').replace(/\.$/, '');
}

// Only quote a public example. Never send a wallet address or use a URL supplied by the quote.
export async function fetchSolanaBridgeQuote(source: BridgeSource, target: BridgeTarget, signal: AbortSignal) {
    const isBnb = source.slug === 'evm-56';
    if (isBnb && target !== 'USDC') throw new Error('Unsupported bridge pair');
    const sample = bridgeExample(source);
    const token = targets[target];
    const path = `/bridge/${source.slug}/${source.symbol.toLowerCase()}/solana/${target.toLowerCase()}/`;
    const requestedAt = Date.now();
    const response = await axios.post('https://www.bitpont.com/api/v1/agent/bridge/quote', {
        sourceChain: source.chainId,
        destinationChain: 'solana:mainnet',
        from: source.address,
        to: token.address,
        amount: sample.input,
        slippageBps: 50
    }, { signal, timeout: 15000, withCredentials: false });

    const { data, servedAt } = z.object({
        servedAt: z.number().int().positive().max(Number.MAX_SAFE_INTEGER),
        resource: z.literal('agent.bridgeQuote'),
        state: z.literal('available'),
        data: z.object({
            executable: z.literal(false),
            submitted: z.literal(false),
            warning: z.null(),
            reviewUrl: z.literal(path),
            amount: z.literal(sample.input),
            provider: z.literal('debridge'),
            source: z.object({
                chainId: z.literal(source.chainId), address: z.literal(source.address),
                symbol: z.literal(source.symbol), decimals: z.literal(sample.decimals), isVerified: z.literal(true)
            }),
            destination: z.object({
                chainId: z.literal('solana:mainnet'), address: z.literal(token.address),
                symbol: z.literal(target), decimals: z.literal(token.decimals), isVerified: z.literal(true)
            }),
            minOut: units,
            outAmount: units,
            expiresAt: z.number().int().positive().max(Number.MAX_SAFE_INTEGER),
            fee: z.object({
                state: z.literal('quoted'), basis: z.literal('source-input'),
                sourceAsset: z.literal(source.address), chainId: z.literal(source.chainId),
                bps: z.literal(40), expectedBaseUnits: z.literal(sample.fee)
            }),
            additionalSourceFee: isBnb ? z.null() : z.object({
                symbol: z.literal(source.slug === 'polygon' ? 'POL' : 'ETH'),
                amount: z.string().regex(/^[1-9]\d{0,17}$/),
                decimals: z.literal(18)
            })
        })
    }).parse(response.data);

    // Anchor the server's validity window at request start so network time can
    // only shorten the preview, even if the device clock is ahead or behind.
    const validity = data.expiresAt - servedAt;
    const expiresAt = requestedAt + validity;
    const now = Date.now();
    if (now < requestedAt || validity > 60000 || expiresAt <= now + 5000 ||
        Number(data.minOut) > Number(data.outAmount) || (target === 'USDC' && Number(data.outAmount) > sample.maxUsdc)) {
        throw new Error('Invalid bridge estimate');
    }
    const extra = data.additionalSourceFee;
    return {
        sourceSymbol: source.symbol,
        minimum: formatUnits(data.minOut, token.decimals) + ' ' + target,
        sourceFee: extra === null ? null : formatUnits(extra.amount, extra.decimals) + ' ' + extra.symbol,
        expiresAt,
        url: 'https://www.bitpont.com' + path + '#bridgeTicket'
    };
}
