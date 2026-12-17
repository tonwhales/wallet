import type { SelectedAccount } from '../engine/types';
import { getCurrentAddress } from '../storage/appState';
import { loadWalletKeys } from '../storage/walletKeys';
import { loadAccountKeys, WalletIdentityMismatchError } from './walletAuth';

jest.mock('../storage/appState', () => ({ getCurrentAddress: jest.fn() }));
jest.mock('../storage/walletKeys', () => ({ loadWalletKeys: jest.fn() }));

function account(id: number) {
    return { publicKey: Buffer.alloc(32, id), secretKeyEnc: Buffer.alloc(64, id) } as SelectedAccount;
}

it('keeps the requested signer on biometric retry even when another account is current', async () => {
    const selected = account(1);
    jest.mocked(getCurrentAddress).mockReturnValue(account(2));
    const keys = { keyPair: { publicKey: selected.publicKey, secretKey: Buffer.alloc(64) }, mnemonics: [] };
    jest.mocked(loadWalletKeys).mockRejectedValueOnce(Error('cancelled')).mockResolvedValueOnce(keys);
    await expect(loadAccountKeys(selected)).rejects.toThrow('cancelled');
    await expect(loadAccountKeys(selected)).resolves.toBe(keys);
    expect(loadWalletKeys).toHaveBeenLastCalledWith(selected.secretKeyEnc);
    expect(getCurrentAddress).not.toHaveBeenCalled();
});

it.each([undefined, '123456'])('refuses another signing key with passcode %s', async pin => {
    jest.mocked(loadWalletKeys).mockResolvedValue({
        keyPair: { publicKey: account(2).publicKey, secretKey: Buffer.alloc(64) }, mnemonics: []
    });
    await expect(loadAccountKeys(account(1), pin)).rejects.toBeInstanceOf(WalletIdentityMismatchError);
});
