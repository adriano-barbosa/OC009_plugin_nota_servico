/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DeliveryJournalLineSublistFields = exports.DeliveryJournalSublists = exports.DeliveryJournalFields = exports.DeliveryJournalTransactionType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.DeliveryJournalTransactionType = "customtransaction_brl_delivery_journal";
    var DeliveryJournalFields;
    (function (DeliveryJournalFields) {
        DeliveryJournalFields["Id"] = "id";
        DeliveryJournalFields["CreatedFrom"] = "custbody_brl_tran_l_created_from";
    })(DeliveryJournalFields = exports.DeliveryJournalFields || (exports.DeliveryJournalFields = {}));
    var DeliveryJournalSublists;
    (function (DeliveryJournalSublists) {
        DeliveryJournalSublists["Line"] = "line";
    })(DeliveryJournalSublists = exports.DeliveryJournalSublists || (exports.DeliveryJournalSublists = {}));
    var DeliveryJournalLineSublistFields;
    (function (DeliveryJournalLineSublistFields) {
        DeliveryJournalLineSublistFields["Account"] = "account";
        DeliveryJournalLineSublistFields["Debit"] = "debit";
        DeliveryJournalLineSublistFields["Credit"] = "credit";
        DeliveryJournalLineSublistFields["Memo"] = "memo";
    })(DeliveryJournalLineSublistFields = exports.DeliveryJournalLineSublistFields || (exports.DeliveryJournalLineSublistFields = {}));
});
