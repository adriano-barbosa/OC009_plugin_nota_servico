/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/additionalInformationPreset", "../types/transactionNature", "./dao"], function (require, exports, additionalInformationPreset_1, transactionNature_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryAdditionalInformationPresetDataForTransactionNatureId = exports.queryAdditionalInformationPresetList = void 0;
    var queryAdditionalInformationPresetList = function () {
        var _a;
        var sql = "SELECT ".concat(additionalInformationPreset_1.AdditionalInformationPresetFields.Id, ",\n                        ").concat(additionalInformationPreset_1.AdditionalInformationPresetFields.AdditionalInformation, "\n                 FROM ").concat(additionalInformationPreset_1.AdditionalInformationPresetRecordType);
        var additionalInformationResults = (_a = new dao_1.QueryWrapper().runSuiteQL(sql)) !== null && _a !== void 0 ? _a : [];
        var additionalInformationMap = {};
        additionalInformationResults.forEach(function (additionalInformation) {
            additionalInformationMap[additionalInformation[additionalInformationPreset_1.AdditionalInformationPresetFields.Id]] =
                additionalInformation[additionalInformationPreset_1.AdditionalInformationPresetFields.AdditionalInformation];
        });
        return additionalInformationMap;
    };
    exports.queryAdditionalInformationPresetList = queryAdditionalInformationPresetList;
    var queryAdditionalInformationPresetDataForTransactionNatureId = function (transactionNatureId) {
        if (!transactionNatureId)
            return null;
        var sql = "SELECT ".concat(additionalInformationPreset_1.AdditionalInformationPresetRecordType, ".").concat(additionalInformationPreset_1.AdditionalInformationPresetFields.Id, ",\n                        ").concat(additionalInformationPreset_1.AdditionalInformationPresetRecordType, ".").concat(additionalInformationPreset_1.AdditionalInformationPresetFields.AdditionalInformation, "\n                 FROM ").concat(transactionNature_1.TransactionNatureTable, "\n                 JOIN ").concat(additionalInformationPreset_1.AdditionalInformationPresetRecordType, " (NOLOCK) ON\n                        ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.DefaultAdditionalInformationPreset, " = ").concat(additionalInformationPreset_1.AdditionalInformationPresetRecordType, ".").concat(additionalInformationPreset_1.AdditionalInformationPresetFields.Id, "\n                 WHERE ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.Id, " = '").concat(transactionNatureId, "'");
        var defaultAdditionalInformation = new dao_1.QueryWrapper().runSuiteQL(sql);
        var returnData = null;
        if (defaultAdditionalInformation.length > 0) {
            returnData = {
                id: defaultAdditionalInformation[0][additionalInformationPreset_1.AdditionalInformationPresetFields.Id],
                additionalInformationText: defaultAdditionalInformation[0][additionalInformationPreset_1.AdditionalInformationPresetFields.AdditionalInformation]
            };
        }
        return returnData;
    };
    exports.queryAdditionalInformationPresetDataForTransactionNatureId = queryAdditionalInformationPresetDataForTransactionNatureId;
});
