import { z } from 'zod';

export const ledgerWalletsKey = 'ledgerWalletsKey';

const bufferSchema = z
    .object({
        type: z.literal("Buffer"),
        data: z.array(z.number()),
    })
    .transform((obj) => Buffer.from(obj.data));
export const LedgerWalletSchema = z.object({
    acc: z.number(),
    address: z.string(),
    deviceId: z.string().optional(),
    publicKey: bufferSchema,
});
export type LedgerWallet = z.infer<typeof LedgerWalletSchema>;
