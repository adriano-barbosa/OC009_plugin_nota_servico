/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CorrectionLetterFields = exports.CorrectionLetterStatusEnum = exports.CorrectionLetterTable = exports.CorrectionLetterCustomTransactionType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CorrectionLetterCustomTransactionType = "customtransaction_brl_correction_letter";
    exports.CorrectionLetterTable = "transaction";
    // Stryker restore all
    var CorrectionLetterStatusEnum;
    (function (CorrectionLetterStatusEnum) {
        CorrectionLetterStatusEnum["NotStarted"] = "A";
        CorrectionLetterStatusEnum["SentForCertification"] = "B";
        CorrectionLetterStatusEnum["Certified"] = "C";
        CorrectionLetterStatusEnum["Rejected"] = "D";
    })(CorrectionLetterStatusEnum = exports.CorrectionLetterStatusEnum || (exports.CorrectionLetterStatusEnum = {}));
    var CorrectionLetterFields;
    (function (CorrectionLetterFields) {
        CorrectionLetterFields["Subsidiary"] = "subsidiary";
        CorrectionLetterFields["SubsidiaryFederalTaxRegistration"] = "custbody_brl_tran_t_subsd_fed_tx_reg";
        CorrectionLetterFields["Entity"] = "custbody_brl_tran_l_entity";
        CorrectionLetterFields["CustomerFederalTaxRegistration"] = "custbody_brl_tran_t_cust_fed_tx_reg";
        CorrectionLetterFields["VendorFederalTaxRegistration"] = "custbody_brl_tran_t_vendor_fed_tx_reg";
        CorrectionLetterFields["CorrectionText"] = "custbody_brl_tran_ta_correction_txt";
        CorrectionLetterFields["SequenceNumber"] = "custbody_brl_tran_i_seq_number";
        CorrectionLetterFields["CreatedFrom"] = "custbody_brl_tran_l_created_from";
    })(CorrectionLetterFields = exports.CorrectionLetterFields || (exports.CorrectionLetterFields = {}));
});
