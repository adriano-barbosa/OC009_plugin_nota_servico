/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FINANCE_CHARGE_EVENTS = void 0;
    var FINANCE_CHARGE_EVENTS;
    (function (FINANCE_CHARGE_EVENTS) {
        FINANCE_CHARGE_EVENTS["SEARCH_STARTED"] = "searchStarted";
        FINANCE_CHARGE_EVENTS["SEARCH_FINISHED"] = "searchFinished";
        FINANCE_CHARGE_EVENTS["CREATE_FINANCE_CHARGES"] = "createFinanceCharges";
        FINANCE_CHARGE_EVENTS["CLEAR_INSTALLMENTS_GRID"] = "clearInstallmentsGrid";
        FINANCE_CHARGE_EVENTS["PAGE_CHANGED"] = "pageChanged";
        FINANCE_CHARGE_EVENTS["UPDATE_TOTAL"] = "updateTotal";
        FINANCE_CHARGE_EVENTS["SORT_DATAGRID"] = "sortDataGrid";
    })(FINANCE_CHARGE_EVENTS = exports.FINANCE_CHARGE_EVENTS || (exports.FINANCE_CHARGE_EVENTS = {}));
});
