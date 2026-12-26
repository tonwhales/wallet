import * as React from 'react';
import { Navigation } from './Navigation';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { RecoilRoot } from 'recoil';
import { RebootContext } from './utils/RebootContext';
import './utils/CachedLinking';
import { clientPersister } from './engine/queryClientPersister';
import { queryClient } from './engine/clients';
import { LedgerTransportProvider } from './fragments/ledger/components/TransportContext';
import { PerformanceProfiler, RenderPassReport } from '@shopify/react-native-performance';
import { memo, useCallback, useEffect, useState } from 'react';
import { Mixpanel } from 'mixpanel-react-native';
import { LogBox, View } from 'react-native';
import { ActionSheetProvider } from '@expo/react-native-action-sheet';
import { useLanguage } from './engine/hooks/appstate/useLanguage';
import { DirectionContext, languageDirection } from './i18n/direction';
import { AddressBookLoader } from './engine/AddressBookContext';
import { ThemeProvider } from './engine/ThemeContext';
import { PriceLoader } from './engine/PriceContext';
import { migrateDontShowComments } from './engine/state/spam';
import { AppBlurContextProvider } from './components/AppBlurContext';
import { ModalAlertProvider } from './components/ModalAlert';
import { devKey } from './analytics/mixpanel';
import { WebViewPreloaderProvider } from './components/WebViewPreloaderContext';
import { ToastProvider } from './components/toast/ToastProvider';
import { runMigrations } from './migrations/runMigrations';
import { TransactionsUtilsProvider } from './engine/TransactionsUtilsContext';

const PERSISTANCE_VERSION = '27';
// set default value for spam comments
migrateDontShowComments();

LogBox.ignoreAllLogs()

function LocalizedRoot({ children }: React.PropsWithChildren) {
    const [language] = useLanguage();
    const direction = languageDirection(language);
    return (
        <DirectionContext.Provider value={direction}>
            <View style={{ flex: 1, direction }}>
                <ActionSheetProvider>
                    <ThemeProvider>{children}</ThemeProvider>
                </ActionSheetProvider>
            </View>
        </DirectionContext.Provider>
    );
}

export const Root = memo(() => {
    const [sessionId, setSessionId] = useState(0);
    const reboot = useCallback(() => {
        setSessionId((s) => s + 1);
    }, [setSessionId]);

    const onReportPrepared = useCallback((report: RenderPassReport) => {
        // send report to analytics
        if (__DEV__) {
            console.log('Render pass report', report);
            new Mixpanel(devKey, true).track('react_native_performance', report);
        }
    }, []);

    // run all necessary migrations
    useEffect(() => {
        runMigrations();
    }, []);

    return (
        <PerformanceProfiler
            onReportPrepared={onReportPrepared}
            enabled={__DEV__}
        >
            <Animated.View
                key={'session-' + sessionId}
                style={{ flexGrow: 1, flexBasis: 0, flexDirection: 'column', alignItems: 'stretch' }}
                exiting={FadeOut}
                entering={FadeIn}
            >
                <RebootContext.Provider value={reboot}>
                    <PersistQueryClientProvider
                        persistOptions={{ persister: clientPersister, buster: PERSISTANCE_VERSION, maxAge: Infinity }}
                        client={queryClient}
                    >
                        <RecoilRoot>
                            <LocalizedRoot>
                                <ModalAlertProvider>
                                    <PriceLoader>
                                        <AddressBookLoader>
                                            <WebViewPreloaderProvider>
                                                <LedgerTransportProvider>
                                                    <AppBlurContextProvider>
                                                        <ToastProvider>
                                                            <TransactionsUtilsProvider>
                                                                <Navigation />
                                                            </TransactionsUtilsProvider>
                                                        </ToastProvider>
                                                    </AppBlurContextProvider>
                                                </LedgerTransportProvider>
                                            </WebViewPreloaderProvider>
                                        </AddressBookLoader>
                                    </PriceLoader>
                                </ModalAlertProvider>
                            </LocalizedRoot>
                        </RecoilRoot>
                    </PersistQueryClientProvider>
                </RebootContext.Provider>
            </Animated.View>
        </PerformanceProfiler>
    );
});