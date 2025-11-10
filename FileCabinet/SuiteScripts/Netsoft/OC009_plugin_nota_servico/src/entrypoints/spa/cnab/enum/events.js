/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CNAB_EVENTS = void 0;
    var CNAB_EVENTS;
    (function (CNAB_EVENTS) {
        CNAB_EVENTS["SEARCH_STARTED"] = "searchStarted";
        CNAB_EVENTS["SEARCH_FINISHED"] = "searchFinished";
        CNAB_EVENTS["PAGE_CHANGED"] = "pageChanged";
        CNAB_EVENTS["UPDATE_FOOTER_CONTENT"] = "updateFooterContent";
        CNAB_EVENTS["CREATE_FINANCE_CHARGES"] = "createFinanceCharges";
        CNAB_EVENTS["CHANGE_PAGE_SIZE"] = "changePageSize";
        CNAB_EVENTS["CLEAR_INSTALLMENTS_GRID"] = "clearInstallmentsGrid";
        CNAB_EVENTS["CLEAR_PAGINATION_STATE"] = "clearPaginationState";
        CNAB_EVENTS["GENERATE_FILE"] = "generateFile";
        CNAB_EVENTS["SORT_DATAGRID"] = "sortDataGrid";
        CNAB_EVENTS["CHANGE_DATA_GRID_COLUMN_VISIBILITY"] = "changeColumnVisibility";
        CNAB_EVENTS["CHANGE_DATA_GRID_COLUMN_EDITABILITY"] = "changeColumnEditability";
        CNAB_EVENTS["CREATE_BANNER_MESSAGE"] = "createBannerMessage";
        CNAB_EVENTS["SET_GRID_EDITED_FLAG"] = "setGridEditedFlag";
        CNAB_EVENTS["SHOW_PAYMENT_INFORMATION"] = "showPaymentInformation";
        CNAB_EVENTS["SET_PAYING_SUBSIDIARY"] = "setPayingSubsidiary";
        CNAB_EVENTS["SET_PAYING_BANKING_INFORMATION"] = "setPayingBankingInformation";
        CNAB_EVENTS["CLEAR_PAYMENT_INFORMATION"] = "clearPaymentInformation";
        CNAB_EVENTS["ENABLE_PAYMENT_INFORMATION_FIELDS"] = "enablePaymentInformationFields";
    })(CNAB_EVENTS = exports.CNAB_EVENTS || (exports.CNAB_EVENTS = {}));
});
