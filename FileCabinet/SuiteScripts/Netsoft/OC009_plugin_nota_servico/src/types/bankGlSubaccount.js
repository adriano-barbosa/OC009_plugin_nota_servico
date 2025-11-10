/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabDeliveryFileFields = exports.CnabDeliveryFileRecordType = exports.BankGlSubaccountFields = exports.BankGlSubaccountTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.BankGlSubaccountTable = "customrecord_brl_bank_gl_subacct";
    var BankGlSubaccountFields;
    (function (BankGlSubaccountFields) {
        BankGlSubaccountFields["Id"] = "id";
        BankGlSubaccountFields["Subsidiary"] = "custrecord_brl_bnk_gl_l_subsidiary";
        BankGlSubaccountFields["BankingInfo"] = "custrecord_brl_bnk_gl_l_bankinginfo";
        BankGlSubaccountFields["Subaccount"] = "custrecord_brl_bnk_gl_l_subaccount";
    })(BankGlSubaccountFields = exports.BankGlSubaccountFields || (exports.BankGlSubaccountFields = {}));
    //TODO: Remove duplicated definitions. This duplication is necessary because of incorrect N/file importing
    exports.CnabDeliveryFileRecordType = "customrecord_brl_cnab_delivery_file";
    var CnabDeliveryFileFields;
    (function (CnabDeliveryFileFields) {
        CnabDeliveryFileFields["BankingInformation"] = "custrecord_brl_cnab_dlvfl_l_banking_info";
        CnabDeliveryFileFields["Id"] = "id";
    })(CnabDeliveryFileFields = exports.CnabDeliveryFileFields || (exports.CnabDeliveryFileFields = {}));
});
// Stryker restore all
