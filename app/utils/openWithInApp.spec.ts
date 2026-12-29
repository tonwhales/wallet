import { Alert, Linking } from 'react-native';
import { InAppBrowser } from 'react-native-inappbrowser-reborn';
import { openWithInApp } from './openWithInApp';

jest.mock('react-native', () => ({ Alert: { alert: jest.fn() }, Linking: { openURL: jest.fn() } }));
jest.mock('react-native-inappbrowser-reborn', () => ({
    InAppBrowser: { isAvailable: jest.fn(async () => false), open: jest.fn() }
}));

describe('openWithInApp fallback', () => {
    const url = 'https://example.com/';

    it('waits for the external browser before returning', async () => {
        let finish!: () => void;
        const opened = new Promise<void>(resolve => { finish = resolve; });
        (Linking.openURL as jest.Mock).mockReturnValueOnce(opened);
        let done = false;
        const pending = openWithInApp(url).then(() => { done = true; });
        await new Promise(resolve => setImmediate(resolve));
        expect(Linking.openURL).toHaveBeenCalledWith(url);
        expect(InAppBrowser.open).not.toHaveBeenCalled();
        expect(done).toBe(false);
        finish();
        await pending;
        expect(done).toBe(true);
    });

    it('reports an external launch failure through the existing alert', async () => {
        (Linking.openURL as jest.Mock).mockRejectedValueOnce(new Error('Cannot open URL'));
        await openWithInApp(url);
        expect(Alert.alert).toHaveBeenCalledWith('Cannot open URL');
    });
});
