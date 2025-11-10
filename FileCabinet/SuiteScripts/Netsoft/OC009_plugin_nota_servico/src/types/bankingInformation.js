/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SearchBankingInformationFormulas = exports.CNAB_750_FIELDS = exports.CNAB_240_MANDATORY_FIELDS = exports.CNAB_240_FIELDS = exports.CNAB_400_MANDATORY_FIELDS = exports.CNAB_400_FIELDS = exports.BANKING_INFORMATION_MANDATORY_FIELDS = exports.PixPreferencesSublistId = exports.BANK_SLIP_INSTRUCTIONS_CUSTPAGE_MAX_LINE_BREAKS = exports.BANK_SLIP_INSTRUCTIONS_CUSTPAGE_MAX_LENGTH = exports.BankingInformationCustPageFields = exports.BankingInformationFields = exports.FileLayoutFields = exports.BankingInformationTable = exports.BankingInformationRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.BankingInformationRecordType = "customrecord_brl_banking_info";
    exports.BankingInformationTable = "customrecord_brl_banking_info";
    var FileLayoutFields;
    (function (FileLayoutFields) {
        FileLayoutFields["Id"] = "id";
        FileLayoutFields["Name"] = "name";
    })(FileLayoutFields = exports.FileLayoutFields || (exports.FileLayoutFields = {}));
    var BankingInformationFields;
    (function (BankingInformationFields) {
        BankingInformationFields["Id"] = "id";
        BankingInformationFields["Name"] = "name";
        BankingInformationFields["IsInactive"] = "isinactive";
        BankingInformationFields["Subsidiary"] = "custrecord_brl_bnkginf_l_subsidiary";
        BankingInformationFields["Bank"] = "custrecord_brl_bnkginf_l_bank";
        BankingInformationFields["BankGLAccount"] = "custrecord_brl_bnkginf_l_bank_acct";
        BankingInformationFields["BankAccountType"] = "custrecord_brl_bnkginf_l_bank_acct_type";
        BankingInformationFields["BranchNumber"] = "custrecord_brl_bnkginf_t_branch_num";
        BankingInformationFields["BranchCheckDigit"] = "custrecord_brl_bnkginf_t_branch_check_dg";
        BankingInformationFields["AccountNumber"] = "custrecord_brl_bnkginf_t_acc_num";
        BankingInformationFields["AccountCheckDigit"] = "custrecord_brl_bnkginf_t_acc_check_dg";
        BankingInformationFields["EnableCnab400"] = "custrecord_brl_bnkginf_f_enable_cnab_400";
        BankingInformationFields["EnableCnab240"] = "custrecord_brl_bnkginf_f_enable_cnab_240";
        BankingInformationFields["EnableCnab750"] = "custrecord_brl_bnkginf_f_enable_cnab_750";
        // CNAB 400
        BankingInformationFields["AgreementNumberCnab400"] = "custrecord_brl_bnkginf_t_agrmt_num_c400";
        BankingInformationFields["BeneficiaryCode"] = "custrecord_brl_bnkginf_t_benef_code";
        BankingInformationFields["CurrentNossoNumero"] = "custrecord_brl_bnkginf_i_curr_nosso_num";
        BankingInformationFields["BankSecurityType"] = "custrecord_brl_bnkginf_l_bank_sec_type";
        BankingInformationFields["BillingPortfolio"] = "custrecord_brl_bnkginf_l_bill_portfolio";
        BankingInformationFields["BillingPortfolioVariation"] = "custrecord_brl_bnkginf_t_bill_port_var";
        BankingInformationFields["BankSlipInstructions"] = "custrecord_brl_bnkginf_lt_bank_slip_inst";
        BankingInformationFields["FirstBillingInstruction"] = "custrecord_brl_bnkginf_l_first_b_instr";
        BankingInformationFields["SecondBillingInstruction"] = "custrecord_brl_bnkginf_l_second_b_instr";
        BankingInformationFields["DaysUntilProtest"] = "custrecord_brl_bnkginf_i_days_until_prot";
        BankingInformationFields["PayersAcceptance"] = "custrecord_brl_bnkginf_f_acceptance";
        BankingInformationFields["DaysUntilFine"] = "custrecord_brl_bnkginf_i_days_until_fine";
        BankingInformationFields["DaysUntilCutOffDateForGrantingDiscount"] = "custrecord_brl_bnkginf_i_days_for_disc";
        BankingInformationFields["CurrentDeliveryFileNumber"] = "custrecord_brl_bnkginf_i_curr_d_file_num";
        BankingInformationFields["GracePeriodDaysCnab400"] = "custrecord_brl_bnkginf_i_grace_per_c400";
        // CNAB 240
        BankingInformationFields["AgreementNumberCnab240"] = "custrecord_brl_bnkginf_t_agrmt_num_c240";
        BankingInformationFields["CurrentDeliveryFileNumberCnab240"] = "custrecord_brl_bnkginf_i_cur_fl_num_c240";
        //CNAB 750
        BankingInformationFields["AgreementNumberCnab750"] = "custrecord_brl_bnkginf_t_agrmt_num_c750";
        BankingInformationFields["DaysUntilCutOffDateForGrantingDiscountCnab750"] = "custrecord_brl_bnkginf_i_days_disc_c750";
        BankingInformationFields["CurrentDeliveryFileNumberCnab750"] = "custrecord_brl_bnkginf_i_cur_fl_num_c750";
        BankingInformationFields["GracePeriodDaysCnab750"] = "custrecord_brl_bnkginf_i_grace_per_c750";
        BankingInformationFields["PreviousSubsidiaryAndAccountValues"] = "custrecord_brl_bnkginf_t_prev_subs_acct";
    })(BankingInformationFields = exports.BankingInformationFields || (exports.BankingInformationFields = {}));
    var BankingInformationCustPageFields;
    (function (BankingInformationCustPageFields) {
        BankingInformationCustPageFields["BankSlipInstructions"] = "custpage_brl_ta_bank_slip_inst";
        BankingInformationCustPageFields["BankGLAccount"] = "custpage_brl_l_gl_bank_account";
    })(BankingInformationCustPageFields = exports.BankingInformationCustPageFields || (exports.BankingInformationCustPageFields = {}));
    exports.BANK_SLIP_INSTRUCTIONS_CUSTPAGE_MAX_LENGTH = 320;
    exports.BANK_SLIP_INSTRUCTIONS_CUSTPAGE_MAX_LINE_BREAKS = 4;
    exports.PixPreferencesSublistId = "recmachcustrecord_brl_pixpref_l_bank_info";
    exports.BANKING_INFORMATION_MANDATORY_FIELDS = [
        BankingInformationFields.Name,
        BankingInformationFields.Subsidiary,
        BankingInformationFields.Bank,
        BankingInformationFields.BranchNumber,
        BankingInformationFields.BranchCheckDigit,
        BankingInformationFields.AccountNumber,
        BankingInformationFields.AccountCheckDigit
    ];
    exports.CNAB_400_FIELDS = [
        BankingInformationFields.AgreementNumberCnab400,
        BankingInformationFields.BeneficiaryCode,
        BankingInformationFields.CurrentNossoNumero,
        BankingInformationFields.BankSecurityType,
        BankingInformationFields.BillingPortfolio,
        BankingInformationFields.BillingPortfolioVariation,
        BankingInformationFields.BankSlipInstructions,
        BankingInformationCustPageFields.BankSlipInstructions,
        BankingInformationFields.FirstBillingInstruction,
        BankingInformationFields.SecondBillingInstruction,
        BankingInformationFields.DaysUntilProtest,
        BankingInformationFields.PayersAcceptance,
        BankingInformationFields.DaysUntilFine,
        BankingInformationFields.DaysUntilCutOffDateForGrantingDiscount,
        BankingInformationFields.CurrentDeliveryFileNumber
    ];
    exports.CNAB_400_MANDATORY_FIELDS = [
        BankingInformationFields.AgreementNumberCnab400,
        BankingInformationFields.BeneficiaryCode,
        BankingInformationFields.CurrentNossoNumero,
        BankingInformationFields.BankSecurityType,
        BankingInformationFields.BillingPortfolio,
        BankingInformationFields.DaysUntilFine,
        BankingInformationFields.CurrentDeliveryFileNumber
    ];
    exports.CNAB_240_FIELDS = [BankingInformationFields.AgreementNumberCnab240];
    exports.CNAB_240_MANDATORY_FIELDS = exports.CNAB_240_FIELDS;
    exports.CNAB_750_FIELDS = [
        BankingInformationFields.AgreementNumberCnab750,
        BankingInformationFields.GracePeriodDaysCnab750,
        BankingInformationFields.DaysUntilCutOffDateForGrantingDiscountCnab750,
        BankingInformationFields.CurrentDeliveryFileNumberCnab750
    ];
    // Stryker restore all
    var SearchBankingInformationFormulas;
    (function (SearchBankingInformationFormulas) {
        SearchBankingInformationFormulas["Bank"] = "formulanumericbank";
        SearchBankingInformationFormulas["Name"] = "formulatextname";
        SearchBankingInformationFormulas["Subsidiary"] = "formulanumericsubsidiary";
        SearchBankingInformationFormulas["BranchNumber"] = "formulatextbranchnumber";
        SearchBankingInformationFormulas["BranchCheckDigit"] = "formulatextbranchcheckdigit";
        SearchBankingInformationFormulas["AccountNumber"] = "formulatextaccountnumber";
        SearchBankingInformationFormulas["AccountCheckDigit"] = "formulatextaccountcheckdigit";
        SearchBankingInformationFormulas["BeneficiaryCode"] = "formulatextbeneficiarycode";
        SearchBankingInformationFormulas["CurrentNossoNumero"] = "formulatextcurrentnossonumero";
        SearchBankingInformationFormulas["AgreementNumberCnab400"] = "formulatextagreementnumbercnab400";
        SearchBankingInformationFormulas["AgreementNumberCnab240"] = "formulatextagreementnumbercnab240";
        SearchBankingInformationFormulas["BillingPortfolio"] = "formulanumericbillingportfolio";
        SearchBankingInformationFormulas["BillingPortfolioVariation"] = "formulatextbillingportfoliovariation";
        SearchBankingInformationFormulas["BankSlipInstructions"] = "formulatextbankslipinstructions";
        SearchBankingInformationFormulas["BankSecurityType"] = "formulanumericbanksecuritytype";
        SearchBankingInformationFormulas["PayersAcceptance"] = "formulatextpayersacceptance";
        SearchBankingInformationFormulas["BankingInformation"] = "formulanumericbankinginformation";
    })(SearchBankingInformationFormulas = exports.SearchBankingInformationFormulas || (exports.SearchBankingInformationFormulas = {}));
});
