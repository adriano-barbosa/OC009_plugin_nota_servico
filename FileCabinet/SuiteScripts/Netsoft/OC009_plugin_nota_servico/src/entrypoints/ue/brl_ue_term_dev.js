/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/ui/serverWidget", "N/runtime", "../../runtime/runtime", "../../dao/termCustomFieldsDAO", "../../lib/formUtilsLib", "../../translator/translator", "../../const/translationKeys", "../../entity/termCustomFieldsEntity", "../../types/term"], function (require, exports, serverWidget_1, runtime_1, runtime_2, termCustomFieldsDAO_1, formUtilsLib_1, translator_1, translationKeys_1, termCustomFieldsEntity_1, term_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.buildMappingObject = exports.createTermCustomFields = exports.afterSubmit = exports.beforeLoad = void 0;
    var DAILY_INTEREST_FIELD_ID = "custpage_brl_p_daily_interest";
    var FINE_FIELD_ID = "custpage_brl_p_fine";
    var beforeLoad = function (context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type == context.UserEventType.CREATE || context.type == context.UserEventType.EDIT || context.type == context.UserEventType.VIEW) {
                (0, exports.createTermCustomFields)(context.form, context.newRecord);
            }
        }
    };
    exports.beforeLoad = beforeLoad;
    var afterSubmit = function (context) {
        if (context.type == context.UserEventType.DELETE) {
            (0, termCustomFieldsDAO_1.deleteTermCustomFields)(context.newRecord.id);
        }
        else {
            (0, termCustomFieldsDAO_1.saveTermCustomFields)((0, exports.buildMappingObject)(context.newRecord));
        }
    };
    exports.afterSubmit = afterSubmit;
    var createTermCustomFields = function (form, record) {
        var dailyInterestField = form.addField({
            id: DAILY_INTEREST_FIELD_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TERM_DAILY_INTEREST_LABEL),
            type: serverWidget_1.FieldType.PERCENT
        });
        dailyInterestField.setHelpText({ help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TERM_DAILY_INTEREST_HELP) });
        var fineField = form.addField({
            id: FINE_FIELD_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TERM_FINE_LABEL),
            type: serverWidget_1.FieldType.PERCENT
        });
        fineField.setHelpText({ help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TERM_FINE_HELP) });
        var fieldIds = [DAILY_INTEREST_FIELD_ID, FINE_FIELD_ID];
        (0, formUtilsLib_1.positionFieldsInOrder)(form, term_1.TermFields.DaysUntilExpiry, fieldIds);
        var mapping = (0, termCustomFieldsEntity_1.getTermCustomFieldsByTerm)(record.id);
        if (mapping) {
            record.setValue({ fieldId: DAILY_INTEREST_FIELD_ID, value: mapping.dailyinterest, ignoreFieldChange: true });
            record.setValue({ fieldId: FINE_FIELD_ID, value: mapping.fine, ignoreFieldChange: true });
        }
    };
    exports.createTermCustomFields = createTermCustomFields;
    var buildMappingObject = function (record) {
        var dailyInterest = record.getValue(DAILY_INTEREST_FIELD_ID);
        var fine = record.getValue(FINE_FIELD_ID);
        var mapping = {
            id: 0,
            term: record.id,
            dailyinterest: dailyInterest ? Number(dailyInterest.replace("%", "")) : null,
            fine: fine ? Number(fine.replace("%", "")) : null
        };
        return mapping;
    };
    exports.buildMappingObject = buildMappingObject;
});
