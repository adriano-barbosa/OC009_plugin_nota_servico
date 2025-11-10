/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/ui/message"], function (require, exports, message) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BannerHandler = void 0;
    var BannerHandler = /** @class */ (function () {
        function BannerHandler() {
            this.currentBanner = null;
        }
        BannerHandler.getInstance = function () {
            if (!BannerHandler.instance) {
                BannerHandler.instance = new BannerHandler();
            }
            return BannerHandler.instance;
        };
        BannerHandler.prototype.showBanner = function (messageOptions) {
            if (!messageOptions)
                return;
            if (this.currentBanner) {
                this.currentBanner.hide();
            }
            this.currentBanner = message.create(messageOptions);
            this.currentBanner.show();
        };
        BannerHandler.prototype.hideBanner = function () {
            if (this.currentBanner) {
                this.currentBanner.hide();
            }
        };
        return BannerHandler;
    }());
    exports.BannerHandler = BannerHandler;
});
