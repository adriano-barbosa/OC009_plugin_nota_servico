/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/clientCacheLib", "../dao/cnabGenerationPurposeDAO"], function (require, exports, clientCacheLib_1, cnabGenerationPurposeDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabGenerationPurposeIdByScriptId = void 0;
    var getCnabStandardIdByScriptIdCache = new clientCacheLib_1.ClientCache();
    var getCnabGenerationPurposeIdByScriptId = function (generationPurpose) {
        return getCnabStandardIdByScriptIdCache.get({
            key: generationPurpose,
            loader: function () { return (0, cnabGenerationPurposeDAO_1.queryCnabGenerationPurposeIdByScriptId)(generationPurpose); }
        });
    };
    exports.getCnabGenerationPurposeIdByScriptId = getCnabGenerationPurposeIdByScriptId;
});
