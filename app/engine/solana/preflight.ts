import { SendTransactionError } from '@solana/web3.js';
import { PreflightRejected } from './paymentJournal';

export type Attempt = (send: () => Promise<string>) => Promise<string>;

// Agave returns "Transaction simulation failed: {TransactionError}" before it forwards the
// transaction (sendTransaction in rpc/src/rpc.rs). web3.js drops the RPC code and wraps every
// sendTransaction error as "Simulation failed", so only the original message is evidence.
export function isPreflightRejection(error: unknown) {
    if (!(error instanceof SendTransactionError)) return false;
    const { message } = error.transactionError;
    // Preflight also reports a transaction that has already landed.
    return message.startsWith('Transaction simulation failed: ') && !/already\s*(been\s*)?processed/i.test(message);
}

// web3.js retries HTTP 429 inside one sendEncodedTransaction call and reports only the last reply.
// Remember a rate-limited broadcast, so a later rejection does not hide an unclear first reply.
const broadcasts = new Map<string, { rateLimited: boolean }>();

export async function solanaFetch(input: any, init?: any) {
    const response = await fetch(input, init);
    if (response.status === 429 && typeof init?.body === 'string') {
        try {
            const { method, params } = JSON.parse(init.body);
            const current = method === 'sendTransaction' && broadcasts.get(params[0]);
            if (current) current.rateLimited = true;
        } catch {
            // Tracking must not affect the request.
        }
    }
    return response;
}

// Every broadcast must go through attempt with its raw error, before any mapping.
export async function broadcastWithProof(encodedTx: string, broadcast: (attempt: Attempt) => Promise<string>) {
    const current = { rateLimited: false };
    broadcasts.set(encodedTx, current);
    let unproven = 0;
    let rejected = 0;
    const attempt: Attempt = async send => {
        unproven++;
        try {
            return await send();
        } catch (error) {
            if (isPreflightRejection(error)) {
                unproven--;
                rejected++;
            }
            throw error;
        }
    };
    try {
        return await broadcast(attempt);
    } catch (error) {
        // One lost or unclear reply is enough to keep the payment locked.
        if (rejected > 0 && unproven === 0 && !current.rateLimited) throw new PreflightRejected(error as Error);
        throw error;
    } finally {
        broadcasts.delete(encodedTx);
    }
}
