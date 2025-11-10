/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "N/ui/message", "../../translator/translator", "./BannerHandler", "../../types/cfopDeterminationRule", "../../entity/cfopDeterminationRuleEntity", "../../lib/fieldUtilsLib", "../../lib/arrayLib"], function (require, exports, message_1, translator_1, BannerHandler_1, cfopDeterminationRule_1, cfopDeterminationRuleEntity_1, fieldUtilsLib_1, arrayLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateFields = exports.buildCfopDeterminationRuleObject = exports.itemItemCodeFieldChanged = exports.customerVendorFieldChanged = exports.saveRecord = exports.fieldChanged = exports.pageInit = void 0;
    function pageInit(context) {
        (0, exports.customerVendorFieldChanged)(context.currentRecord);
        (0, exports.itemItemCodeFieldChanged)(context.currentRecord);
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        if (context.fieldId === cfopDeterminationRule_1.CfopDeterminationRuleFields.Customer || context.fieldId === cfopDeterminationRule_1.CfopDeterminationRuleFields.Vendor) {
            (0, exports.customerVendorFieldChanged)(context.currentRecord);
        }
        if (context.fieldId === cfopDeterminationRule_1.CfopDeterminationRuleFields.Item || context.fieldId === cfopDeterminationRule_1.CfopDeterminationRuleFields.ItemCode) {
            (0, exports.itemItemCodeFieldChanged)(context.currentRecord);
        }
    }
    exports.fieldChanged = fieldChanged;
    function saveRecord(context) {
        var cfopDeterminationRule = (0, exports.buildCfopDeterminationRuleObject)(context.currentRecord);
        return (0, exports.validateFields)(cfopDeterminationRule);
    }
    exports.saveRecord = saveRecord;
    var customerVendorFieldChanged = function (currentRecord) {
        var customers = (0, arrayLib_1.removeEmptyStrings)(currentRecord.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Customer })) || [];
        var vendors = (0, arrayLib_1.removeEmptyStrings)(currentRecord.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Vendor })) || [];
        (0, fieldUtilsLib_1.setFieldsDisabled)([cfopDeterminationRule_1.CfopDeterminationRuleFields.Vendor], customers.length > 0, currentRecord);
        (0, fieldUtilsLib_1.setFieldsDisabled)([cfopDeterminationRule_1.CfopDeterminationRuleFields.Customer], vendors.length > 0, currentRecord);
    };
    exports.customerVendorFieldChanged = customerVendorFieldChanged;
    var itemItemCodeFieldChanged = function (currentRecord) {
        var items = (0, arrayLib_1.removeEmptyStrings)(currentRecord.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Item })) || [];
        var itemCodes = (0, arrayLib_1.removeEmptyStrings)(currentRecord.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.ItemCode })) || [];
        (0, fieldUtilsLib_1.setFieldsDisabled)([cfopDeterminationRule_1.CfopDeterminationRuleFields.ItemCode], items.length > 0, currentRecord);
        (0, fieldUtilsLib_1.setFieldsDisabled)([cfopDeterminationRule_1.CfopDeterminationRuleFields.Item], itemCodes.length > 0, currentRecord);
    };
    exports.itemItemCodeFieldChanged = itemItemCodeFieldChanged;
    var buildCfopDeterminationRuleObject = function (record) {
        return {
            id: record.id,
            name: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Name }),
            transactionNatureId: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.TransactionNature }),
            cfopId: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleCustPageFields.Cfop }),
            customers: (0, arrayLib_1.removeEmptyStrings)(record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Customer })) || [],
            vendors: (0, arrayLib_1.removeEmptyStrings)(record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Vendor })) || [],
            icmsTaxPayerStatus: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.IcmsTaxpayerStatus }),
            stateOfTheIssuer: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.StateOfTheIssuer }),
            stateOfTheReceiver: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.StateOfTheReceiver }),
            items: (0, arrayLib_1.removeEmptyStrings)(record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Item })) || [],
            itemCodes: (0, arrayLib_1.removeEmptyStrings)(record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.ItemCode })) || []
        };
    };
    exports.buildCfopDeterminationRuleObject = buildCfopDeterminationRuleObject;
    var validateFields = function (cfopDeterminationRule) {
        try {
            (0, cfopDeterminationRuleEntity_1.validateCfopRuleVariables)(cfopDeterminationRule);
            (0, cfopDeterminationRuleEntity_1.validateCfopRuleEntities)(cfopDeterminationRule);
            (0, cfopDeterminationRuleEntity_1.validateCfopRuleItems)(cfopDeterminationRule);
        }
        catch (err) {
            var cfopDeterminationRuleErrorTitle = (0, cfopDeterminationRuleEntity_1.getValidationErrorTitle)(err.name);
            if (cfopDeterminationRuleErrorTitle) {
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message_1.Type.ERROR,
                    title: (0, translator_1.translate)(cfopDeterminationRuleErrorTitle),
                    message: err.message.replace(/\n/g, "<br>")
                });
                return false;
            }
            throw err;
        }
        return true;
    };
    exports.validateFields = validateFields;
});
