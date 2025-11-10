/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/cnabGenerationPurpose", "./dao"], function (require, exports, cnabGenerationPurpose_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCnabGenerationPurposeScriptIdById = exports.queryCnabGenerationPurposeIdByScriptId = void 0;
    var queryCnabGenerationPurposeIdByScriptId = function (generationPurpose) {
        if (!generationPurpose) {
            return null;
        }
        var customListWrapper = new dao_1.CustomListWrapper(cnabGenerationPurpose_1.CnabGenerationPurposeCustomList);
        return customListWrapper.getCustomListOptionId(generationPurpose);
    };
    exports.queryCnabGenerationPurposeIdByScriptId = queryCnabGenerationPurposeIdByScriptId;
    var queryCnabGenerationPurposeScriptIdById = function (generationPurposeId) {
        if (!generationPurposeId) {
            return null;
        }
        var customListWrapper = new dao_1.CustomListWrapper(cnabGenerationPurpose_1.CnabGenerationPurposeCustomList);
        return customListWrapper.getCustomListOptionScriptId(generationPurposeId);
    };
    exports.queryCnabGenerationPurposeScriptIdById = queryCnabGenerationPurposeScriptIdById;
});
