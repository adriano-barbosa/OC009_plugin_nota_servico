/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../../entity/subsidiaryEntity", "../../entity/customerEntity", "../../entity/vendorEntity", "../../entity/transactionNatureEntity", "../../types/transaction", "../../enum/ecsEnum", "../../types/transactionNature"], function (require, exports, subsidiaryEntity_1, customerEntity_1, vendorEntity_1, transactionNatureEntity_1, transaction_1, ecsEnum_1, transactionNature_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getBillMandatoryCustomFields = exports.getBillCustomFieldsMap = exports.getPersonSpecificData = exports.getSubsidiarySpecificData = void 0;
    /**
     * Returns subsidiaries specific data
     * @param {SubsidiarySpecificDataContext} context Context with parameters to query subsidiary specific data
     * @returns {SubsidiarySpecificData[]}
     */
    var getSubsidiarySpecificData = function (context) {
        if (!context)
            return [];
        return (0, subsidiaryEntity_1.getSubsidiariesDataEcsMonitor)(context.subsidiaries);
    };
    exports.getSubsidiarySpecificData = getSubsidiarySpecificData;
    /**
     * Returns person specific data
     * @param {ECSEntryPoints.CertificationMonitoringPlugin.PersonSpecificDataContext} context Context with parameters to query person specific data
     * @param context.ids A list with person ID's to return the specific data
     * @param context.federalTaxRegistrations A list with person Federal Tax Registrations to return the specific data
     * @param context.personType Type of Person
     * @returns {ECSEntryPoints.CertificationMonitoringPlugin.SubsidiarySpecificData[]}
     */
    var getPersonSpecificData = function (context) {
        if (!context)
            return [];
        if (context.personType === ecsEnum_1.PersonTypeEnum.Customer) {
            return (0, customerEntity_1.getCustomersDataEcsMonitor)(context.ids, context.federalTaxRegistrations);
        }
        if (context.personType === ecsEnum_1.PersonTypeEnum.Vendor) {
            return (0, vendorEntity_1.getVendorsDataEcsMonitor)(context.ids, context.federalTaxRegistrations);
        }
        return [];
    };
    exports.getPersonSpecificData = getPersonSpecificData;
    /**
     * Returns bill's mandatory properties that have a standard value, and are not returned in getBillMandatoryCustomFields
     * @returns {ECSEntryPoints.CertificationMonitoringPlugin.BillCustomFieldsMap[]}
     */
    var getBillCustomFieldsMap = function () {
        var _a;
        var salesTranNatureId = (_a = (0, transactionNatureEntity_1.getTransactionNatureByExternalId)(transactionNature_1.TransactionNatureExternalId.NotaFiscalVenda)) === null || _a === void 0 ? void 0 : _a.id;
        return [
            {
                fieldId: transaction_1.TransactionFields.TransactionNature,
                fieldPath: "",
                fieldValue: (salesTranNatureId === null || salesTranNatureId === void 0 ? void 0 : salesTranNatureId.toString()) || ""
            }
        ];
    };
    exports.getBillCustomFieldsMap = getBillCustomFieldsMap;
    /**
     * Returns field IDs related to specific fields, for Purchase Automation workflow
     * @returns {ECSEntryPoints.CertificationMonitoringPlugin.BillMandatoryCustomFields}
     */
    var getBillMandatoryCustomFields = function () {
        return {
            categoryFieldId: transaction_1.TransactionFields.EDocumentCategory,
            accessKeyFieldId: transaction_1.TransactionFields.AccessKey,
            eDocModelFieldId: transaction_1.TransactionFields.EDocumentModel,
            eDocNumberFieldId: transaction_1.TransactionFields.CertifiedDocumentNumber,
            eDocSeriesFieldId: transaction_1.TransactionFields.CertifiedDocumentSeries,
            certificationDateFieldId: transaction_1.TransactionFields.CertificationDate
        };
    };
    exports.getBillMandatoryCustomFields = getBillMandatoryCustomFields;
});
