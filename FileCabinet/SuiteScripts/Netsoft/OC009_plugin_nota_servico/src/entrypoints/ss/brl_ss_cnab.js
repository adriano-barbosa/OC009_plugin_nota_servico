/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "../lib/external/tslib", "../spa/constants", "../../entity/bankingInformationEntity", "../../entity/cnabDeliveryFileEntity", "../../lib/cnabUtilsServerLib"], function (require, exports, tslib_1, constants_1, bankingInformationEntity_1, cnabDeliveryFileEntity_1, cnabUtilsServerLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        var body = JSON.parse(context.request.body);
        if (body.endpoint === constants_1.CNAB_ENDPOINTS.BANKING_INFORMATION) {
            var subsidiaries = body.params.subsidiaries;
            var cnabStandard = body.params.cnabStandard;
            var bankingInformation = (0, bankingInformationEntity_1.getActiveBankingInformationBySubsidiaries)(subsidiaries, cnabStandard);
            context.response.write(JSON.stringify(bankingInformation));
        }
        if (body.endpoint === constants_1.CNAB_ENDPOINTS.LAYOUT) {
            var _a = body.params, cnabStandard = _a.cnabStandard, bankInfoId = _a.bankInfoId;
            var layout = (0, bankingInformationEntity_1.getDeliveryLayoutByBankInfoAndCnabStandard)(cnabStandard, bankInfoId) || 0;
            context.response.write(JSON.stringify(layout));
        }
        if (body.endpoint === constants_1.CNAB_ENDPOINTS.CREATE_REQUEST) {
            var params = body.params;
            var requestId = (0, cnabUtilsServerLib_1.createCnabDeliveryFileRequest)(tslib_1.__assign(tslib_1.__assign({}, params), { cnabStandard: (0, cnabDeliveryFileEntity_1.getCnabStandardValue)(params.cnabStandard) }));
            context.response.write(JSON.stringify({ id: requestId }));
        }
        return null;
    }
    exports.onRequest = onRequest;
});
