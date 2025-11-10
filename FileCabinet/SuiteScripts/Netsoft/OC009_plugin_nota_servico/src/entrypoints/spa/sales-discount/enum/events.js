/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SALES_DISCOUNT_EVENTS = void 0;
    var SALES_DISCOUNT_EVENTS;
    (function (SALES_DISCOUNT_EVENTS) {
        SALES_DISCOUNT_EVENTS["SEARCH_STARTED"] = "searchStarted";
        SALES_DISCOUNT_EVENTS["SEARCH_FINISHED"] = "searchFinished";
        SALES_DISCOUNT_EVENTS["CLEAR_INSTALLMENTS_GRID"] = "clearInstallmentsGrid";
        SALES_DISCOUNT_EVENTS["PAGE_CHANGED"] = "pageChanged";
        SALES_DISCOUNT_EVENTS["CLEAR_PAGINATION_STATE"] = "clearPaginationState";
        SALES_DISCOUNT_EVENTS["UPDATE_TOTAL"] = "updateTotal";
        SALES_DISCOUNT_EVENTS["SORT_DATAGRID"] = "sortDataGrid";
        SALES_DISCOUNT_EVENTS["APPLY_DISCOUNTS"] = "applyDiscounts";
        SALES_DISCOUNT_EVENTS["SET_GRID_EDITED_FLAG"] = "setGridEditedFlag";
    })(SALES_DISCOUNT_EVENTS = exports.SALES_DISCOUNT_EVENTS || (exports.SALES_DISCOUNT_EVENTS = {}));
});
