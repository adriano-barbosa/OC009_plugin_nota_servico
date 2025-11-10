/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseAccessKey = exports.parseAccessKeys = exports.REFERENCED_ACCESS_KEYS_TO_DISPLAY_ON_UI = exports.ACCESS_KEY_LIST_SEPARATOR = exports.ACCESS_KEY_LENGTH = void 0;
    exports.ACCESS_KEY_LENGTH = 44;
    exports.ACCESS_KEY_LIST_SEPARATOR = String.fromCharCode(13) + String.fromCharCode(10);
    exports.REFERENCED_ACCESS_KEYS_TO_DISPLAY_ON_UI = 5;
    /**
     * Parses access keys string value that are separated by a break line
     * @param {string} accessKeys Access keys string value
     * @returns {AccessKeyData[]} The access key data values
     */
    function parseAccessKeys(accessKeys) {
        if (!accessKeys) {
            return [];
        }
        var accessKeyList = accessKeys.split(exports.ACCESS_KEY_LIST_SEPARATOR);
        return accessKeyList.map(function (accessKey) { return parseAccessKey(accessKey); }).filter(function (accessKey) { return !!accessKey; });
    }
    exports.parseAccessKeys = parseAccessKeys;
    /**
     * Parses the access key string value to get the inside values separately
     * @param {string} accessKey Access key string value
     * @returns {AccessKeyData} The access key data values
     */
    function parseAccessKey(accessKey) {
        if (!accessKey || accessKey.length !== exports.ACCESS_KEY_LENGTH) {
            return null;
        }
        return {
            issuerState: parseAsString(accessKey, 0, 2),
            yearMonth: parseAsString(accessKey, 2, 4),
            federalTaxRegistration: parseAsString(accessKey, 6, 14),
            model: parseAsString(accessKey, 20, 2),
            series: parseAsNumber(accessKey, 22, 3),
            documentNumber: parseAsNumber(accessKey, 25, 9),
            emissionType: parseAsString(accessKey, 34, 1),
            accessKeyNumber: parseAsNumber(accessKey, 35, 8),
            accessKeyCheckDigit: parseAsNumber(accessKey, 43, 1),
            originalAccessKey: accessKey
        };
    }
    exports.parseAccessKey = parseAccessKey;
    function parseAsString(accessKey, start, size) {
        return accessKey.substring(start, start + size);
    }
    function parseAsNumber(accessKey, start, size) {
        return Number(accessKey.substring(start, start + size));
    }
});
