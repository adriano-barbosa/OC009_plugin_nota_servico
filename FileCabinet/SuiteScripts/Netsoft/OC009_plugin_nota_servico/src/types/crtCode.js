/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CrtCodeFields = exports.CrtCodeTable = exports.CrtCodeRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CrtCodeRecordType = "customrecord_ftebr_crt";
    exports.CrtCodeTable = "customrecord_ftebr_crt";
    // Stryker restore all
    var CrtCodeFields;
    (function (CrtCodeFields) {
        CrtCodeFields["Id"] = "id";
        CrtCodeFields["TaxRegime"] = "custrecord_ftebr_crt_l_taxregime";
        CrtCodeFields["ExternalId"] = "externalid";
        CrtCodeFields["Name"] = "name";
        CrtCodeFields["CrtCode"] = "custrecord_ftebr_crt_t_code";
    })(CrtCodeFields = exports.CrtCodeFields || (exports.CrtCodeFields = {}));
});
