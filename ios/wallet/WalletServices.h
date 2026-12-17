#import <UIKit/UIKit.h>

NS_ASSUME_NONNULL_BEGIN
@interface WalletServices : NSObject
+ (void)start;
+ (void)handleURL:(NSURL *)url options:(NSDictionary *)options;
+ (void)continueActivity:(NSUserActivity *)activity restorationHandler:(void (^)(NSArray * _Nullable))handler;
@end
NS_ASSUME_NONNULL_END
