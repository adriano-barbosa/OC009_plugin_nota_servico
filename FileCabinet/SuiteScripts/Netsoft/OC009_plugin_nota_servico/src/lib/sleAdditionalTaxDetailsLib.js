/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./sleAPILib", "../types/item", "../types/transaction"], function (require, exports, sleAPILib_1, item_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isTypeOfDatePayment = exports.getTypeOfDateByLineAndTaxCode = void 0;
    function getTypeOfDateByLineAndTaxCode(additionalTaxDetails, lineNumber, taxCodeName) {
        var _a;
        var taxLineInformation = ((_a = additionalTaxDetails.filter(function (additionalTaxDetail) { return additionalTaxDetail.lineNumber === lineNumber; })[0]) === null || _a === void 0 ? void 0 : _a.taxesLineInformation) || [];
        var typeOfDateParameter = taxLineInformation.filter(function (taxLine) { return taxLine.taxCodeName === taxCodeName && taxLine.taxRateParameterType === sleAPILib_1.TYPE_OF_DATE; })[0];
        return typeOfDateParameter === null || typeOfDateParameter === void 0 ? void 0 : typeOfDateParameter.taxRateParameterValue;
    }
    exports.getTypeOfDateByLineAndTaxCode = getTypeOfDateByLineAndTaxCode;
    function isTypeOfDatePayment(taxCodeName, taxDetailReference, additionalTaxDetails, record) {
        var lineNumber = getItemLineNumberByTaxDetailReference(record, taxDetailReference);
        var typeOfDate = getTypeOfDateByLineAndTaxCode(additionalTaxDetails, lineNumber, taxCodeName);
        return (typeOfDate === null || typeOfDate === void 0 ? void 0 : typeOfDate.toUpperCase()) === sleAPILib_1.TYPE_OF_DATE_VALUE.PAYMENT;
    }
    exports.isTypeOfDatePayment = isTypeOfDatePayment;
    function getItemLineNumberByTaxDetailReference(record, reference) {
        var itemsLineCount = record.getLineCount({ sublistId: transaction_1.ItemSublistId });
        var line = 0;
        for (var i = 0; i < itemsLineCount; i++) {
            var itemTaxDetailReferece = record.getSublistValue({ fieldId: transaction_1.TransactionItemFields.Reference, line: i, sublistId: transaction_1.ItemSublistId });
            var itemType = record.getSublistValue({ fieldId: transaction_1.TransactionItemFields.ItemType, line: i, sublistId: transaction_1.ItemSublistId });
            if (!invalidItemType(itemType)) {
                line++;
            }
            if (itemTaxDetailReferece === reference) {
                return line;
            }
        }
        return 0;
    }
    function invalidItemType(itemType) {
        return itemType == item_1.DISCOUNT_ITEM_TYPE || itemType == item_1.DESCRIPTION_ITEM_TYPE || itemType == item_1.SUBTOTAL_ITEM_TYPE;
    }
});
