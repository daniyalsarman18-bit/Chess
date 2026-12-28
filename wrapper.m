#import <JavaScriptCore/JavaScriptCore.h>
#include "script.h"

static JSContext *ctx;

__attribute__((constructor))
static void init(void) {
    dispatch_async(dispatch_get_main_queue(), ^{
        ctx = [JSContext new];
        ctx.exceptionHandler = ^(JSContext *c, JSValue *e) {
            NSLog(@"JS error: %@", e);
        };
        ctx[@"log"] = ^(NSString *s) { NSLog(@"JS: %@", s); };
        NSString *src = [[NSString alloc] initWithBytes:script_js
            length:script_js_len encoding:NSUTF8StringEncoding];
        [ctx evaluateScript:src];
    });
}
