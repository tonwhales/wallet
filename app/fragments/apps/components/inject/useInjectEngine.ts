import * as React from 'react';
import * as t from 'io-ts';
import { InjectEngine } from './InjectEngine';
import * as c from './../../../../engine/utils/codecs';
import { useTypedNavigation } from '../../../../utils/useTypedNavigation';
import { Address, Cell, Slice } from '@ton/core';
import { Alert } from 'react-native';
import { t as translate } from '../../../../i18n/t';
import { getCurrentAddress } from '../../../../storage/appState';
import { TransferCallback, TransferRequest } from '../../../secure/transfer/transferRequest';

const transCodec = (isTestnet: boolean) => t.type({
    network: t.union([t.literal('testnet'), t.literal('mainnet')]),
    to: c.address(isTestnet),
    value: c.bignum,
    stateInit: t.union([c.cell, t.null, t.undefined]),
    text: t.union([t.string, t.null, t.undefined]),
    payload: t.union([c.cell, t.null, t.undefined])
});

const transactionResponse = t.type({
    state: t.union([t.literal('sent'), t.literal('rejected')]),
    result: t.union([c.cell, t.null])
});

const signRawMessageCodec = t.type({
    address: t.string,
    amount: c.bignum,
    payload: t.union([t.string, t.undefined]),
    stateInit: t.union([t.string, t.undefined])
});

const txParamsCodec = t.type({
    valid_until: t.number,
    messages: t.array(signRawMessageCodec)
});

const signCodec = t.type({
    network: t.union([t.literal('testnet'), t.literal('mainnet')]),
    textCell: c.cell,
    payloadCell: c.cell
});

const signResponseCodec = t.type({
    state: t.union([t.literal('sent'), t.literal('rejected')]),
    result: t.union([c.cell, t.null])
});

function parseString(slice: Slice) {
    let res = slice.loadBuffer(Math.floor(slice.remainingBits / 8)).toString();
    let rr = slice;
    if (rr.remainingRefs > 0) {
        rr = rr.loadRef().asSlice();
        res += rr.loadBuffer(Math.floor(rr.remainingBits / 8)).toString();
    }
    return res;
}

let lastPageRequest = 0;

// A request that only `account` may approve, and the answer to its page. Null when it is not selected
function openPageRequest(account: Address, isTestnet: boolean, url: string, inj: InjectEngine) {
    if (!account.equals(getCurrentAddress().address)) {
        Alert.alert(translate('products.transactionRequest.wrongFrom'));
        return null;
    }

    const request: TransferRequest = {
        owner: { account: account.toString({ testOnly: isTestnet }) },
        from: '',
        id: `${++lastPageRequest}`,
        appUrl: url,
        injectedPage: true,
        isCurrentDocument: inj.documentGuard()
    };
    let callback: TransferCallback;
    const answer = new Promise<{ state: 'sent' | 'rejected', result: Cell | null }>((resolve, reject) => {
        callback = (ok, result, unknown) => {
            if (unknown) {
                // The page gets 'Unknown error': the transaction may have been accepted
                reject(Error('Unknown error'));
                return;
            }
            resolve({ state: ok ? 'sent' : 'rejected', result });
        };
    });
    return { request, callback: callback!, answer };
}

// `account` is the one the page was given: only it may pay and sign, whichever is selected
// later. Null when that is not known: such a page may not ask for transfers and signatures
export function useInjectEngine(domain: string, name: string, isTestnet: boolean, url: string, account: Address | null) {
    const navigation = useTypedNavigation();
    return React.useMemo(() => {
        const inj = new InjectEngine();
        inj.registerMethod('tx', transCodec(isTestnet), transactionResponse, async (src) => {

            // Check network
            if (isTestnet && src.network !== 'testnet') {
                throw Error('Invalid network');
            }
            if (!isTestnet && src.network !== 'mainnet') {
                throw Error('Invalid network');
            }

            if (!account) {
                throw Error('Unknown account of the page');
            }

            const page = openPageRequest(account, isTestnet, url, inj);
            if (!page) {
                return { state: 'rejected' as const, result: null };
            }

            // Navigation
            if (src.payload) {
                navigation.navigateTransfer({
                    order: {
                        type: 'order',
                        messages: [{
                            target: src.to.toString({ testOnly: isTestnet }),
                            amount: src.value,
                            amountAll: false,
                            payload: src.payload,
                            stateInit: src.stateInit ? src.stateInit : null,
                        }],
                        app: {
                            domain,
                            title: name,
                            url
                        }
                    },
                    text: src.text ? src.text : null,
                    request: page.request,
                    callback: page.callback,
                    back: 1
                });
            } else {
                navigation.navigateSimpleTransfer({
                    target: src.to.toString({ testOnly: isTestnet }),
                    amount: src.value,
                    stateInit: src.stateInit ? src.stateInit : null,
                    comment: src.text ? src.text : null,
                    asset: null,
                    request: page.request,
                    callback: page.callback,
                    back: 1,
                    app: {
                        domain,
                        title: name,
                        url
                    }
                });
            }

            return await page.answer;
        });
        inj.registerMethod('sign', signCodec, signResponseCodec, async (src) => {

            // Check network
            if (isTestnet && src.network !== 'testnet') {
                throw Error('Invalid network');
            }
            if (!isTestnet && src.network !== 'mainnet') {
                throw Error('Invalid network');
            }

            if (!account) {
                throw Error('Unknown account of the page');
            }

            const page = openPageRequest(account, isTestnet, url, inj);
            if (!page) {
                return { state: 'rejected' as const, result: null };
            }

            // Navigation
            navigation.navigateSign({
                textCell: src.textCell,
                payloadCell: src.payloadCell,
                text: parseString(src.textCell.beginParse()),
                request: page.request,
                callback: page.callback,
                name
            });

            return await page.answer;
        });
        return inj;
    }, []);
}

// `account` is the one the page was given: only it may pay, whichever is selected later
export function useTonhubBridgeEngine(domain: string, name: string, isTestnet: boolean, url: string, account: Address) {
    const navigation = useTypedNavigation();

    return React.useMemo(() => {
        const inj = new InjectEngine('tonhub-bridge');
        inj.registerMethod('send', txParamsCodec, transactionResponse, async (src) => {

            const page = openPageRequest(account, isTestnet, url, inj);
            if (!page) {
                return { state: 'rejected' as const, result: null };
            }

            // Navigation
            if (src.messages.length > 0) {
                navigation.navigateTransfer({
                    order: {
                        type: 'order',
                        messages: src.messages.map((m) => ({
                            target: m.address,
                            amount: m.amount,
                            amountAll: false,
                            payload: m.payload ? Cell.fromBoc(Buffer.from(m.payload, 'base64'))[0] : null,
                            stateInit: m.stateInit ? Cell.fromBoc(Buffer.from(m.stateInit, 'base64'))[0] : null,
                        })),
                        app: {
                            domain,
                            title: name,
                            url
                        }
                    },
                    text: null,
                    request: page.request,
                    callback: page.callback,
                    back: 1
                });
            } else {
                return { state: 'rejected', result: null } as { state: 'sent' | 'rejected', result: Cell | null };
            }

            return await page.answer;
        });
        return inj;
    }, []);
}