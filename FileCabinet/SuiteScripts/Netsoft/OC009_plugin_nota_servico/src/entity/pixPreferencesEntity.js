/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/pixPreferencesDAO"], function (require, exports, pixPreferencesDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPixPreferencesById = exports.getPixPreferencesByPixKeys = exports.countPixPreferencesByBankingInformation = void 0;
    var countPixPreferencesByBankingInformation = function (bankingInformationId) {
        var bankingInformation = (0, pixPreferencesDAO_1.queryPixPreferencesByBankingInformation)(bankingInformationId);
        return bankingInformation ? bankingInformation.length : 0;
    };
    exports.countPixPreferencesByBankingInformation = countPixPreferencesByBankingInformation;
    var getPixPreferencesByPixKeys = function (keys) {
        return (0, pixPreferencesDAO_1.queryPixPreferencesByPixKeys)(keys);
    };
    exports.getPixPreferencesByPixKeys = getPixPreferencesByPixKeys;
    var getPixPreferencesById = function (pixPreferenceId) {
        return (0, pixPreferencesDAO_1.queryPixPreferencesById)(pixPreferenceId);
    };
    exports.getPixPreferencesById = getPixPreferencesById;
});
