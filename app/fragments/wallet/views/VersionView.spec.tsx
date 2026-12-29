import '../../../utils/testing/reactNativeGlobals';
import { act } from 'react';
import { AppVersionsConfig } from '../../../engine/api/fetchAppVersionsConfig';
import { findAll, render } from '../../../utils/testing/renderer';
import { VersionView } from './VersionView';

const mockToast = jest.fn();
const mockOpenURL = jest.fn();
const mockHide = jest.fn();
let mockHidden: string[] = [];
let mockConfig: AppVersionsConfig | null = null;

jest.mock('expo-application', () => ({ nativeApplicationVersion: '2.5.45' }));
jest.mock('react-native', () => ({
    Platform: { OS: 'ios' },
    Linking: { openURL: (url: string) => mockOpenURL(url) },
    Pressable: 'Pressable',
    View: 'View',
    Text: 'Text'
}));
jest.mock('react-native-reanimated', () => ({ __esModule: true, default: { View: 'View' } }));
jest.mock('expo-image', () => ({ Image: 'Image' }));
jest.mock('@assets/ic-spam.png', () => 1, { virtual: true });
jest.mock('@assets/ic-chevron-right.png', () => 1, { virtual: true });
jest.mock('@assets/ic-xmark.png', () => 1, { virtual: true });
jest.mock('@react-navigation/bottom-tabs', () => ({ useBottomTabBarHeight: () => 0 }));
jest.mock('../../../engine/hooks', () => ({ useTheme: () => ({}) }));
jest.mock('../../../engine/hooks/banners', () => ({ useHiddenBanners: () => mockHidden, useMarkBannerHidden: () => mockHide }));
jest.mock('../../../engine/hooks/useAppVersionsConfig', () => ({ useAppVersionsConfig: () => ({ data: mockConfig }) }));
jest.mock('../../../components/toast/ToastProvider', () => ({ useToaster: () => ({ show: mockToast }) }));
jest.mock('../../../i18n/t', () => ({ t: (key: string) => key }));

const config = (critical: string, latest: string): AppVersionsConfig => {
    const versions = { critical, latest, url: 'store://ios' };
    return { ios: versions, android: { ...versions, url: 'store://android' }, createdAt: 0, updatedAt: 0 };
};
const buttons = async () => findAll((await render(<VersionView />)).container, 'Pressable');

beforeEach(() => {
    jest.clearAllMocks();
    mockHidden = [];
});

describe('VersionView', () => {
    it('shows nothing without a config or when the build is current', async () => {
        mockConfig = null;
        expect(await buttons()).toHaveLength(0);
        mockConfig = config('2.5.40', '2.5.45');
        expect(await buttons()).toHaveLength(0);
    });

    it('lets an optional update be hidden until the next version', async () => {
        mockConfig = config('2.5.40', '2.5.46');
        const [, hide] = await buttons();
        hide.props.onPress();
        expect(mockHide).toHaveBeenCalledWith('update-ios-2.5.46');

        mockHidden = ['update-ios-2.5.46'];
        expect(await buttons()).toHaveLength(0);
        mockConfig = config('2.5.40', '2.5.47');
        expect(await buttons()).toHaveLength(2);
    });

    it('does not let a critical update be hidden', async () => {
        mockHidden = ['update-ios-2.5.46'];
        mockConfig = config('2.5.46', '2.5.46');
        expect(await buttons()).toHaveLength(1);
    });

    it('reports a store link that cannot be opened', async () => {
        mockConfig = config('2.5.40', '2.5.46');
        mockOpenURL.mockRejectedValueOnce(new Error('No activity found'));
        const [update] = await buttons();
        await act(async () => { update.props.onPress(); });
        expect(mockOpenURL).toHaveBeenCalledWith('store://ios');
        expect(mockToast).toHaveBeenCalledWith({ message: 'common.somethingWentWrong', type: 'error' });
    });
});
