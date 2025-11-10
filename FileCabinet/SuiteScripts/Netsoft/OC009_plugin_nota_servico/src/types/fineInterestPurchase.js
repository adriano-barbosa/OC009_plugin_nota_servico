/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FineInterestPurchaseFields = exports.FineInterestPurchaseCustomTransactionType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.FineInterestPurchaseCustomTransactionType = "custompurchase_brl_fine_interest";
    var FineInterestPurchaseFields;
    (function (FineInterestPurchaseFields) {
        FineInterestPurchaseFields["Subsidiary"] = "subsidiary";
        FineInterestPurchaseFields["SubsidiaryFederalTaxRegistration"] = "custbody_brl_tran_t_subsd_fed_tx_reg";
        FineInterestPurchaseFields["Vendor"] = "vendor";
        FineInterestPurchaseFields["VendorFederalTaxRegistration"] = "custbody_brl_tran_t_vendor_fed_tx_reg";
        FineInterestPurchaseFields["CreatedFrom"] = "custbody_brl_tran_l_created_from";
        FineInterestPurchaseFields["DueDate"] = "duedate";
        FineInterestPurchaseFields["Account"] = "account";
        FineInterestPurchaseFields["PostingPeriod"] = "postingperiod";
        FineInterestPurchaseFields["Installment"] = "custbody_brl_tran_t_installment";
        FineInterestPurchaseFields["Date"] = "trandate";
        FineInterestPurchaseFields["CreationRequest"] = "custbody_brl_tran_l_creation_req";
    })(FineInterestPurchaseFields = exports.FineInterestPurchaseFields || (exports.FineInterestPurchaseFields = {}));
});
