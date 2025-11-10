/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../entity/cfopEntity", "../../types/transactionNature", "../../const/translationKeys", "../../types/transactionNaturePurpose", "../../entity/transactioNaturePurposeEntity", "../../translator/translator", "./BannerHandler", "N/ui/message"], function (require, exports, cfopEntity_1, transactionNature_1, translationKeys_1, transactionNaturePurpose_1, transactioNaturePurposeEntity_1, translator_1, BannerHandler_1, message) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setSuggestedCFOPs = exports.fieldChanged = exports.pageInit = void 0;
    var originalPurposeValues = [];
    function pageInit(context) {
        var isEdit = !!context.currentRecord.id;
        if (isEdit) {
            originalPurposeValues = context.currentRecord.getValue({ fieldId: transactionNature_1.TransactionNatureFields.Purpose });
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        if (context.fieldId === transactionNature_1.TransactionNatureCustPageFields.OutgoingIntrastateCfop) {
            (0, exports.setSuggestedCFOPs)(transactionNature_1.TransactionNatureCustPageFields.OutgoingIntrastateCfop, transactionNature_1.TransactionNatureCustPageFields.OutgoingInterstateCfop, transactionNature_1.TransactionNatureCustPageFields.OutgoingInternationalCfop, context.currentRecord);
        }
        if (context.fieldId === transactionNature_1.TransactionNatureCustPageFields.IncomingIntrastateCfop) {
            (0, exports.setSuggestedCFOPs)(transactionNature_1.TransactionNatureCustPageFields.IncomingIntrastateCfop, transactionNature_1.TransactionNatureCustPageFields.IncomingInterstateCfop, transactionNature_1.TransactionNatureCustPageFields.IncomingInternationalCfop, context.currentRecord);
        }
        validatePurposeFieldChanged(context);
    }
    exports.fieldChanged = fieldChanged;
    var setSuggestedCFOPs = function (intrastateFieldId, interstateFieldId, internationalFieldId, currentRecord) {
        var intrastateCfopText = currentRecord.getText(intrastateFieldId);
        var interstateCfop = (0, cfopEntity_1.getSuggestedCfopFromIntrastateCfop)(intrastateCfopText, cfopEntity_1.CFOPTransactionDestination.Interstate);
        var internationalCfop = (0, cfopEntity_1.getSuggestedCfopFromIntrastateCfop)(intrastateCfopText, cfopEntity_1.CFOPTransactionDestination.International);
        currentRecord.setValue({
            fieldId: interstateFieldId,
            value: (interstateCfop === null || interstateCfop === void 0 ? void 0 : interstateCfop.id) || "",
            ignoreFieldChange: true
        });
        currentRecord.setValue({
            fieldId: internationalFieldId,
            value: (internationalCfop === null || internationalCfop === void 0 ? void 0 : internationalCfop.id) || "",
            ignoreFieldChange: true
        });
    };
    exports.setSuggestedCFOPs = setSuggestedCFOPs;
    function validatePurposeFieldChanged(context) {
        var isEdit = !!context.currentRecord.id;
        if (isEdit && context.fieldId === transactionNature_1.TransactionNatureFields.Purpose) {
            var importOfGoodsPurposeId = (0, transactioNaturePurposeEntity_1.getPurposeIdByExternalId)(transactionNaturePurpose_1.TransactionNaturePurposeValues.ImportOfGoods);
            var newPurposeValues = context.currentRecord.getValue({ fieldId: transactionNature_1.TransactionNatureFields.Purpose });
            if (originalPurposeValues.indexOf(importOfGoodsPurposeId) > -1 && newPurposeValues.indexOf(importOfGoodsPurposeId) === -1) {
                var transactionNatureName = context.currentRecord.getValue({ fieldId: transactionNature_1.TransactionNatureFields.Name });
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.IMPORT_OF_GOODS_REMOVED_BANNER_MSG, [transactionNatureName]),
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.IMPORT_OF_GOODS_REMOVED_BANNER_TITLE),
                    type: message.Type.WARNING
                });
            }
        }
    }
});
