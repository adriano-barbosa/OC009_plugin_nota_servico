/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../entity/bankingInformationEntity", "../../entity/cnabStandardEntity", "../../types/cnabReturnFile", "../../types/cnabStandard"], function (require, exports, bankingInformationEntity_1, cnabStandardEntity_1, cnabReturnFile_1, cnabStandard_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.fieldChanged = void 0;
    function fieldChanged(context) {
        if (context.fieldId === cnabReturnFile_1.CnabReturnFileFields.BankingInfo) {
            setSubsidiaryByBankingInfo(context);
        }
        if (context.fieldId === cnabReturnFile_1.CnabReturnFileFields.Standard || context.fieldId === cnabReturnFile_1.CnabReturnFileFields.BankingInfo) {
            setLayoutByBankingInfoAndStandard(context);
        }
    }
    exports.fieldChanged = fieldChanged;
    function setSubsidiaryByBankingInfo(context) {
        var bankInfoId = context.currentRecord.getValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.BankingInfo });
        var bankInfoData = (0, bankingInformationEntity_1.getBankingInformationById)(bankInfoId);
        context.currentRecord.setValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.Subsidiary, value: bankInfoData ? bankInfoData.subsidiary : "" });
    }
    function setLayoutByBankingInfoAndStandard(context) {
        var _a;
        var bankInfoId = Number(context.currentRecord.getValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.BankingInfo }));
        var cnabStandard = Number(context.currentRecord.getValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.Standard }));
        var fileLayout = (0, bankingInformationEntity_1.getBankReturnLayoutByBankingInformation)(bankInfoId);
        var cnabStandardScriptId = (0, cnabStandardEntity_1.getCnabStandardScriptIdById)(cnabStandard);
        var cnabStandardMapValues = (_a = {},
            _a[cnabStandard_1.CnabStandardValues.CNAB240] = "cnab240",
            _a[cnabStandard_1.CnabStandardValues.CNAB400] = "cnab400",
            _a[cnabStandard_1.CnabStandardValues.CNAB750] = "cnab750",
            _a);
        context.currentRecord.setValue({
            fieldId: cnabReturnFile_1.CnabReturnFileFields.Layout,
            value: fileLayout && cnabStandardScriptId ? fileLayout[cnabStandardMapValues[cnabStandardScriptId]] : ""
        });
    }
});
