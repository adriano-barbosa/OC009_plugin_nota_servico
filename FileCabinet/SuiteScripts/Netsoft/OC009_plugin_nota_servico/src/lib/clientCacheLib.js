/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ClientCache = void 0;
    var ClientCache = /** @class */ (function () {
        function ClientCache() {
            this.cachedData = {};
        }
        //TODO: Implement TTL (time to live)
        /** Gets the value stored in the cache, given a key. When the value does not exist, the function executes the loader callback, which loads the values and stores them in the cache
         * @param {GetOptions} options the options include the cache key and loader function
         * @returns {any} The value stored in the cache
         */
        ClientCache.prototype.get = function (options) {
            if (options == null)
                return null;
            if (this.cachedData[options.key]) {
                return this.cachedData[options.key];
            }
            if (options.loader == null)
                return null;
            this.cachedData[options.key] = options.loader();
            return this.cachedData[options.key];
        };
        /** Stores a value in the cache, which is associated with the input key
         * @param {PutOptions} options the options include the cache key and value to be stored
         * */
        ClientCache.prototype.put = function (options) {
            this.cachedData[options.key] = options.value;
        };
        /** Removes data associated with the key from the cache
         * @param {string} key The key to be removed from the cache
         * */
        ClientCache.prototype.remove = function (key) {
            this.cachedData[key] = null;
        };
        return ClientCache;
    }());
    exports.ClientCache = ClientCache;
});
