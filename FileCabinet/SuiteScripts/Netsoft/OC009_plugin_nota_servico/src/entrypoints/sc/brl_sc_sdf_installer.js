/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ScheduledScript
 */
define(["require", "exports", "../../lib/taskLib", "N/log", "N/task", "../../entity/paymentMethodEntity", "../installation/data/paymentMethods", "../../entity/otherSublistFieldEntity", "../installation/data/otherSublistFields", "../../entity/itemEntity", "../installation/data/financeChargeItems", "../installation/data/cnabTypeOfPayments", "../../entity/cnabTypeOfPaymentEntity", "../installation/data/expenseCategories", "../../entity/expenseCategoryEntity", "../../types/transaction", "../../entity/customTransactionEntity", "../../entity/scriptEntity", "../installation/data/discountItems", "../../types/inboundDelivery", "../../dao/transactionDAO", "../../types/eDocumentCancellation", "../../types/goodsReturn", "../../types/importBill", "../../types/outboundDelivery"], function (require, exports, taskLib, log, task, paymentMethodEntity_1, paymentMethods_1, otherSublistFieldEntity_1, otherSublistFields_1, itemEntity_1, financeChargeItems_1, cnabTypeOfPayments_1, cnabTypeOfPaymentEntity_1, expenseCategories_1, expenseCategoryEntity_1, transaction_1, customTransactionEntity_1, scriptEntity_1, discountItems_1, inboundDelivery_1, transactionDAO_1, eDocumentCancellation_1, goodsReturn_1, importBill_1, outboundDelivery_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setupSLETaxDetailsCustomization = exports.applyCnab240CustomFields = exports.createGnreProductCodes = exports.createCnabReturnOccurenceCodeImport = exports.createCountryCodeMappingImport = exports.createEDocumentCategoryImport = exports.createGNRERevenueBreakdownImport = exports.createGNRERevenueCodeImport = exports.createParameterTypeAliasImport = exports.createTaxAliasMapImport = exports.createSourceFieldImport = exports.createSectionSourceImport = exports.createLayoutSectionImport = exports.createFileLayoutImport = exports.createLatamFileBuilderRecords = exports.createCnabCentralClearingHouseImport = exports.createCnabTypeOfServiceImport = exports.createCnabPurposeTedImport = exports.createCnabPurposeDocImport = exports.createBrazilStateImport = exports.createCestImport = exports.createIPIFramingCodeImport = exports.createCnaeImport = exports.updateTransactionNatureImport = exports.createTransactionNatureImport = exports.createTransactionNaturePurposeImport = exports.createBrazilianBanksImport = exports.execute = void 0;
    function execute(_context) {
        log.audit("Brazil Localization Default Data Import", "Running execute");
        var standardOtherSublistField = (0, otherSublistFields_1.getStandardOtherSublistField)();
        applyCnab240CustomFields();
        (0, otherSublistFieldEntity_1.createOtherSublistFields)(standardOtherSublistField);
        (0, exports.createBrazilianBanksImport)();
        createEDocumentCategoryImport();
        (0, exports.createTransactionNaturePurposeImport)();
        (0, exports.createTransactionNatureImport)();
        (0, exports.updateTransactionNatureImport)();
        (0, exports.createCnaeImport)();
        (0, exports.createIPIFramingCodeImport)();
        (0, exports.createCestImport)();
        (0, exports.createBrazilStateImport)();
        (0, exports.createCnabPurposeDocImport)();
        (0, exports.createCnabPurposeTedImport)();
        (0, exports.createCnabTypeOfServiceImport)();
        (0, exports.createCnabCentralClearingHouseImport)();
        (0, exports.createLatamFileBuilderRecords)();
        createTaxAliasMapImport();
        createParameterTypeAliasImport();
        createGNRERevenueCodeImport();
        createGNRERevenueBreakdownImport();
        (0, exports.createCountryCodeMappingImport)();
        (0, exports.createCnabReturnOccurenceCodeImport)();
        (0, exports.createGnreProductCodes)();
        try {
            (0, itemEntity_1.createDefaultFinanceChargeItems)(financeChargeItems_1.FinanceChargeItems);
        }
        catch (error) {
            log.error("Brazil Localization Default Data Import Error", "Error while creating the default records for Finance Charge Items. ".concat(error.message));
        }
        try {
            (0, paymentMethodEntity_1.createDefaultPaymentMethods)(paymentMethods_1.PaymentMethods);
        }
        catch (exception) {
            log.error("Brazil Localization Default Data Import Error", 'Error while creating the default records for Payment Method "' + exception.message);
        }
        try {
            (0, cnabTypeOfPaymentEntity_1.createCnabTypeOfPayments)(cnabTypeOfPayments_1.CnabTypeOfPayments);
        }
        catch (exception) {
            log.error("Brazil Localization Default Data Import Error", 'Error while creating the default records for Cnab Type Of Payments "' + exception.message);
        }
        try {
            (0, expenseCategoryEntity_1.createDefaultExpenseCategories)(expenseCategories_1.ExpenseCategories);
        }
        catch (error) {
            log.error("Brazil Localization Default Data Import Error", "Error while creating the default records for Expense Categories. ".concat(error.message));
        }
        try {
            (0, itemEntity_1.createDiscountItems)(discountItems_1.DiscountItems);
        }
        catch (error) {
            log.error("Brazil Localization Default Data Import Error", "Error while creating the default records for Discount Items. ".concat(error.message));
        }
        try {
            setupSLETaxDetailsCustomization();
        }
        catch (error) {
            log.error("Brazil Localization Error", "Error while setting up SLE Tax Details Customization. ".concat(error.message));
        }
        log.audit("Brazil Localization Default Data Import", "Finish execute");
    }
    exports.execute = execute;
    var createBrazilianBanksImport = function () {
        importFile("/../entrypoints/installation/data/Brazilian Banks.csv", "custimport_brl_bank", "Brazilian Banks");
    };
    exports.createBrazilianBanksImport = createBrazilianBanksImport;
    var createTransactionNaturePurposeImport = function () {
        importFile("/../entrypoints/installation/data/TransactionNaturePurpose.csv", "custimport_brl_tran_nature_purpose", "Transaction Nature Purpose");
    };
    exports.createTransactionNaturePurposeImport = createTransactionNaturePurposeImport;
    var createTransactionNatureImport = function () {
        importFile("/../entrypoints/installation/data/TransactionNature.csv", "custimport_brl_tran_nature", "Transaction Nature");
    };
    exports.createTransactionNatureImport = createTransactionNatureImport;
    var updateTransactionNatureImport = function () {
        importFile("/../entrypoints/installation/data/TransactionNatureUpdate.csv", "custimport_brl_tran_nature_update", "Transaction Nature Update");
    };
    exports.updateTransactionNatureImport = updateTransactionNatureImport;
    var createCnaeImport = function () {
        importFile("/../entrypoints/installation/data/Cnae.csv", "custimport_brl_cnae", "Cnae");
    };
    exports.createCnaeImport = createCnaeImport;
    var createIPIFramingCodeImport = function () {
        importFile("/../entrypoints/installation/data/IPILegalFramingCode.csv", "custimport_brl_ipi_legal_framing_code", "IPI Legal Framing Code");
    };
    exports.createIPIFramingCodeImport = createIPIFramingCodeImport;
    var createCestImport = function () {
        importFile("/../entrypoints/installation/data/Cest.csv", "custimport_brl_cest", "CEST");
    };
    exports.createCestImport = createCestImport;
    var createBrazilStateImport = function () {
        importFile("/../entrypoints/installation/data/BrazilState.csv", "custimport_brl_brazil_state", "Brazil State");
    };
    exports.createBrazilStateImport = createBrazilStateImport;
    var createCnabPurposeDocImport = function () {
        importFile("/../entrypoints/installation/data/CnabPurposeDoc.csv", "custimport_brl_cnab_purpose_doc", "CNAB Purpose DOC");
    };
    exports.createCnabPurposeDocImport = createCnabPurposeDocImport;
    var createCnabPurposeTedImport = function () {
        importFile("/../entrypoints/installation/data/CnabPurposeTed.csv", "custimport_brl_cnab_purpose_ted", "CNAB Purpose TED");
    };
    exports.createCnabPurposeTedImport = createCnabPurposeTedImport;
    var createCnabTypeOfServiceImport = function () {
        importFile("/../entrypoints/installation/data/CnabTypeOfService.csv", "custimport_brl_cnab_service_type", "CNAB Service Type");
    };
    exports.createCnabTypeOfServiceImport = createCnabTypeOfServiceImport;
    var createCnabCentralClearingHouseImport = function () {
        importFile("/../entrypoints/installation/data/CnabCentralClearingHouse.csv", "custimport_brl_cnab_cent_clear_house", "CNAB Central Clearing House");
    };
    exports.createCnabCentralClearingHouseImport = createCnabCentralClearingHouseImport;
    var createLatamFileBuilderRecords = function () {
        (0, exports.createFileLayoutImport)();
        (0, exports.createLayoutSectionImport)();
        (0, exports.createSectionSourceImport)();
        (0, exports.createSourceFieldImport)();
    };
    exports.createLatamFileBuilderRecords = createLatamFileBuilderRecords;
    var createFileLayoutImport = function () {
        importFile("/../entrypoints/installation/data/FileLayout.csv", "custimport_brl_file_layout", "File Layout");
    };
    exports.createFileLayoutImport = createFileLayoutImport;
    var createLayoutSectionImport = function () {
        importFile("/../entrypoints/installation/data/LayoutSection.csv", "custimport_brl_layout_section", "Layout Section");
    };
    exports.createLayoutSectionImport = createLayoutSectionImport;
    var createSectionSourceImport = function () {
        importFile("/../entrypoints/installation/data/SectionSource.csv", "custimport_brl_section_source", "Source Installation");
    };
    exports.createSectionSourceImport = createSectionSourceImport;
    var createSourceFieldImport = function () {
        importFile("/../entrypoints/installation/data/SourceField.csv", "custimport_brl_source_field", "Source Field");
    };
    exports.createSourceFieldImport = createSourceFieldImport;
    function importFile(filePath, mappingId, title) {
        log.audit("Task CSV Import ".concat(title, " started"), "");
        try {
            var cont = 0;
            var taskId = taskLib.createTaskCsvImport(filePath, mappingId);
            while (taskLib.checkTaskStatus(taskId) !== task.TaskStatus.COMPLETE) {
                if (cont % 1000 == 0)
                    log.debug("Task CSV Import ".concat(title, " still running"), "TaskID: ".concat(taskId));
                cont++;
            }
            log.audit("Task CSV Import ".concat(title, " completed"), "TaskID: ".concat(taskId));
        }
        catch (exception) {
            log.error("".concat(title, " Installation Scheduled Error"), 'Error while installing the default data "' + exception.message);
        }
    }
    function createTaxAliasMapImport() {
        importFile("/../entrypoints/installation/data/TaxAliasMap.csv", "custimport_brl_tax_alias_map", "Tax Alias Mapping");
    }
    exports.createTaxAliasMapImport = createTaxAliasMapImport;
    function createParameterTypeAliasImport() {
        importFile("/../entrypoints/installation/data/ParameterTypeAlias.csv", "custimport_brl_parameter_type_alias", "Parameter Type Alias");
    }
    exports.createParameterTypeAliasImport = createParameterTypeAliasImport;
    function createGNRERevenueCodeImport() {
        importFile("/../entrypoints/installation/data/GnreRevenueCode.csv", "custimport_brl_gnre_rev_code", "GNRE Revenue Code");
    }
    exports.createGNRERevenueCodeImport = createGNRERevenueCodeImport;
    function createGNRERevenueBreakdownImport() {
        importFile("/../entrypoints/installation/data/GnreRevenueBreakdown.csv", "custimport_brl_gnre_rev_breakdown", "GNRE Revenue Breakdown");
    }
    exports.createGNRERevenueBreakdownImport = createGNRERevenueBreakdownImport;
    function createEDocumentCategoryImport() {
        importFile("/../entrypoints/installation/data/EDocumentCategory.csv", "custimport_brl_ecs_edocument_category", "E-Document Category");
    }
    exports.createEDocumentCategoryImport = createEDocumentCategoryImport;
    var createCountryCodeMappingImport = function () {
        importFile("/../entrypoints/installation/data/CountryCodeMapping.csv", "custimport_brl_country_code_mapping", "Country Code Mapping");
    };
    exports.createCountryCodeMappingImport = createCountryCodeMappingImport;
    var createCnabReturnOccurenceCodeImport = function () {
        importFile("/../entrypoints/installation/data/CnabReturnOccurrenceCode.csv", "custimport_brl_cnab_return_occur_code", "CNAB Return Occurrence Code");
    };
    exports.createCnabReturnOccurenceCodeImport = createCnabReturnOccurenceCodeImport;
    var createGnreProductCodes = function () {
        importFile("/../entrypoints/installation/data/GnreProductCodes.csv", "custimport_brl_gnre_product_codes", "GNRE Product Code");
    };
    exports.createGnreProductCodes = createGnreProductCodes;
    function applyCnab240CustomFields() {
        try {
            (0, transactionDAO_1.applyVendorPrepaymentCustomFields)(transaction_1.VendorPrepaymentCnab240Fields);
            log.audit("Brazil Localization CNAB 240 Custom Fields", "Finish execute");
        }
        catch (error) {
            log.error("Brazil Localization CNAB 240 Custom Fields", "Error while applying CNAB 240 custom fields. ".concat(error.message));
        }
    }
    exports.applyCnab240CustomFields = applyCnab240CustomFields;
    function setupSLETaxDetailsCustomization() {
        var overriddenTaxBasisTaxRateCustBody = "custbody_fte_tran_lt_custom_data";
        var sleCsTransactionScriptId = "customscript_fte_cs_transaction";
        var sleUeTransactionScriptId = "customscript_fte_ue_transaction";
        var goodsReturnCsDeploymentId = "_brl_cs_fte_goods_return";
        var goodsReturnUeDeploymentId = "_brl_ue_fte_goods_return";
        var eDocCancelCsDeploymentId = "_brl_cs_fte_edoc_cancel";
        var eDocCancelUeDeploymentId = "_brl_ue_fte_edoc_cancel";
        var importBillCsDeploymentId = "_brl_cs_fte_import_bill";
        var importBillUeDeploymentId = "_brl_ue_fte_import_bill";
        var outboundDeliveryCsDeploymentId = "_brl_cs_fte_out_delivery";
        var outboundDeliveryUeDeploymentId = "_brl_ue_fte_out_delivery";
        var inboundDeliveryCsDeploymentId = "_brl_cs_fte_inb_delivery";
        var inboundDeliveryUeDeploymentId = "_brl_ue_fte_inb_delivery";
        var inboundDeliveryCreditCsDeploymentId = "_brl_cs_fte_inb_dly_cred";
        var inboundDeliveryCreditUeDeploymentId = "_brl_ue_fte_inb_dly_cred";
        (0, customTransactionEntity_1.changeCustomTransactionBodyFields)((0, customTransactionEntity_1.getCustomTransactionInternalId)(goodsReturn_1.GoodsReturnCustomTransactionType), [overriddenTaxBasisTaxRateCustBody], true);
        (0, customTransactionEntity_1.changeCustomTransactionBodyFields)((0, customTransactionEntity_1.getCustomTransactionInternalId)(eDocumentCancellation_1.EDocumentCancellationCustomTransactionType), [overriddenTaxBasisTaxRateCustBody], true);
        (0, customTransactionEntity_1.changeCustomTransactionBodyFields)((0, customTransactionEntity_1.getCustomTransactionInternalId)(importBill_1.ImportBillTransactionType), [overriddenTaxBasisTaxRateCustBody], true);
        (0, customTransactionEntity_1.changeCustomTransactionBodyFields)((0, customTransactionEntity_1.getCustomTransactionInternalId)(outboundDelivery_1.OutboundDeliveryCustomTransactionType), [overriddenTaxBasisTaxRateCustBody], true);
        (0, customTransactionEntity_1.changeCustomTransactionBodyFields)((0, customTransactionEntity_1.getCustomTransactionInternalId)(inboundDelivery_1.InboundDeliveryCustomTransactionType), [overriddenTaxBasisTaxRateCustBody], true);
        (0, customTransactionEntity_1.changeCustomTransactionBodyFields)((0, customTransactionEntity_1.getCustomTransactionInternalId)(inboundDelivery_1.InboundDeliveryCreditCustomTransactionType), [overriddenTaxBasisTaxRateCustBody], true);
        (0, scriptEntity_1.addScriptDeployment)(sleCsTransactionScriptId, goodsReturn_1.GoodsReturnCustomTransactionType, goodsReturnCsDeploymentId);
        (0, scriptEntity_1.addScriptDeployment)(sleUeTransactionScriptId, goodsReturn_1.GoodsReturnCustomTransactionType, goodsReturnUeDeploymentId);
        (0, scriptEntity_1.addScriptDeployment)(sleCsTransactionScriptId, eDocumentCancellation_1.EDocumentCancellationCustomTransactionType, eDocCancelCsDeploymentId);
        (0, scriptEntity_1.addScriptDeployment)(sleUeTransactionScriptId, eDocumentCancellation_1.EDocumentCancellationCustomTransactionType, eDocCancelUeDeploymentId);
        (0, scriptEntity_1.addScriptDeployment)(sleCsTransactionScriptId, importBill_1.ImportBillTransactionType, importBillCsDeploymentId);
        (0, scriptEntity_1.addScriptDeployment)(sleUeTransactionScriptId, importBill_1.ImportBillTransactionType, importBillUeDeploymentId);
        (0, scriptEntity_1.addScriptDeployment)(sleCsTransactionScriptId, outboundDelivery_1.OutboundDeliveryCustomTransactionType, outboundDeliveryCsDeploymentId);
        (0, scriptEntity_1.addScriptDeployment)(sleUeTransactionScriptId, outboundDelivery_1.OutboundDeliveryCustomTransactionType, outboundDeliveryUeDeploymentId);
        (0, scriptEntity_1.addScriptDeployment)(sleCsTransactionScriptId, inboundDelivery_1.InboundDeliveryCustomTransactionType, inboundDeliveryCsDeploymentId);
        (0, scriptEntity_1.addScriptDeployment)(sleUeTransactionScriptId, inboundDelivery_1.InboundDeliveryCustomTransactionType, inboundDeliveryUeDeploymentId);
        (0, scriptEntity_1.addScriptDeployment)(sleCsTransactionScriptId, inboundDelivery_1.InboundDeliveryCreditCustomTransactionType, inboundDeliveryCreditCsDeploymentId);
        (0, scriptEntity_1.addScriptDeployment)(sleUeTransactionScriptId, inboundDelivery_1.InboundDeliveryCreditCustomTransactionType, inboundDeliveryCreditUeDeploymentId);
    }
    exports.setupSLETaxDetailsCustomization = setupSLETaxDetailsCustomization;
});
