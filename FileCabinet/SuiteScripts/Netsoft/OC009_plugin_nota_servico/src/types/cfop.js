/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CFOPFields = exports.CFOPTable = exports.CFOPRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CFOPRecordType = "customrecord_ftebr_cfop";
    exports.CFOPTable = "customrecord_ftebr_cfop";
    // Stryker restore all
    var CFOPFields;
    (function (CFOPFields) {
        CFOPFields["Id"] = "id";
        CFOPFields["Name"] = "name";
        CFOPFields["Description"] = "custrecord_ftebr_cfop_lt_description";
        CFOPFields["Code"] = "custrecord_ftebr_cfop_t_code";
    })(CFOPFields = exports.CFOPFields || (exports.CFOPFields = {}));
});
