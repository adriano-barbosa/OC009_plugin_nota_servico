define(["require", "exports", "N/ui/message", "../translator/translator", "./federalTaxRegFormattingLib", "./federalTaxRegValidationLib", "./stringFormatterLib", "../const/translationKeys", "../entrypoints/cs/BannerHandler", "../types/transaction"], function (require, exports, message, translator_1, federalTaxRegFormattingLib_1, federalTaxRegValidationLib_1, stringFormatterLib_1, translationKeys_1, BannerHandler_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateAndSetFederalTaxRegistrationForCNPJ = exports.federalTaxRegistrationFieldChanged = exports.validateAndSetFederalTaxRegistration = void 0;
    /**
     * Validates and sets the formatted value for the Federal Tax Registration field
     *
     * @param {Object} ValidateAndSetFederalTaxRegistrationContext
     * @param {string} currentRecord The current record to be manipulated
     * @param {string} federalTaxRegFieldId The federal tax registration field's ID
     * @param {string} isPersonFieldId The type field's ID
     * @param {string} titleScriptId The ID of the translation string for the banner title
     * @param {string} messageScriptId The ID of the translation string for the banner message
     * @param {message.Type} type The type of the banner message
     */
    var validateAndSetFederalTaxRegistration = function (_a) {
        var currentRecord = _a.currentRecord, federalTaxRegFieldId = _a.federalTaxRegFieldId, isPersonFieldId = _a.isPersonFieldId, messageScriptId = _a.messageScriptId, titleScriptId = _a.titleScriptId, _b = _a.messageType, messageType = _b === void 0 ? message.Type.WARNING : _b;
        var fieldContent = currentRecord.getValue(federalTaxRegFieldId);
        var isPerson = false;
        if (isPersonFieldId) {
            isPerson = currentRecord.getValue(isPersonFieldId) === "T";
        }
        if (fieldContent && fieldContent.length > 0) {
            var cleanValue = (0, stringFormatterLib_1.removeFormatting)(fieldContent);
            if (!(0, federalTaxRegValidationLib_1.isFederalTaxRegistrationValid)(cleanValue, isPerson)) {
                var messageContext = {
                    message: (0, translator_1.translate)(messageScriptId),
                    type: messageType
                };
                if (titleScriptId) {
                    messageContext["title"] = (0, translator_1.translate)(titleScriptId);
                }
                BannerHandler_1.BannerHandler.getInstance().showBanner(messageContext);
                return;
            }
            currentRecord.setValue({
                fieldId: federalTaxRegFieldId,
                value: (0, federalTaxRegFormattingLib_1.getFormattedFederalRegistration)(cleanValue, isPerson),
                ignoreFieldChange: true
            });
            BannerHandler_1.BannerHandler.getInstance().hideBanner();
        }
    };
    exports.validateAndSetFederalTaxRegistration = validateAndSetFederalTaxRegistration;
    function federalTaxRegistrationFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration) {
            (0, exports.validateAndSetFederalTaxRegistration)({
                currentRecord: context.currentRecord,
                federalTaxRegFieldId: transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
                messageScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_MSG,
                titleScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_TITLE,
                messageType: message.Type.ERROR
            });
        }
    }
    exports.federalTaxRegistrationFieldChanged = federalTaxRegistrationFieldChanged;
    var validateAndSetFederalTaxRegistrationForCNPJ = function (_a) {
        var currentRecord = _a.currentRecord, federalTaxRegFieldId = _a.federalTaxRegFieldId, messageScriptId = _a.messageScriptId, titleScriptId = _a.titleScriptId, _b = _a.messageType, messageType = _b === void 0 ? message.Type.WARNING : _b;
        var fieldContent = currentRecord.getValue(federalTaxRegFieldId);
        if (fieldContent && fieldContent.length > 0) {
            var cleanValue = (0, stringFormatterLib_1.removeFormatting)(fieldContent);
            if (!(0, federalTaxRegValidationLib_1.isCNPJValid)(cleanValue)) {
                var messageContext = {
                    message: (0, translator_1.translate)(messageScriptId),
                    type: messageType
                };
                if (titleScriptId) {
                    messageContext["title"] = (0, translator_1.translate)(titleScriptId);
                }
                BannerHandler_1.BannerHandler.getInstance().showBanner(messageContext);
                return;
            }
            currentRecord.setValue({
                fieldId: federalTaxRegFieldId,
                value: (0, federalTaxRegFormattingLib_1.getFormattedFederalRegistration)(cleanValue, false),
                ignoreFieldChange: true
            });
            BannerHandler_1.BannerHandler.getInstance().hideBanner();
        }
    };
    exports.validateAndSetFederalTaxRegistrationForCNPJ = validateAndSetFederalTaxRegistrationForCNPJ;
});
