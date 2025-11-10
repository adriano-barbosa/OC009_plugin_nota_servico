/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope SameAccount
 */
define(["require", "exports", "N/translation", "N/log", "../const/constants", "../runtime/runtime"], function (require, exports, translation, log, constants_1, runtime_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.translate = exports.Translator = void 0;
    /**
     * Use - singleton for normal use - static properties and methods
     * If needed to use other language than is used in system than use new Translator
     */
    var Translator = /** @class */ (function () {
        function Translator(translationCollection, language) {
            if (translationCollection === void 0) { translationCollection = constants_1.Constants.DEFAULT_TRANSLATION_COLLECTION; }
            if (language === void 0) { language = runtime_1.Runtime.getLanguage(); }
            this.defaultLanguage = "en_US";
            this.translationCollection = translationCollection;
            this.alternativeLanguage = language;
        }
        Object.defineProperty(Translator, "instance", {
            get: function () {
                if (Translator.i === null) {
                    Translator.i = new Translator();
                }
                return Translator.i;
            },
            enumerable: false,
            configurable: true
        });
        /**
         * Translate strings based on translation collections
         * @param {string} translationKey The translation key. Optionaly can be prefixed with the translation collection - ex. custcollection_x.translation_key. If no translation collection prefix is passed, the system uses the default translation collection
         * @param {string[]} params The parameters to be replaced in the translated string (Optional).
         * @returns {string} The translated string
         */
        Translator.translate = function (translationKey, params) {
            var instance = Translator.instance;
            return instance.translate(translationKey, params);
        };
        /**
         * Translate strings based on translation collections
         * @param {string} translationKey The translation key. Optionaly can be prefixed with the translation collection - ex. custcollection_x.translation_key. If no translation collection prefix is passed, the system uses the default translation collection
         * @param {string[]} params The parameters to be replaced in the translated string (Optional).
         * @returns {string} The translated string
         */
        Translator.prototype.translate = function (translationKey, params) {
            if (!translationKey) {
                throw new Error("Translation error: translation key was not provided.");
            }
            var translatedValue;
            var translationKeyParts = this.getTranslationPartsFromStringKey(translationKey);
            if (translationKeyParts != null) {
                var getOptions = {
                    collection: translationKeyParts.collection,
                    key: translationKeyParts.key
                };
                if (this.alternativeLanguage != this.defaultLanguage) {
                    getOptions.locale = this.alternativeLanguage;
                }
                try {
                    if (params == null || params.length < 1) {
                        translatedValue = translation.get(getOptions)();
                    }
                    else {
                        translatedValue = translation.get(getOptions)({
                            params: params
                        });
                    }
                }
                catch (e) {
                    e = e;
                    log.error("Translation error", JSON.stringify(e));
                    switch (e.name) {
                        case "INVALID_LOCALE":
                            throw new Error("Translation language or locale is invalid: '".concat(this.alternativeLanguage, "'"));
                        case "TRANSLATION_KEY_NOT_FOUND":
                            throw new Error("Translation key not found: '".concat(translationKey, "'"));
                        case "INVALID_TRANSLATION_COLLECTION":
                            throw new Error("Translation collection is invalid: '".concat(this.translationCollection, "'"));
                        case "INVALID_TRANSLATION_KEY":
                            throw new Error("Translation key is invalid: '".concat(translationKey, "'"));
                    }
                }
            }
            if (!translatedValue) {
                throw new Error("Missing translation: '".concat(translationKey, "'"));
            }
            return translatedValue;
        };
        /**
         * Extracts the translation collection and translation key from the input key
         * @param {string} inputKey The input key. Optionaly can be prefixed with the translation collection - ex. custcollection_x.translation_key. If no translation collection prefix is passed, the system uses the default translation collection
         * @returns {string} The translated string
         */
        Translator.prototype.getTranslationPartsFromStringKey = function (inputKey) {
            if (inputKey == null)
                return null;
            if (inputKey.indexOf(".") > -1) {
                this.translationCollection = inputKey.split(".")[0];
                return {
                    collection: inputKey.split(".")[0],
                    key: inputKey.split(".")[1]
                };
            }
            else {
                return {
                    collection: this.translationCollection,
                    key: inputKey
                };
            }
        };
        Translator.i = null;
        return Translator;
    }());
    exports.Translator = Translator;
    var translate = function (translationKey, params) {
        return Translator.translate(translationKey, params);
    };
    exports.translate = translate;
});
