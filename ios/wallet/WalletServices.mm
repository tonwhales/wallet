#import "WalletServices.h"

#import <ReactNativePerformance/ReactNativePerformance.h>
#import <RNAppsFlyer.h>
#import <IntercomModule.h>
#import <React/RCTBridgeModule.h>

@interface WalletServices () <RCTBridgeModule>
@end

@implementation WalletServices

RCT_EXPORT_MODULE()

+ (BOOL)requiresMainQueueSetup
{
  return NO;
}

+ (BOOL)intercomConfigured
{
  NSBundle *bundle = NSBundle.mainBundle;
  return [[bundle objectForInfoDictionaryKey:@"INTERCOM_IOS_API"] length] > 0 &&
         [[bundle objectForInfoDictionaryKey:@"INTERCOM_APP"] length] > 0;
}

- (NSDictionary *)constantsToExport
{
  return @{@"intercomConfigured": @([WalletServices intercomConfigured])};
}

+ (void)start
{
  [ReactNativePerformance onAppStarted];
  if (![self intercomConfigured]) {
    return;
  }
  NSString *apiKey = [[NSBundle mainBundle] objectForInfoDictionaryKey:@"INTERCOM_IOS_API"];
  NSString *appId = [[NSBundle mainBundle] objectForInfoDictionaryKey:@"INTERCOM_APP"];
  [IntercomModule initialize:apiKey withAppId:appId];
}

+ (void)handleURL:(NSURL *)url options:(NSDictionary *)options
{
  [[AppsFlyerAttribution shared] handleOpenUrl:url options:options];
}

+ (void)continueActivity:(NSUserActivity *)activity restorationHandler:(void (^)(NSArray *))handler
{
  [[AppsFlyerAttribution shared] continueUserActivity:activity restorationHandler:handler];
}

@end
