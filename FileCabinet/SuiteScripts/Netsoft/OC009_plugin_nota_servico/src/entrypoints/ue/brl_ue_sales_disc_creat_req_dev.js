/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/ui/message", "N/ui/serverWidget", "N/redirect", "N/url", "N/runtime", "../../const/constants", "../../runtime/runtime", "../../translator/translator", "../../const/translationKeys", "N/ui/serverWidget", "../../entity/salesDiscountRequestStatusEntity", "../../entity/salesDiscountCreationRequestEntity", "../../entity/installmentEntity", "../../lib/formatLib", "../../entity/salesDiscountStatusEntity", "../../entity/salesDiscountCreationLogEntity", "../../types/salesDiscountCreationRequest", "../../types/salesDiscountRequestStatus", "../../types/salesDiscountStatus", "../spa/constants"], function (require, exports, message, serverWidget, redirect, url, runtime_1, constants_1, runtime_2, translator_1, translationKeys_1, serverWidget_1, salesDiscountRequestStatusEntity_1, salesDiscountCreationRequestEntity_1, installmentEntity_1, formatLib_1, salesDiscountStatusEntity_1, salesDiscountCreationLogEntity_1, salesDiscountCreationRequest_1, salesDiscountRequestStatus_1, salesDiscountStatus_1, constants_2) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSalesDiscountLinkData = exports.hideSalesDiscountCreationLogSublist = exports.showStatusRelatedBanners = exports.populateInstallmentsList = exports.addInstallmentsTab = exports.beforeLoad = void 0;
    var BRL_TAB_INSTALLMENTS_ID = "custpage_brl_tab_installments_id";
    var BRL_SUBLIST_SALES_DISCOUNT_CREATION_LOG = "recmachcustrecord_brl_sdcl_l_sales_disc_crt_req";
    var NOTES_TAB_ID = "notes";
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
                redirectToCreationSpa();
            }
            if (context.type === context.UserEventType.VIEW) {
                (0, exports.addInstallmentsTab)(context);
                (0, exports.showStatusRelatedBanners)(context);
                (0, exports.hideSalesDiscountCreationLogSublist)(context);
            }
        }
    }
    exports.beforeLoad = beforeLoad;
    var addInstallmentsTab = function (context) {
        var installmentsTab = context.form.addTab({
            id: BRL_TAB_INSTALLMENTS_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TAB_INSTALLMENTS_LABEL)
        });
        var notesTab = context.form.getTab({ id: NOTES_TAB_ID });
        if (notesTab) {
            context.form.insertTab({
                tab: installmentsTab,
                nexttab: NOTES_TAB_ID
            });
        }
        var installmentsSublist = context.form.addSublist({
            id: constants_1.Constants.BRL_SALES_DISCOUNT_INSTALLMENTS_SUBLIST_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_INSTALLMENTS_SUBLIST_LABEL),
            type: serverWidget_1.SublistType.LIST,
            tab: BRL_TAB_INSTALLMENTS_ID
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_INVOICE_NUMBER,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SLDISC_INSTALLMENTS_SUBLIST_INVOICE_NUMBER_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        var urlInvoice = installmentsSublist.addField({
            id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_INVOICE_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SLDISC_INSTALLMENTS_SUBLIST_INVOICE_LABEL),
            type: serverWidget_1.FieldType.URL
        });
        urlInvoice.linkText = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_VIEW_TRANSACTION_HYPERLINK_LABEL);
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_CUSTOMER_NAME,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SLDISC_INSTALLMENTS_SUBLIST_CUSTOMER_NAME_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        var urlCustomer = installmentsSublist.addField({
            id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_CUSTOMER_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SLDISC_INSTALLMENTS_SUBLIST_CUSTOMER_LABEL),
            type: serverWidget_1.FieldType.URL
        });
        urlCustomer.linkText = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_VIEW_TRANSACTION_HYPERLINK_LABEL);
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_INSTALLMENT_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SLDISC_INSTALLMENTS_SUBLIST_INSTALLMENT_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_DISCOUNT_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SLDISC_INSTALLMENTS_SUBLIST_DISCOUNT_AMOUNT_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_AMOUNT_AFTER_DISCOUNT_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SLDISC_INSTALLMENTS_SUBLIST_AMOUNT_AFTER_DISCOUNT_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_STATUS_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SLDISC_INSTALLMENTS_SUBLIST_STATUS_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_STATUS_DETAILS,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SLDISC_INSTALLMENTS_SUBLIST_STATUS_DETAILS_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        var urlSalesDiscount = installmentsSublist.addField({
            id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_SALE_DISCOUNT_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SLDISC_INSTALLMENTS_SUBLIST_SALE_DISCOUNT_LABEL),
            type: serverWidget_1.FieldType.URL
        });
        var statusId = context.newRecord.getValue({ fieldId: salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Status });
        if ((0, salesDiscountRequestStatusEntity_1.isSalesDiscountStatusProcessed)(statusId)) {
            urlSalesDiscount.linkText = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_VIEW_TRANSACTION_HYPERLINK_LABEL);
        }
        (0, exports.populateInstallmentsList)(installmentsSublist, context);
    };
    exports.addInstallmentsTab = addInstallmentsTab;
    var populateInstallmentsList = function (installmentsSublist, context) {
        var installmentsAndTransactionIds = context.newRecord.getValue(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.InstallmentAndTransactionIds);
        var discountDataParam = context.newRecord.getValue(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.DiscountData);
        var formattedInstallmentsAndTransactions = (0, salesDiscountCreationRequestEntity_1.formatInstallmentsAndTransaction)(installmentsAndTransactionIds);
        var installmentsObject = (0, salesDiscountCreationRequestEntity_1.installmentsArrayToObject)(formattedInstallmentsAndTransactions);
        var installmentsInformation = (0, installmentEntity_1.getSalesDiscountInstallmentsInformation)(installmentsObject, context.newRecord.getValue(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.StartDate), context.newRecord.getValue(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.EndDate));
        var discountData = parseDiscountDataJSON(discountDataParam);
        var salesDiscountCreationLogs = (0, salesDiscountCreationLogEntity_1.getSalesDiscountCreationLogsMap)(context.newRecord.id);
        var statusId = context.newRecord.getValue({ fieldId: salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Status });
        var isStatusProcessed = (0, salesDiscountRequestStatusEntity_1.isSalesDiscountStatusProcessed)(statusId);
        var salesDiscountStatusExernalIdMap = (0, salesDiscountStatusEntity_1.getSalesDiscountStatusExternalIdMapping)();
        installmentsInformation.forEach(function (installmentItem, index) {
            var _a, _b, _c, _d, _e, _f, _g, _h;
            var discountDataItem = discountData["".concat(installmentItem.invoiceId, "-").concat(installmentItem.installmentNumber)];
            var salesDiscountCreationLog = salesDiscountCreationLogs["".concat(installmentItem.invoiceId, "-").concat(installmentItem.installmentNumber)];
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_INVOICE_NUMBER,
                value: String((_a = installmentItem.invoiceLink) === null || _a === void 0 ? void 0 : _a.label),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_INVOICE_ID,
                value: String((_b = installmentItem.invoiceLink) === null || _b === void 0 ? void 0 : _b.url),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_CUSTOMER_NAME,
                value: String((_c = installmentItem.entityLink) === null || _c === void 0 ? void 0 : _c.label),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_CUSTOMER_ID,
                value: String((_d = installmentItem.entityLink) === null || _d === void 0 ? void 0 : _d.url),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_INSTALLMENT_ID,
                value: String(installmentItem.installmentNumber),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_DISCOUNT_ID,
                value: String((0, formatLib_1.formatCurrencyValue)((_e = discountDataItem === null || discountDataItem === void 0 ? void 0 : discountDataItem.discount) !== null && _e !== void 0 ? _e : 0)),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_AMOUNT_AFTER_DISCOUNT_ID,
                value: String((0, formatLib_1.formatCurrencyValue)((_f = discountDataItem === null || discountDataItem === void 0 ? void 0 : discountDataItem.amountAfterDiscount) !== null && _f !== void 0 ? _f : 0)),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_STATUS_ID,
                value: (_g = (0, salesDiscountStatusEntity_1.getSalesDiscountStatusByScriptId)((salesDiscountStatusExernalIdMap[salesDiscountCreationLog === null || salesDiscountCreationLog === void 0 ? void 0 : salesDiscountCreationLog.status] || salesDiscountStatus_1.SalesDiscountStatusOptions.Pending))) === null || _g === void 0 ? void 0 : _g.name,
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_STATUS_DETAILS,
                value: (0, salesDiscountStatusEntity_1.getSalesDiscountStatusDetails)((salesDiscountStatusExernalIdMap[salesDiscountCreationLog === null || salesDiscountCreationLog === void 0 ? void 0 : salesDiscountCreationLog.status] || salesDiscountStatus_1.SalesDiscountStatusOptions.Pending), salesDiscountCreationLog === null || salesDiscountCreationLog === void 0 ? void 0 : salesDiscountCreationLog.errorDescription),
                line: index
            });
            if (isStatusProcessed && (salesDiscountCreationLog === null || salesDiscountCreationLog === void 0 ? void 0 : salesDiscountCreationLog.salesDiscountId) > 0) {
                installmentsSublist.setSublistValue({
                    id: constants_1.Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_SALE_DISCOUNT_ID,
                    value: (_h = (0, exports.getSalesDiscountLinkData)(salesDiscountCreationLog.salesDiscountId)) === null || _h === void 0 ? void 0 : _h.url,
                    line: index
                });
            }
        });
    };
    exports.populateInstallmentsList = populateInstallmentsList;
    var showStatusRelatedBanners = function (context) {
        var statusId = context.newRecord.getValue({ fieldId: salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Status });
        var salesDiscountRequestStatusExternalIdMapping = (0, salesDiscountRequestStatusEntity_1.getSalesDiscountRequestStatusExternalIdMapping)();
        if (salesDiscountRequestStatusExternalIdMapping[statusId] === salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Pending ||
            salesDiscountRequestStatusExternalIdMapping[statusId] === salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Processing) {
            var bannerInfo = getBannerInfo(salesDiscountRequestStatusExternalIdMapping, statusId);
            context.form.addPageInitMessage({
                type: message.Type.INFORMATION,
                title: bannerInfo.title,
                message: bannerInfo.message
            });
        }
    };
    exports.showStatusRelatedBanners = showStatusRelatedBanners;
    function parseDiscountDataJSON(discountDataParam) {
        try {
            return JSON.parse(discountDataParam);
        }
        catch (error) {
            return {};
        }
    }
    function getBannerInfo(salesDiscountRequestStatusExternalIdMapping, statusId) {
        var _a, _b;
        var translationKeyMap = {
            title: (_a = {},
                _a[salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Pending] = translationKeys_1.TranslationKeys.SALE_DISCOUNT_PENDING_DISCOUNT_BANNER_TITLE,
                _a[salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Processing] = translationKeys_1.TranslationKeys.SALE_DISCOUNT_APPLYING_DISCOUNT_BANNER_TITLE,
                _a),
            message: (_b = {},
                _b[salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Pending] = translationKeys_1.TranslationKeys.SALE_DISCOUNT_PENDING_DISCOUNT_BANNER_MSG,
                _b[salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Processing] = translationKeys_1.TranslationKeys.SALE_DISCOUNT_APPLYING_DISCOUNT_BANNER_MSG,
                _b)
        };
        return {
            title: (0, translator_1.translate)(translationKeyMap.title[salesDiscountRequestStatusExternalIdMapping[statusId]]),
            message: (0, translator_1.translate)(translationKeyMap.message[salesDiscountRequestStatusExternalIdMapping[statusId]])
        };
    }
    var hideSalesDiscountCreationLogSublist = function (context) {
        var sublist = context.form.getSublist({ id: BRL_SUBLIST_SALES_DISCOUNT_CREATION_LOG });
        if (sublist) {
            sublist.displayType = serverWidget.SublistDisplayType.HIDDEN;
        }
    };
    exports.hideSalesDiscountCreationLogSublist = hideSalesDiscountCreationLogSublist;
    function redirectToCreationSpa() {
        redirect.redirect({ url: constants_1.Constants.SALES_DISCOUNT_SPA_URL });
    }
    var getSalesDiscountLinkData = function (id) {
        if (!id)
            return null;
        return {
            url: url.resolveRecord({
                recordType: constants_2.SalesDiscountCustomTransactionType,
                recordId: Number(id)
            }),
            target: "_blank",
            label: id.toString()
        };
    };
    exports.getSalesDiscountLinkData = getSalesDiscountLinkData;
});
