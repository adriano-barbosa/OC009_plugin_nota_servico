/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../types/transaction", "../../entity/eDocumentCategoryEntity", "../../lib/transactionClientLib", "../../lib/transactionLib", "../../lib/fieldUtilsLib", "../../lib/carrierShippingFormClientLib", "../../lib/arrayLib", "../../lib/federalTaxRegClientUtilsLib", "../../types/eDocumentCategory"], function (require, exports, transaction_1, eDocumentCategoryEntity_1, transactionClientLib_1, transactionLib_1, fieldUtilsLib_1, carrierShippingFormClientLib_1, arrayLib_1, federalTaxRegClientUtilsLib_1, eDocumentCategory_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setGoodsFieldsVisibility = exports.isService = exports.transactionNatureFieldChanged = exports.eDocumentCategoryFieldChanged = exports.subsidiaryEntityFieldChanged = exports.validateLine = exports.validateField = exports.fieldChanged = exports.pageInit = void 0;
    var transactionNatures = [];
    var eDocumentCategories = [];
    function pageInit(context) {
        if (context.mode !== "view") {
            var eDocumentCategoryId = context.currentRecord.getValue({
                fieldId: transaction_1.TransactionCustpageFields.EDocumentCategory
            });
            if (eDocumentCategoryId) {
                var isServicesCategory = (0, exports.isService)(context.currentRecord);
                (0, exports.setGoodsFieldsVisibility)(isServicesCategory, context);
                if (isServicesCategory) {
                    (0, carrierShippingFormClientLib_1.clearShippingFields)(context.currentRecord);
                }
            }
            eDocumentCategories = (0, eDocumentCategoryEntity_1.getEDocumentCategories)(eDocumentCategories);
            transactionNatures = (0, transactionClientLib_1.getAllActiveTransactionNatures)(transactionNatures, context.currentRecord);
            (0, transactionClientLib_1.filterOrResetTransactionNature)(context.currentRecord, transactionNatures, true);
            (0, carrierShippingFormClientLib_1.disableFilledInVendorCarrierInformation)(context.currentRecord);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        (0, exports.subsidiaryEntityFieldChanged)(context);
        (0, exports.eDocumentCategoryFieldChanged)(context);
        (0, exports.transactionNatureFieldChanged)(context);
        (0, federalTaxRegClientUtilsLib_1.federalTaxRegistrationFieldChanged)(context);
        (0, carrierShippingFormClientLib_1.shippingVendorFieldChanged)(context);
        (0, transactionClientLib_1.itemRateOrAmountFieldChanged)(context);
    }
    exports.fieldChanged = fieldChanged;
    function validateField(context) {
        return (0, transactionClientLib_1.validateLineItemCfopCodeField)(context);
    }
    exports.validateField = validateField;
    function validateLine(context) {
        if (context.sublistId == transaction_1.TransactionSublists.Item) {
            (0, transactionClientLib_1.setCurrentItemCfop)(context.currentRecord, null);
        }
        (0, transactionClientLib_1.setOriginCode)(context.currentRecord);
        return true;
    }
    exports.validateLine = validateLine;
    var subsidiaryEntityFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary || context.fieldId === transaction_1.TransactionFields.Entity) {
            (0, transactionLib_1.setEDocumentCategoryBySubsidiary)(context.currentRecord);
            (0, transactionClientLib_1.resetFieldsIfEmptySubsidiaryEntity)(context.currentRecord);
        }
    };
    exports.subsidiaryEntityFieldChanged = subsidiaryEntityFieldChanged;
    var eDocumentCategoryFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.EDocumentCategory) {
            (0, transactionClientLib_1.filterOrResetTransactionNature)(context.currentRecord, transactionNatures);
            var eDocumentCategoryId = context.currentRecord.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory);
            if (eDocumentCategoryId) {
                var isServicesCategory = (0, exports.isService)(context.currentRecord);
                (0, exports.setGoodsFieldsVisibility)(isServicesCategory, context);
                if (isServicesCategory) {
                    (0, carrierShippingFormClientLib_1.clearShippingFields)(context.currentRecord);
                }
            }
        }
    };
    exports.eDocumentCategoryFieldChanged = eDocumentCategoryFieldChanged;
    var transactionNatureFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.TransactionNature) {
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(context.currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature, true);
            if (context.currentRecord.getLineCount(transaction_1.TransactionSublists.Item) > 0) {
                (0, transactionClientLib_1.setDefaultItemCfops)(context.currentRecord);
            }
        }
    };
    exports.transactionNatureFieldChanged = transactionNatureFieldChanged;
    var isService = function (currentRecord) {
        var eDocumentCategoryId = currentRecord.getValue({
            fieldId: transaction_1.TransactionCustpageFields.EDocumentCategory
        });
        if (!eDocumentCategoryId)
            return false;
        eDocumentCategories = (0, eDocumentCategoryEntity_1.getEDocumentCategories)(eDocumentCategories);
        var selectedEDocumentCategory = (0, arrayLib_1.findObjectByKey)(eDocumentCategories, "id", Number.parseInt(eDocumentCategoryId));
        return (selectedEDocumentCategory === null || selectedEDocumentCategory === void 0 ? void 0 : selectedEDocumentCategory.externalId) == eDocumentCategory_1.EDocumentCategoryExternalId.Services;
    };
    exports.isService = isService;
    var setGoodsFieldsVisibility = function (isServicesCategory, context) {
        var isDisabled = isServicesCategory;
        var fieldIds = [
            transaction_1.TransactionCarrierInformationFields.ShippingVendor,
            transaction_1.TransactionCarrierInformationFields.Name,
            transaction_1.TransactionCarrierInformationFields.ShippingServiceType,
            transaction_1.TransactionCarrierInformationFields.ANTTCode,
            transaction_1.TransactionCarrierInformationFields.LicensePlate,
            transaction_1.TransactionCarrierInformationFields.LicensePlateState,
            transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
            transaction_1.TransactionCarrierInformationFields.Address,
            transaction_1.TransactionCarrierInformationFields.City,
            transaction_1.TransactionCarrierInformationFields.State,
            transaction_1.TransactionCarrierInformationFields.StateTaxRegistration,
            transaction_1.TransactionShipmentInformationFields.Quantity,
            transaction_1.TransactionShipmentInformationFields.Species,
            transaction_1.TransactionShipmentInformationFields.Brand,
            transaction_1.TransactionShipmentInformationFields.Numbering,
            transaction_1.TransactionShipmentInformationFields.GrossWeight,
            transaction_1.TransactionShipmentInformationFields.NetWeight
        ];
        (0, fieldUtilsLib_1.setFieldsDisabled)(fieldIds, isDisabled, context.currentRecord);
    };
    exports.setGoodsFieldsVisibility = setGoodsFieldsVisibility;
});
