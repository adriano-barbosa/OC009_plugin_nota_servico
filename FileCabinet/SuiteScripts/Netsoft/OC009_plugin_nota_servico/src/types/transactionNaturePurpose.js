/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TransactionNaturePurposeValues = exports.TransactionNaturePurposeFields = exports.TransactionNaturePurposeRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.TransactionNaturePurposeRecordType = "customrecord_brl_tran_nature_purpose";
    // Stryker restore all
    var TransactionNaturePurposeFields;
    (function (TransactionNaturePurposeFields) {
        TransactionNaturePurposeFields["Id"] = "id";
        TransactionNaturePurposeFields["ExternalId"] = "externalid";
        TransactionNaturePurposeFields["Name"] = "name";
        TransactionNaturePurposeFields["StandardRecord"] = "custrecord_brl_trnatp_f_std_record";
    })(TransactionNaturePurposeFields = exports.TransactionNaturePurposeFields || (exports.TransactionNaturePurposeFields = {}));
    var TransactionNaturePurposeValues;
    (function (TransactionNaturePurposeValues) {
        TransactionNaturePurposeValues["ImportOfGoods"] = "BRL_IMPORT_OF_GOODS";
        TransactionNaturePurposeValues["SaleToEndConsumer"] = "BRL_SALE_TO_END_CONSUMER";
    })(TransactionNaturePurposeValues = exports.TransactionNaturePurposeValues || (exports.TransactionNaturePurposeValues = {}));
});
