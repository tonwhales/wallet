import { Address } from '@ton/core';
import axios from 'axios';
import { fetchJettonMasterContent } from './fetchJettonMasterContent';

jest.mock('axios', () => ({ get: jest.fn() }));
jest.mock('../clients', () => ({ whalesConnectEndpoint: 'https://metadata.invalid' }));

const master = new Address(0, Buffer.alloc(32, 1));
const assetAddress = new Address(0, Buffer.alloc(32, 2));
const content = { name: 'Test pool token', symbol: 'POOL', decimals: '9' };
const native = { type: 'native' };
const jetton = { type: 'jetton', address: assetAddress.toString(), metadata: { name: 'Test token', symbol: 'JET', decimals: 6 } };
const get = jest.mocked(axios.get);

beforeEach(() => get.mockReset());

it('rejects an oversized asset list without reading any elements', async () => {
    const readElement = jest.fn(() => native);
    const assets = [native, jetton, native];
    Object.defineProperty(assets, 0, { get: readElement, enumerable: true });
    get.mockResolvedValueOnce({ status: 200, data: { ...content, pool: 'dedust', assets } });

    await expect(fetchJettonMasterContent(master, false)).resolves.toBeNull();
    expect(readElement).not.toHaveBeenCalled();
});

it.each([{ assets: [] }, { assets: [native] }])('rejects an LP list with fewer than two assets %#', async ({ assets }) => {
    get.mockResolvedValueOnce({ status: 200, data: { ...content, pool: 'dedust', assets } });

    await expect(fetchJettonMasterContent(master, false)).resolves.toBeNull();
});

it('validates both items when an LP list has the right length', async () => {
    const assets = [native, { ...jetton, metadata: { name: false } }];
    get.mockResolvedValueOnce({ status: 200, data: { ...content, pool: 'dedust', assets } });

    await expect(fetchJettonMasterContent(master, false)).resolves.toBeNull();
});

it('parses a valid native and jetton pair and normalizes master decimals', async () => {
    const data = { ...content, pool: 'ston-fi', assets: [native, jetton] };
    get.mockResolvedValueOnce({ status: 200, data });

    await expect(fetchJettonMasterContent(master, true)).resolves.toEqual({ ...data, decimals: 9 });
    expect(get).toHaveBeenCalledWith(
        'https://metadata.invalid/jettons/metadata?address=' + master.toString({ testOnly: true }),
        { timeout: 5000 }
    );
});

it('accepts regular Jetton metadata without an LP asset list', async () => {
    get.mockResolvedValueOnce({ status: 200, data: content });

    await expect(fetchJettonMasterContent(master, false)).resolves.toEqual({ ...content, decimals: 9 });
});
