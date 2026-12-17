package com.tonhub.wallet;

import android.app.Application;
import android.content.Intent;
import android.content.res.Configuration;
import expo.modules.ApplicationLifecycleDispatcher;
import expo.modules.ReactNativeHostWrapper;

import androidx.annotation.NonNull;

import com.facebook.react.PackageList;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactHost;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.react.defaults.DefaultReactNativeHost;
import static com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative;
import android.os.Bundle;

import java.util.List;

import com.tonhub.wallet.modules.appearance.AppearancePackage;
import com.tonhub.wallet.modules.navbarcolor.NavigationBarColorPackage;
import com.tonhub.wallet.modules.store.KeyStorePackage;
import com.tonhub.wallet.modules.webview.WebViewCachePackage;
import com.tonhub.wallet.modules.flagsecure.FlagSecurePackage;

import com.shopify.reactnativeperformance.ReactNativePerformance;
import com.tonhub.wallet.modules.wallet.WalletPackage;
import com.intercom.reactnative.IntercomModule;
import cloud.mindbox.mobile_sdk.Mindbox;
import cloud.mindbox.mindbox_firebase.MindboxFirebase;

public class MainApplication extends Application implements ReactApplication {
    private final ReactNativeHost mReactNativeHost = new ReactNativeHostWrapper(
            this,
            new DefaultReactNativeHost(this) {
                @Override
                public boolean getUseDeveloperSupport() {
                    return BuildConfig.DEBUG;
                }

                @Override
                protected List<ReactPackage> getPackages() {
                    @SuppressWarnings("UnnecessaryLocalVariable")
                    List<ReactPackage> packages = new PackageList(this).getPackages();
                    packages.add(new KeyStorePackage());
                    packages.add(new NavigationBarColorPackage());
                    packages.add(new AppearancePackage());
                    packages.add(new WebViewCachePackage());
                    packages.add(new FlagSecurePackage());
                    packages.add(new WalletPackage());
                    return packages;
                }

                @Override
                protected String getJSMainModuleName() {
                    return "index";
                }

                @Override
                protected boolean isNewArchEnabled() {
                    return BuildConfig.IS_NEW_ARCHITECTURE_ENABLED;
                }
            });

    @Override
    public ReactHost getReactHost() {
        return ReactNativeHostWrapper.createReactHost(this, mReactNativeHost);
    }

    @Override
    public ReactNativeHost getReactNativeHost() {
        return mReactNativeHost;
    }

    @Override
    public void onCreate() {
        ReactNativePerformance.onAppStarted();
        super.onCreate();
        loadReactNative(this);

        IntercomModule.initialize(this, BuildConfig.INTERCOM_ANDROID_API, BuildConfig.INTERCOM_APP);

        ApplicationLifecycleDispatcher.onApplicationCreate(this);

        java.util.List<cloud.mindbox.mobile_sdk.pushes.MindboxPushService> pushServices = new java.util.ArrayList<>();

        if (MindboxFirebase.INSTANCE != null) {
            pushServices.add(MindboxFirebase.INSTANCE);
        }

        Mindbox.INSTANCE.initPushServices(this, pushServices);
    }

    @Override
    public void onConfigurationChanged(@NonNull Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        ApplicationLifecycleDispatcher.onConfigurationChanged(this, newConfig);

        Intent themeStyleIntent = new Intent("THEME_STYLE_UPDATED");
        String style = "light";
        int currentNightMode = newConfig.uiMode & Configuration.UI_MODE_NIGHT_MASK;

        switch (currentNightMode) {
            case Configuration.UI_MODE_NIGHT_NO:
                style = "light";
                break;
            case Configuration.UI_MODE_NIGHT_YES:
                style = "dark";
                break;
        }

        Bundle dataBundle = new Bundle();
        dataBundle.putString("style", style);
        themeStyleIntent.putExtras(dataBundle);

        this.sendBroadcast(themeStyleIntent);
    }
}
