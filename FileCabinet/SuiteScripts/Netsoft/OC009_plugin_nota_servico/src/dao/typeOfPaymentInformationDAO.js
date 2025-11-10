/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/typeOfPaymentInformation", "./dao"], function (require, exports, typeOfPaymentInformation_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryTypeOfPaymentInformationScriptIdById = void 0;
    var queryTypeOfPaymentInformationScriptIdById = function (id) {
        if (!id) {
            return null;
        }
        var customListWrapper = new dao_1.CustomListWrapper(typeOfPaymentInformation_1.TypeOfPaymentInformationList);
        return customListWrapper.getCustomListOptionScriptId(id);
    };
    exports.queryTypeOfPaymentInformationScriptIdById = queryTypeOfPaymentInformationScriptIdById;
});
