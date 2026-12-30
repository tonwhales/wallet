import {
    ASSOCIATED_TOKEN_PROGRAM_ID,
    getAssociatedTokenAddressSync,
    TOKEN_PROGRAM_ID,
    TokenInstruction
} from '@solana/spl-token';
import { ComputeBudgetProgram, PublicKey, SystemProgram, Message, MessageV0, VersionedMessage } from '@solana/web3.js';
import { sha256_sync } from '@ton/crypto';

const memoPrograms = new Set([
    'MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr',
    'Memo1UhkJRfHyvLMcVucJwxXeuD728EqVDDwQDxFMNo'
]);
type PaymentMessage = Message | MessageV0;
function readAmount(data: Uint8Array, offset: number) {
    let value = BigInt(0);
    for (let i = offset + 7; i >= offset; i--) value = value * BigInt(256) + BigInt(data[i]);
    return value.toString();
}
function uint32(data: Uint8Array, offset: number) {
    return new DataView(data.buffer, data.byteOffset, data.byteLength).getUint32(offset, true);
}
export function usesDurableNonce(message: PaymentMessage): boolean {
    const first = message.compiledInstructions[0];
    return (
        !!first &&
        message.staticAccountKeys[first.programIdIndex]?.equals(SystemProgram.programId) === true &&
        first.data.length >= 4 &&
        uint32(first.data, 0) === 4
    );
}

type Transfer = {
    source: PublicKey;
    destination: PublicKey;
    amount: string;
    references: PublicKey[];
};

function validBudget(data: Uint8Array): boolean {
    switch (data[0]) {
        case 1: {
            if (data.length !== 5) return false;
            const bytes = uint32(data, 1);
            return bytes >= 32768 && bytes <= 262144 && bytes % 1024 === 0;
        }
        case 2:
            return data.length === 5;
        case 3:
            return data.length === 9;
        case 4:
            return data.length === 5 && uint32(data, 1) !== 0;
        default:
            return false;
    }
}

function transferFields(owner: string, message: PaymentMessage) {
    const keys = message.staticAccountKeys;
    if (
        message.addressTableLookups.length ||
        message.header.numRequiredSignatures !== 1 ||
        keys[0].toBase58() !== owner
    ) {
        return null;
    }

    let transfer: Transfer | undefined;
    let creation: { address: PublicKey; mint: PublicKey } | undefined;
    let memo: string | null = null;
    const budget = new Set<number>();
    for (const instruction of message.compiledInstructions) {
        const program = keys[instruction.programIdIndex];
        const indexes = instruction.accountKeyIndexes;
        const accounts = indexes.map((i) => keys[i]);
        const data = instruction.data;
        if (program.equals(ComputeBudgetProgram.programId)) {
            if (indexes.length || !validBudget(data) || budget.has(data[0])) return null;
            budget.add(data[0]);
        } else if (memoPrograms.has(program.toBase58())) {
            if (memo !== null || indexes.length > 1 || (indexes.length === 1 && indexes[0] !== 0)) return null;
            try {
                memo = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(data);
                const encoded = Buffer.from(memo, 'utf8');
                if (encoded.length !== data.length || encoded.some((v, i) => v !== data[i])) return null;
            } catch {
                return null;
            }
        } else if (program.equals(ASSOCIATED_TOKEN_PROGRAM_ID)) {
            if (
                creation ||
                transfer ||
                data.length !== 1 ||
                data[0] !== 1 ||
                accounts.length !== 6 ||
                indexes[0] !== 0
            ) {
                return null;
            }
            const [, address, wallet, mint, system, token] = accounts;
            if (
                !system.equals(SystemProgram.programId) ||
                !token.equals(TOKEN_PROGRAM_ID) ||
                !address.equals(getAssociatedTokenAddressSync(mint, wallet, true))
            ) {
                return null;
            }
            creation = { address, mint };
        } else if (program.equals(SystemProgram.programId)) {
            if (
                transfer ||
                creation ||
                data.length !== 12 ||
                uint32(data, 0) !== 2 ||
                accounts.length < 2 ||
                indexes[0] !== 0 ||
                !message.isAccountWritable(indexes[1])
            ) {
                return null;
            }
            transfer = {
                source: accounts[0],
                destination: accounts[1],
                amount: readAmount(data, 4),
                references: accounts.slice(2)
            };
        } else if (program.equals(TOKEN_PROGRAM_ID)) {
            const checked = data[0] === TokenInstruction.TransferChecked;
            const destinationIndex = checked ? 2 : 1;
            const authorityIndex = destinationIndex + 1;
            if (
                transfer ||
                (!checked && data[0] !== TokenInstruction.Transfer) ||
                data.length !== (checked ? 10 : 9) ||
                indexes[authorityIndex] !== 0 ||
                !message.isAccountWritable(indexes[0]) ||
                !message.isAccountWritable(indexes[destinationIndex])
            ) {
                return null;
            }
            const destination = accounts[destinationIndex];
            if (
                creation &&
                (!creation.address.equals(destination) || (checked && !creation.mint.equals(accounts[1])))
            ) {
                return null;
            }
            transfer = {
                source: accounts[0],
                destination,
                amount: readAmount(data, 1),
                references: accounts.slice(authorityIndex + 1)
            };
        } else {
            return null;
        }
    }
    if (!transfer) return null;
    const { source, destination, amount, references } = transfer;
    return [
        source.toBase58(),
        destination.toBase58(),
        amount,
        memo,
        references.length ? references.map((key) => key.toBase58()) : null
    ];
}

export function paymentIntent(testnet: boolean, owner: string, message: PaymentMessage): string {
    const network = testnet ? 'devnet' : 'mainnet';
    const fields = transferFields(owner, message);
    let identity: unknown[];
    if (fields) identity = ['transfer', network, owner, ...fields];
    else {
        const copy = VersionedMessage.deserialize(message.serialize());
        copy.recentBlockhash = PublicKey.default.toBase58();
        identity = ['message', network, owner, Buffer.from(copy.serialize()).toString('base64')];
    }
    return sha256_sync(Buffer.from(JSON.stringify(identity), 'utf8')).toString('hex');
}
