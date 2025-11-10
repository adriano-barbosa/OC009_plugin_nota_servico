/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BankFields = exports.BankRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.BankRecordType = "customrecord_brl_bank";
    // Stryker restore all
    var BankFields;
    (function (BankFields) {
        BankFields["Id"] = "id";
        BankFields["ExternalId"] = "externalid";
        BankFields["Name"] = "name";
        BankFields["CompeCode"] = "custrecord_brl_bank_t_code";
        BankFields["IspbCode"] = "custrecord_brl_bank_t_ispb";
        BankFields["DisableBankSlipGeneration"] = "custrecord_brl_bank_f_disable_bnkslp_gen";
        BankFields["BankSlipsFolderId"] = "custrecord_brl_bank_i_bnkslp_folder_id";
        BankFields["BankSlipsFolderName"] = "custrecord_brl_bank_t_bnkslp_folder_name";
        BankFields["BankSlipPlugin"] = "custrecord_brl_bank_t_bank_slip_pl_impl";
        BankFields["Logo"] = "custrecord_brl_bank_im_logo";
        BankFields["LogoId"] = "custrecord_brl_bank_i_logo_id";
        BankFields["BankSlipTemplateId"] = "custrecord_brl_bank_i_bank_slip_tmpl_id";
        BankFields["BankSlipTemplate"] = "custrecord_brl_bank_dc_bnkslp_template";
        BankFields["DeliveryFileFolderId"] = "custrecord_brl_bank_i_dlvfile_folder_id";
        BankFields["DeliveryFileFolderName"] = "custrecord_brl_bank_t_dlvfile_folder_nam";
        BankFields["DeliveryFileLayoutCnab400"] = "custrecord_brl_bank_l_cnab_400_dlvr_lyt";
        BankFields["ReturnFileLayoutCnab400"] = "custrecord_brl_bank_l_cnab_400_ret_lyt";
        BankFields["DeliveryFileLayoutCnab240"] = "custrecord_brl_bank_l_cnab_240_dlvr_lyt";
        BankFields["ReturnFileLayoutCnab240"] = "custrecord_brl_bank_l_cnab_240_ret_lyt";
        BankFields["DeliveryFileLayoutCnab750"] = "custrecord_brl_bank_l_cnab_750_dlvr_lyt";
        BankFields["ReturnFileLayoutCnab750"] = "custrecord_brl_bank_l_cnab_750_ret_lyt";
    })(BankFields = exports.BankFields || (exports.BankFields = {}));
});
