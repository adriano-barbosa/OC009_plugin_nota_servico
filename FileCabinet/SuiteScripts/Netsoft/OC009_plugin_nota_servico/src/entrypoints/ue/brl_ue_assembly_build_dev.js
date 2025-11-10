/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../const/constants", "../../const/translationKeys", "../../runtime/runtime", "../../translator/translator", "N/ui/serverWidget", "../../lib/formUtilsLib", "../../types/transaction", "../../entity/inventoryDetailEntity", "../../lib/transactionUserEventLib", "../../entity/itemOriginEntity", "../../types/inventoryDetail", "../../entity/inventoryNumberEntity"], function (require, exports, runtime_1, constants_1, translationKeys_1, runtime_2, translator_1, serverWidget_1, formUtilsLib_1, transaction_1, inventoryDetailEntity_1, transactionUserEventLib_1, itemOriginEntity_1, inventoryDetail_1, inventoryNumberEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.populateLotDataList = exports.addLotDataCustomList = exports.buildInventoryNumberDataObject = exports.afterSubmit = exports.beforeLoad = void 0;
    var BRL_TAB_LOT_DATA_ID = "custpage_brl_tab_components_id";
    var COMMUNICATION_TAB_ID = "cmmnctntab";
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT || context.type === context.UserEventType.VIEW) {
                (0, exports.addLotDataCustomList)(context);
                (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionStandardFields.TransactionDate, [transaction_1.TransactionFields.OriginCode]);
            }
        }
    }
    exports.beforeLoad = beforeLoad;
    var afterSubmit = function (context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            if (!runtime_2.Runtime.isNumberedInventoryManagementEnabled() || !context.newRecord.getValue(transaction_1.TransactionFields.OriginCode))
                return;
            var inventoryNumberDataToUpdate = (0, exports.buildInventoryNumberDataObject)(context);
            if (inventoryNumberDataToUpdate.length > 0) {
                (0, transactionUserEventLib_1.scheduleInventoryNumbersUpdate)(inventoryNumberDataToUpdate, context.newRecord.id);
            }
        }
    };
    exports.afterSubmit = afterSubmit;
    var buildInventoryNumberDataObject = function (context) {
        var serialLotNumbers = getAssemblyItemSerialLotNumbers(context);
        if (serialLotNumbers.length < 1)
            return [];
        var originCode = context.newRecord.getValue(transaction_1.TransactionFields.OriginCode);
        var itemOriginCodeMapping = (0, itemOriginEntity_1.getItemOriginCodeMapping)();
        return serialLotNumbers.map(function (serialLotNumber) {
            return { inventoryNumberId: serialLotNumber.id, itemOriginCodeId: itemOriginCodeMapping[originCode] };
        });
    };
    exports.buildInventoryNumberDataObject = buildInventoryNumberDataObject;
    var getAssemblyItemSerialLotNumbers = function (context) {
        var itemsSerialLotNumber = [];
        var inventoryDetailSublist = context.newRecord.getSubrecord({ fieldId: transaction_1.TransactionStandardFields.InventoryDetail });
        var inventoryDetailLineCount = inventoryDetailSublist.getLineCount({ sublistId: transaction_1.InventoryDetailsSublistId });
        for (var line = 0; line < inventoryDetailLineCount; line++) {
            var receiptInventoryNumber = inventoryDetailSublist.getSublistValue({
                sublistId: transaction_1.InventoryDetailsSublistId,
                fieldId: inventoryDetail_1.InventoryDetailFields.ReceiptInventoryNumber,
                line: line
            });
            itemsSerialLotNumber.push(receiptInventoryNumber);
        }
        if (itemsSerialLotNumber.length < 1)
            return [];
        return (0, inventoryNumberEntity_1.getItemsSerialLotNumber)(itemsSerialLotNumber);
    };
    var addLotDataCustomList = function (context) {
        if (!runtime_2.Runtime.isNumberedInventoryManagementEnabled() || !runtime_2.Runtime.isLotTrackingEnabled()) {
            return;
        }
        var lotDataTab = context.form.addTab({
            id: BRL_TAB_LOT_DATA_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TAB_LOT_DATA_ID_LABEL)
        });
        context.form.insertTab({
            tab: lotDataTab,
            nexttab: COMMUNICATION_TAB_ID
        });
        var installmentsSublist = context.form.addSublist({
            id: constants_1.Constants.BRL_ASSEMBLY_BUILD_LOT_DATA_SUBLIST_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_ASSEMBLY_BUILD_LOT_DATA_SUBLIST_LABEL),
            type: serverWidget_1.SublistType.LIST,
            tab: BRL_TAB_LOT_DATA_ID
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_LOT_DATA_SUBLIST_ITEM_NAME,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_LOT_DATA_SUBLIST_ITEM_NAME_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_LOT_DATA_SUBLIST_LOT_NUMBER,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_LOT_DATA_SUBLIST_LOT_NUMBER_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_LOT_DATA_SUBLIST_EXP_DATE,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_LOT_DATA_SUBLIST_EXP_DATE_LABEL),
            type: serverWidget_1.FieldType.DATE
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_LOT_DATA_SUBLIST_ORIGIN,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_LOT_DATA_SUBLIST_ORIGIN_CODE_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_LOT_DATA_SUBLIST_QUANTITY,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_LOT_DATA_SUBLIST_QUANTITY_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        var itemListTransactionSourceId = context.type === context.UserEventType.CREATE ? context.newRecord.getValue(transaction_1.TransactionStandardFields.CreatedFrom) : context.newRecord.id;
        (0, exports.populateLotDataList)(installmentsSublist, itemListTransactionSourceId);
    };
    exports.addLotDataCustomList = addLotDataCustomList;
    var populateLotDataList = function (lotDataSublist, transactionId) {
        var lotDataInformation = (0, inventoryDetailEntity_1.getItemLotOriginDetails)(transactionId);
        lotDataInformation.forEach(function (lotDataItem, index) {
            lotDataSublist.setSublistValue({
                id: constants_1.Constants.BRL_LOT_DATA_SUBLIST_ITEM_NAME,
                value: lotDataItem.itemName,
                line: index
            });
            lotDataSublist.setSublistValue({
                id: constants_1.Constants.BRL_LOT_DATA_SUBLIST_LOT_NUMBER,
                value: lotDataItem.batchNumber,
                line: index
            });
            lotDataSublist.setSublistValue({
                id: constants_1.Constants.BRL_LOT_DATA_SUBLIST_EXP_DATE,
                value: lotDataItem.expirationDate,
                line: index
            });
            lotDataSublist.setSublistValue({
                id: constants_1.Constants.BRL_LOT_DATA_SUBLIST_ORIGIN,
                value: lotDataItem.origin,
                line: index
            });
            lotDataSublist.setSublistValue({
                id: constants_1.Constants.BRL_LOT_DATA_SUBLIST_QUANTITY,
                value: String(lotDataItem.batchQuantity),
                line: index
            });
        });
    };
    exports.populateLotDataList = populateLotDataList;
});
