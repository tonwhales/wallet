import { Address, Cell } from '@ton/core';
import type { TonClient4 } from '@ton/ton';
import { delay } from 'teslabot';
import { fetchSeqno } from '../engine/api/fetchSeqno';

type Result = 'confirmed' | 'rejected' | 'unknown';
const timeoutMs = 60_000;

// A timeout only stops local work. An already submitted message can still settle.
export async function submitAccountDeletion(
    client: TonClient4, address: Address, transfer: Cell, message: Buffer,
    startBlock: number, isOriginal: () => boolean
): Promise<Result> {
    const deadline = Date.now() + timeoutMs;
    let closed = false;
    const active = () => !closed && Date.now() < deadline && isOriginal();
    let scanned = startBlock;

    // A destroyed wallet may have no account.last. Check the block's transaction cursor.
    async function confirmed(head: number) {
        while (scanned < head && active()) {
            const { shards } = await client.getBlock(scanned + 1);
            for (const ref of shards.flatMap(shard => shard.transactions)) {
                if (!active()) return false;
                if (!Address.parse(ref.account).equals(address)) continue;
                const hash = Buffer.from(ref.hash, 'base64');
                const [entry] = await client.getAccountTransactions(address, BigInt(ref.lt), hash);
                if (!active() || !entry) return false;
                const { tx } = entry;
                if (tx.lt !== BigInt(ref.lt) || !tx.hash().equals(hash)) return false;
                const { inMessage: input, description: d } = tx;
                if (input?.info.type === 'external-in' && input.info.dest.equals(address)
                    && input.body.equals(transfer) && d.type === 'generic' && !d.aborted
                    && d.actionPhase?.success && d.destroyed && tx.endStatus === 'non-existing') return true;
            }
            scanned++;
        }
        return false;
    }

    async function run(): Promise<Result> {
        // Retry only the original bytes. A later rejection cannot rule out an earlier delivery.
        for (let attempt = 0; attempt < 3 && active(); attempt++) {
            try {
                const { status } = await client.sendMessage(message);
                if (status !== 1) return 'unknown';
                break;
            } catch (error) {
                const status = (error as { response?: { status?: number } })?.response?.status;
                if (status === 406) return attempt === 0 ? 'rejected' : 'unknown';
                if (attempt < 2 && active()) await delay(2000);
            }
        }
        while (active()) {
            try {
                const head = (await client.getLastBlock()).last.seqno;
                if (active() && head > scanned && await fetchSeqno(client, head, address) === 0
                    && await confirmed(head)) return 'confirmed';
            } catch {
                // Incomplete history or a read failure is not proof of destruction.
            }
            if (active()) await delay(2000);
        }
        return 'unknown';
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<Result>(resolve => {
        timer = setTimeout(() => resolve('unknown'), timeoutMs);
    });
    try {
        const result = await Promise.race([run(), timeout]);
        return active() ? result : 'unknown';
    } finally {
        closed = true;
        clearTimeout(timer);
    }
}
