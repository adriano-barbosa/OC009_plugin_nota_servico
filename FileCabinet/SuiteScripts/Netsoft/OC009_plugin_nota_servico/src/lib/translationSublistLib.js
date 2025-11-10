/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../const/constants", "../translator/translator"], function (require, exports, constants_1, translator_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.fillTranslationsSublist = exports.TranslationSublistColumns = exports.translationsSublist = exports.SUPPORTED_LOCALES = void 0;
    exports.SUPPORTED_LOCALES = [constants_1.Constants.LOCALE_PT_BR, constants_1.Constants.LOCALE_ES_AR, constants_1.Constants.LOCALE_EN_US];
    exports.translationsSublist = "translations";
    var TranslationSublistColumns;
    (function (TranslationSublistColumns) {
        TranslationSublistColumns["Label"] = "label";
        TranslationSublistColumns["Language"] = "language";
        TranslationSublistColumns["Locale"] = "locale";
        TranslationSublistColumns["Help"] = "help";
    })(TranslationSublistColumns = exports.TranslationSublistColumns || (exports.TranslationSublistColumns = {}));
    /**
     * Set the translation strings of a dynamic record with translation sublist based on the values received
     *
     * @param {record.Record} sublistOwner Record object return by n/record module.
     * @param {TranslationSublistFieldValue[]} translationSublistFields translation key to be used to get the translations
     */
    function fillTranslationsSublist(sublistOwner, translationSublistFields) {
        if (translationSublistFields === void 0) { translationSublistFields = []; }
        var lineCount = sublistOwner.getLineCount({ sublistId: exports.translationsSublist });
        var _loop_1 = function (i) {
            sublistOwner.selectLine({
                sublistId: exports.translationsSublist,
                line: i
            });
            var locale = sublistOwner.getCurrentSublistValue({ sublistId: exports.translationsSublist, fieldId: TranslationSublistColumns.Locale });
            if (exports.SUPPORTED_LOCALES.indexOf(locale) > -1 && translationSublistFields.length > 0) {
                translationSublistFields.forEach(function (sublistKey) {
                    sublistOwner.setCurrentSublistValue({
                        sublistId: exports.translationsSublist,
                        fieldId: sublistKey.fieldId,
                        value: new translator_1.Translator(constants_1.Constants.DEFAULT_TRANSLATION_COLLECTION, locale).translate(sublistKey.translationKey)
                    });
                });
                sublistOwner.commitLine({
                    sublistId: exports.translationsSublist
                });
            }
        };
        for (var i = 0; i < lineCount; i++) {
            _loop_1(i);
        }
    }
    exports.fillTranslationsSublist = fillTranslationsSublist;
});
