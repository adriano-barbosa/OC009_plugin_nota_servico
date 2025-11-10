/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/cnabStandard", "./dao"], function (require, exports, cnabStandard_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCnabStandardIdByScriptId = exports.queryCnabStandardScriptIdById = void 0;
    var queryCnabStandardScriptIdById = function (id) {
        if (!id) {
            return null;
        }
        var customListWrapper = new dao_1.CustomListWrapper(cnabStandard_1.CnabStandardCustomList);
        return customListWrapper.getCustomListOptionScriptId(id);
    };
    exports.queryCnabStandardScriptIdById = queryCnabStandardScriptIdById;
    var queryCnabStandardIdByScriptId = function (cnabStandard) {
        if (!cnabStandard) {
            return null;
        }
        var customListWrapper = new dao_1.CustomListWrapper(cnabStandard_1.CnabStandardCustomList);
        return customListWrapper.getCustomListOptionId(cnabStandard);
    };
    exports.queryCnabStandardIdByScriptId = queryCnabStandardIdByScriptId;
});
