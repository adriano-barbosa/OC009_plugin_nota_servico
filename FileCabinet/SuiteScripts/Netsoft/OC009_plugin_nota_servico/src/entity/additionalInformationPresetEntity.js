/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/additionalInformationPresetDAO"], function (require, exports, additionalInformationPresetDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getAdditionalInformationPresetDataForTransactionNatureId = exports.getAdditionalInformationPresetList = void 0;
    var getAdditionalInformationPresetList = function () {
        return (0, additionalInformationPresetDAO_1.queryAdditionalInformationPresetList)();
    };
    exports.getAdditionalInformationPresetList = getAdditionalInformationPresetList;
    var getAdditionalInformationPresetDataForTransactionNatureId = function (transactionNatureId) {
        return (0, additionalInformationPresetDAO_1.queryAdditionalInformationPresetDataForTransactionNatureId)(transactionNatureId);
    };
    exports.getAdditionalInformationPresetDataForTransactionNatureId = getAdditionalInformationPresetDataForTransactionNatureId;
});
