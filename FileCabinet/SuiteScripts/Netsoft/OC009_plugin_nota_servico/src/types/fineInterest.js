/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FineInterestItemSublistFields = exports.FineInterestFields = exports.FineInterestStatusEnum = exports.FineInterestCustomTransactionType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.FineInterestCustomTransactionType = "customsale_brl_fine_interest";
    var FineInterestStatusEnum;
    (function (FineInterestStatusEnum) {
        FineInterestStatusEnum["PendingApproval"] = "A";
        FineInterestStatusEnum["Open"] = "B";
        FineInterestStatusEnum["PaidInFull"] = "C";
        FineInterestStatusEnum["Voided"] = "D";
    })(FineInterestStatusEnum = exports.FineInterestStatusEnum || (exports.FineInterestStatusEnum = {}));
    var FineInterestFields;
    (function (FineInterestFields) {
        FineInterestFields["Subsidiary"] = "subsidiary";
        FineInterestFields["SubsidiaryFederalTaxRegistration"] = "custbody_brl_tran_t_subsd_fed_tx_reg";
        FineInterestFields["Entity"] = "entity";
        FineInterestFields["CustomerFederalTaxRegistration"] = "custbody_brl_tran_t_cust_fed_tx_reg";
        FineInterestFields["CreatedFrom"] = "custbody_brl_tran_l_created_from";
        FineInterestFields["DueDate"] = "duedate";
        FineInterestFields["Account"] = "account";
        FineInterestFields["Location"] = "location";
        FineInterestFields["PostingPeriod"] = "postingperiod";
        FineInterestFields["Installment"] = "custbody_brl_tran_t_installment";
        FineInterestFields["Date"] = "trandate";
        FineInterestFields["CreationRequest"] = "custbody_brl_tran_l_creation_req";
        FineInterestFields["TaxDetailsOverride"] = "taxdetailsoverride";
        FineInterestFields["Terms"] = "terms";
    })(FineInterestFields = exports.FineInterestFields || (exports.FineInterestFields = {}));
    var FineInterestItemSublistFields;
    (function (FineInterestItemSublistFields) {
        FineInterestItemSublistFields["Amount"] = "amount";
        FineInterestItemSublistFields["Item"] = "item";
        FineInterestItemSublistFields["Rate"] = "rate";
    })(FineInterestItemSublistFields = exports.FineInterestItemSublistFields || (exports.FineInterestItemSublistFields = {}));
});
