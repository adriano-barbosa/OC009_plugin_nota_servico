/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/ui/serverWidget", "N/runtime", "../../runtime/runtime", "../../translator/translator", "../../const/translationKeys", "../../entity/cfopEntity", "../../lib/formUtilsLib", "../../entity/eDocumentCategoryEntity", "../../lib/eDocumentFormLib", "../../lib/fieldUtilsLib", "../../types/transactionNature"], function (require, exports, serverWidget_1, runtime_1, runtime_2, translator_1, translationKeys_1, cfopEntity_1, formUtilsLib_1, eDocumentCategoryEntity_1, eDocumentFormLib_1, fieldUtilsLib_1, transactionNature_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setEDocumentCategoryValue = exports.createEDocumentCategoryCustPageField = exports.addCfopOptions = exports.createPrimaryInformationFieldGroup = exports.createIncomingTranNatureFields = exports.createOutgoingTranNatureFields = exports.setCustPagesIntoCustomRecord = exports.hideCustomRecordsFields = exports.beforeSubmit = exports.createFieldGroups = exports.beforeLoad = void 0;
    var EDOCUMENT_CATEGORY_CUST_PAGE_ID = "custpage_brl_m_edoc_category";
    var FIRST_HIDDEN_FIELD = "custpage_brl_hidden_field";
    var SECOND_HIDDEN_FIELD = "custpage_brl_second_hidden_field";
    var THIRD_HIDDEN_FIELD = "custpage_brl_third_hidden_field";
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.createFieldGroups)(context.form, context.newRecord);
            (0, exports.createEDocumentCategoryCustPageField)(context);
            (0, exports.hideCustomRecordsFields)(context);
            disablePurposeFieldWhenNotaFiscalImportacaoBens(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    var createFieldGroups = function (form, newRecord) {
        (0, exports.createPrimaryInformationFieldGroup)(form);
        (0, exports.createOutgoingTranNatureFields)(form, newRecord);
        (0, exports.createIncomingTranNatureFields)(form, newRecord);
    };
    exports.createFieldGroups = createFieldGroups;
    function beforeSubmit(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.setEDocumentCategoryValue)(context.newRecord);
            setCustPagesIntoCustomRecord(context.newRecord);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    var hideCustomRecordsFields = function (context) {
        var fieldIds = [
            transactionNature_1.TransactionNatureFields.OutgoingIntrastateCfop,
            transactionNature_1.TransactionNatureFields.OutgoingInterstateCfop,
            transactionNature_1.TransactionNatureFields.OutgoingInternationalCfop,
            transactionNature_1.TransactionNatureFields.IncomingIntrastateCfop,
            transactionNature_1.TransactionNatureFields.IncomingInterstateCfop,
            transactionNature_1.TransactionNatureFields.IncomingInternationalCfop
        ];
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, fieldIds);
    };
    exports.hideCustomRecordsFields = hideCustomRecordsFields;
    function setCustPagesIntoCustomRecord(record) {
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(record, transactionNature_1.TransactionNatureCustPageFields.OutgoingIntrastateCfop, transactionNature_1.TransactionNatureFields.OutgoingIntrastateCfop);
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(record, transactionNature_1.TransactionNatureCustPageFields.OutgoingInterstateCfop, transactionNature_1.TransactionNatureFields.OutgoingInterstateCfop);
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(record, transactionNature_1.TransactionNatureCustPageFields.OutgoingInternationalCfop, transactionNature_1.TransactionNatureFields.OutgoingInternationalCfop);
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(record, transactionNature_1.TransactionNatureCustPageFields.IncomingIntrastateCfop, transactionNature_1.TransactionNatureFields.IncomingIntrastateCfop);
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(record, transactionNature_1.TransactionNatureCustPageFields.IncomingInterstateCfop, transactionNature_1.TransactionNatureFields.IncomingInterstateCfop);
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(record, transactionNature_1.TransactionNatureCustPageFields.IncomingInternationalCfop, transactionNature_1.TransactionNatureFields.IncomingInternationalCfop);
    }
    exports.setCustPagesIntoCustomRecord = setCustPagesIntoCustomRecord;
    var createOutgoingTranNatureFields = function (form, record) {
        (0, formUtilsLib_1.createFieldGroup)(form, transactionNature_1.TransactionNatureFieldGroups.FIELD_GROUP_OUTGOING, (0, translator_1.translate)(translationKeys_1.TranslationKeys.UE_TRAN_NATURE_FIELD_GROUP_OUTGOING_CFOP));
        (0, formUtilsLib_1.createHiddenField)(form, FIRST_HIDDEN_FIELD, "Hidden Field", transactionNature_1.TransactionNatureFieldGroups.FIELD_GROUP_OUTGOING);
        var outgoingInternationalCfopField = form.addField({
            id: transactionNature_1.TransactionNatureCustPageFields.OutgoingInternationalCfop,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_OUTGOING_INTERNATIONAL_CFOP_LABEL),
            type: serverWidget_1.FieldType.SELECT
        });
        outgoingInternationalCfopField.setHelpText({
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_OUTGOING_INTERNATIONAL_CFOP_HELP)
        });
        var outgoingIntrastateCfopField = form.addField({
            id: transactionNature_1.TransactionNatureCustPageFields.OutgoingIntrastateCfop,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_OUTGOING_INTRASTATE_CFOP_LABEL),
            type: serverWidget_1.FieldType.SELECT
        });
        outgoingIntrastateCfopField.setHelpText({
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_OUTGOING_INTRASTATE_CFOP_HELP)
        });
        var outgoingInterstateCfopField = form.addField({
            id: transactionNature_1.TransactionNatureCustPageFields.OutgoingInterstateCfop,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_OUTGOING_INTERSTATE_CFOP_LABEL),
            type: serverWidget_1.FieldType.SELECT
        });
        outgoingInterstateCfopField.setHelpText({
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_OUTGOING_INTERSTATE_CFOP_HELP)
        });
        var outgoingFieldIds = [
            transactionNature_1.TransactionNatureCustPageFields.OutgoingIntrastateCfop,
            transactionNature_1.TransactionNatureCustPageFields.OutgoingInterstateCfop,
            transactionNature_1.TransactionNatureCustPageFields.OutgoingInternationalCfop
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(form, FIRST_HIDDEN_FIELD, outgoingFieldIds);
        var allCfops = (0, cfopEntity_1.getAllCfopsSorted)();
        (0, exports.addCfopOptions)(outgoingIntrastateCfopField, allCfops, cfopEntity_1.isIntrastateCfop, cfopEntity_1.isOutgoingCfop, record.getValue(transactionNature_1.TransactionNatureFields.OutgoingIntrastateCfop) || "");
        (0, exports.addCfopOptions)(outgoingInterstateCfopField, allCfops, cfopEntity_1.isInterstateCfop, cfopEntity_1.isOutgoingCfop, record.getValue(transactionNature_1.TransactionNatureFields.OutgoingInterstateCfop) || "");
        (0, exports.addCfopOptions)(outgoingInternationalCfopField, allCfops, cfopEntity_1.isInternationalCfop, cfopEntity_1.isOutgoingCfop, record.getValue(transactionNature_1.TransactionNatureFields.OutgoingInternationalCfop) || "");
    };
    exports.createOutgoingTranNatureFields = createOutgoingTranNatureFields;
    var createIncomingTranNatureFields = function (form, record) {
        (0, formUtilsLib_1.createFieldGroup)(form, transactionNature_1.TransactionNatureFieldGroups.FIELD_GROUP_INCOMING, (0, translator_1.translate)(translationKeys_1.TranslationKeys.UE_TRAN_NATURE_FIELD_GROUP_INCOMING_CFOP));
        (0, formUtilsLib_1.createHiddenField)(form, SECOND_HIDDEN_FIELD, "Hidden Field", transactionNature_1.TransactionNatureFieldGroups.FIELD_GROUP_INCOMING);
        var incomingInternationalCfopField = form.addField({
            id: transactionNature_1.TransactionNatureCustPageFields.IncomingInternationalCfop,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_INCOMING_INTERNATIONAL_CFOP_LABEL),
            type: serverWidget_1.FieldType.SELECT
        });
        incomingInternationalCfopField.setHelpText({
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_INCOMING_INTERNATIONAL_CFOP_HELP)
        });
        var incomingIntrastateCfopField = form.addField({
            id: transactionNature_1.TransactionNatureCustPageFields.IncomingIntrastateCfop,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_INCOMING_INTRASTATE_CFOP_LABEL),
            type: serverWidget_1.FieldType.SELECT
        });
        incomingIntrastateCfopField.setHelpText({
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_INCOMING_INTRASTATE_CFOP_HELP)
        });
        var incomingInterstateCfopField = form.addField({
            id: transactionNature_1.TransactionNatureCustPageFields.IncomingInterstateCfop,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_INCOMING_INTERSTATE_CFOP_LABEL),
            type: serverWidget_1.FieldType.SELECT
        });
        incomingInterstateCfopField.setHelpText({
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_INCOMING_INTERSTATE_CFOP_HELP)
        });
        var incomingFieldIds = [
            transactionNature_1.TransactionNatureCustPageFields.IncomingIntrastateCfop,
            transactionNature_1.TransactionNatureCustPageFields.IncomingInterstateCfop,
            transactionNature_1.TransactionNatureCustPageFields.IncomingInternationalCfop
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(form, SECOND_HIDDEN_FIELD, incomingFieldIds);
        var allCfops = (0, cfopEntity_1.getAllCfopsSorted)();
        (0, exports.addCfopOptions)(incomingIntrastateCfopField, allCfops, cfopEntity_1.isIntrastateCfop, cfopEntity_1.isIncomingCfop, record.getValue(transactionNature_1.TransactionNatureFields.IncomingIntrastateCfop) || "");
        (0, exports.addCfopOptions)(incomingInterstateCfopField, allCfops, cfopEntity_1.isInterstateCfop, cfopEntity_1.isIncomingCfop, record.getValue(transactionNature_1.TransactionNatureFields.IncomingInterstateCfop) || "");
        (0, exports.addCfopOptions)(incomingInternationalCfopField, allCfops, cfopEntity_1.isInternationalCfop, cfopEntity_1.isIncomingCfop, record.getValue(transactionNature_1.TransactionNatureFields.IncomingInternationalCfop) || "");
    };
    exports.createIncomingTranNatureFields = createIncomingTranNatureFields;
    var createPrimaryInformationFieldGroup = function (form) {
        (0, formUtilsLib_1.createFieldGroup)(form, transactionNature_1.TransactionNatureFieldGroups.FIELD_GROUP_PRIMARY_INFO, (0, translator_1.translate)(translationKeys_1.TranslationKeys.UE_TRAN_NATURE_FIELD_GROUP_PRIMARY_INFO));
        (0, formUtilsLib_1.createHiddenField)(form, THIRD_HIDDEN_FIELD, "Hidden Field", transactionNature_1.TransactionNatureFieldGroups.FIELD_GROUP_PRIMARY_INFO);
        var fieldIds = [
            transactionNature_1.TransactionNatureFields.Name,
            transactionNature_1.TransactionNatureFields.EDocumentCategory,
            transactionNature_1.TransactionNatureFields.DefaultAdditionalInformationPreset,
            transactionNature_1.TransactionNatureFields.DefaultAdditionalInformation,
            transactionNature_1.TransactionNatureFields.Inactive,
            transactionNature_1.TransactionNatureFields.Purpose
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(form, THIRD_HIDDEN_FIELD, fieldIds);
    };
    exports.createPrimaryInformationFieldGroup = createPrimaryInformationFieldGroup;
    var addCfopOptions = function (field, allOptions, filterFunction, directionFunction, selectedOption) {
        field.addSelectOption({
            text: "",
            value: "",
            isSelected: false
        });
        if (allOptions) {
            for (var _i = 0, allOptions_1 = allOptions; _i < allOptions_1.length; _i++) {
                var option = allOptions_1[_i];
                if (directionFunction != null ? directionFunction(option.code) : true) {
                    if (filterFunction(option.code)) {
                        field.addSelectOption({
                            text: option.description || option.name,
                            value: option.id.toString(),
                            isSelected: option.id == selectedOption
                        });
                    }
                }
            }
        }
    };
    exports.addCfopOptions = addCfopOptions;
    var createEDocumentCategoryCustPageField = function (context) {
        var nonBTAEDocumentCategories = (0, eDocumentCategoryEntity_1.getNonBTAEDocumentCategories)(true);
        var replaceByCustPagecontext = {
            fieldId: transactionNature_1.TransactionNatureFields.EDocumentCategory,
            custPageId: EDOCUMENT_CATEGORY_CUST_PAGE_ID,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_NATURE_EDOCUMENT_CATEGORY_HELP),
            fieldType: serverWidget_1.FieldType.MULTISELECT,
            isMandatory: true,
            replaceOptions: (0, eDocumentFormLib_1.getEDocumentCategoryOptions)(nonBTAEDocumentCategories)
        };
        (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, replaceByCustPagecontext);
    };
    exports.createEDocumentCategoryCustPageField = createEDocumentCategoryCustPageField;
    var setEDocumentCategoryValue = function (newRecord) {
        var eDocCategoryValue = newRecord.getValue(EDOCUMENT_CATEGORY_CUST_PAGE_ID);
        if (eDocCategoryValue) {
            newRecord.setValue({ fieldId: transactionNature_1.TransactionNatureFields.EDocumentCategory, value: eDocCategoryValue });
        }
    };
    exports.setEDocumentCategoryValue = setEDocumentCategoryValue;
    var disablePurposeFieldWhenNotaFiscalImportacaoBens = function (context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            var externalId = context.newRecord.getValue({ fieldId: transactionNature_1.TransactionNatureFields.ExternalId });
            if (externalId == transactionNature_1.TransactionNatureExternalId.NotaFiscalImportacaoBens) {
                (0, formUtilsLib_1.setFormFieldsDisabled)([transactionNature_1.TransactionNatureFields.Purpose], true, context.form);
            }
        }
    };
});
