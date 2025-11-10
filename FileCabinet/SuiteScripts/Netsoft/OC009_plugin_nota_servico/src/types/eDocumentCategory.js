/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EDocumentCategoryExternalId = exports.EDocumentCategoryFields = exports.EDocumentCategoryTable = exports.EDocumentCategoryRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.EDocumentCategoryRecordType = "customrecord_ecs_edoc_category";
    exports.EDocumentCategoryTable = "customrecord_ecs_edoc_category";
    // Stryker restore all
    var EDocumentCategoryFields;
    (function (EDocumentCategoryFields) {
        EDocumentCategoryFields["Id"] = "id";
        EDocumentCategoryFields["Name"] = "name";
        EDocumentCategoryFields["ExternalId"] = "externalid";
    })(EDocumentCategoryFields = exports.EDocumentCategoryFields || (exports.EDocumentCategoryFields = {}));
    var EDocumentCategoryExternalId;
    (function (EDocumentCategoryExternalId) {
        EDocumentCategoryExternalId["Goods"] = "Goods";
        EDocumentCategoryExternalId["Services"] = "Service";
        EDocumentCategoryExternalId["Gnre"] = "GNRE";
        EDocumentCategoryExternalId["SatCashReceipt"] = "BRL_SAT_CASH_RECEIPT";
        EDocumentCategoryExternalId["TaxExpenseUtility"] = "BRL_TAX_EXPENSE_UTILITY";
        EDocumentCategoryExternalId["BillOfLading"] = "BRL_BILL_OF_LADING";
    })(EDocumentCategoryExternalId = exports.EDocumentCategoryExternalId || (exports.EDocumentCategoryExternalId = {}));
});
