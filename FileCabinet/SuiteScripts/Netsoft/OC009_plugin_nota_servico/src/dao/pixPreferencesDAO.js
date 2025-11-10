/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "./dao", "../types/pixPreferences"], function (require, exports, query, dao_1, pixPreferences_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryPixPreferencesById = exports.queryPixPreferencesByPixKeys = exports.queryPixPreferencesByBankingInformation = void 0;
    var queryPixPreferencesByBankingInformation = function (bankingInformationId) {
        var queryWrapper = new dao_1.QueryWrapper(pixPreferences_1.PixPreferencesTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: pixPreferences_1.PixPreferencesFields.Id
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: pixPreferences_1.PixPreferencesFields.BankingInformation,
            operator: query.Operator.ANY_OF,
            values: [bankingInformationId]
        });
        var result = queryWrapper.run(condition, columns);
        if (result && result.length > 0) {
            return result.map(function (row) {
                return {
                    id: row[pixPreferences_1.PixPreferencesFields.Id]
                };
            });
        }
        return null;
    };
    exports.queryPixPreferencesByBankingInformation = queryPixPreferencesByBankingInformation;
    var queryPixPreferencesByPixKeys = function (keys) {
        var queryWrapper = new dao_1.QueryWrapper(pixPreferences_1.PixPreferencesTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: pixPreferences_1.PixPreferencesFields.BankingInformation
            }),
            queryWrapper.query.createColumn({
                fieldId: pixPreferences_1.PixPreferencesFields.PixKey
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: pixPreferences_1.PixPreferencesFields.PixKey,
            operator: query.Operator.ANY_OF,
            values: keys
        });
        var result = queryWrapper.run(condition, columns);
        if (result && result.length > 0) {
            return result.map(function (row) {
                return {
                    bankingInformation: row[pixPreferences_1.PixPreferencesFields.BankingInformation],
                    pixKey: row[pixPreferences_1.PixPreferencesFields.PixKey]
                };
            });
        }
        return null;
    };
    exports.queryPixPreferencesByPixKeys = queryPixPreferencesByPixKeys;
    var queryPixPreferencesById = function (pixPreferenceId) {
        if (!pixPreferenceId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(pixPreferences_1.PixPreferencesTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: pixPreferences_1.PixPreferencesFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: pixPreferences_1.PixPreferencesFields.BankingInformation
            }),
            queryWrapper.query.createColumn({
                fieldId: pixPreferences_1.PixPreferencesFields.KeyType
            }),
            queryWrapper.query.createColumn({
                fieldId: pixPreferences_1.PixPreferencesFields.PixKey
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: pixPreferences_1.PixPreferencesFields.Id,
            operator: query.Operator.ANY_OF,
            values: [pixPreferenceId]
        });
        var result = queryWrapper.run(condition, columns);
        if (result && result.length > 0) {
            return {
                id: result[0][pixPreferences_1.PixPreferencesFields.Id],
                bankingInformation: result[0][pixPreferences_1.PixPreferencesFields.BankingInformation],
                keyType: result[0][pixPreferences_1.PixPreferencesFields.KeyType],
                pixKey: result[0][pixPreferences_1.PixPreferencesFields.PixKey]
            };
        }
        return null;
    };
    exports.queryPixPreferencesById = queryPixPreferencesById;
});
