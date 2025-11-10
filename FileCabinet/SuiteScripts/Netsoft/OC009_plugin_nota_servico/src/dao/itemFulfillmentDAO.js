/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/transaction", "../types/itemFulfillment", "N/record", "../lib/transactionLib", "../types/item", "../types/customer", "../types/subsidiary", "../types/transferOrder", "./dao", "./transferOrderDAO"], function (require, exports, transaction_1, itemFulfillment_1, record_1, transactionLib_1, item_1, customer_1, subsidiary_1, transferOrder_1, dao_1, transferOrderDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryItemFulfillmentById = void 0;
    var queryItemFulfillmentById = function (itemFulfillmentId) {
        if (!itemFulfillmentId)
            return null;
        var itemFulfillmentAlias = "itemfulfillment";
        var itemFulfillmentLineItemAlias = "itemfulfillmentlineitem";
        var transferOrderAlias = "transferorder";
        var transferOrderLineItemAlias = "transferorderlineitem";
        var customerIdAlias = "customerid";
        var quantityAlias = "quantity";
        var shippingMethodAlias = "shippingmethod";
        var itemFulfillmentLineNumberAlias = "itemfulfillmentlinenumber";
        var transferOrderLineNumberAlias = "transferorderlinenumber";
        //The TransactionItemFields.Id column is used in the SQL below because of the defect reported in LOCNBL-18749.
        var sql = "SELECT ".concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.ShippingRate, ",\n                        ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.HandlingRate, ",\n                        ").concat(item_1.ShippingItemTable, ".").concat(item_1.ItemFields.Id, " AS ").concat(shippingMethodAlias, ",\n                        ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Id, " AS ").concat(customerIdAlias, ",\n                        ABS(").concat(itemFulfillmentLineItemAlias, ".").concat(transaction_1.TransactionItemFields.Quantity, ") AS ").concat(quantityAlias, ",\n                        ").concat(itemFulfillmentLineItemAlias, ".").concat(transaction_1.TransactionItemFields.Id, " AS ").concat(itemFulfillmentLineNumberAlias, ",\n                        ").concat(itemFulfillmentLineItemAlias, ".").concat(transaction_1.TransactionItemFields.Item, ",\n                        ").concat(itemFulfillmentLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Location, ",\n                        ").concat(transferOrderAlias, ".").concat(transaction_1.TransactionFields.Id, " as ").concat(transferOrderAlias, ",\n                        ").concat(transferOrderLineItemAlias, ".").concat(transaction_1.TransactionItemFields.Rate, ",\n                        ").concat(transferOrderLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Subsidiary, ", \n                        ").concat(transferOrderLineItemAlias, ".").concat(transaction_1.TransactionItemFields.Id, " AS ").concat(transferOrderLineNumberAlias, "\n                FROM ").concat(transaction_1.TransactionTable, " AS ").concat(itemFulfillmentAlias, "\n                JOIN ").concat(transaction_1.TransactionLineTable, " AS ").concat(itemFulfillmentLineItemAlias, " (NOLOCK) ON\n                        (").concat(itemFulfillmentLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(itemFulfillmentAlias, ".").concat(transaction_1.TransactionFields.Id, "\n                        AND ").concat(itemFulfillmentLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.ItemType, "  NOT IN ('TaxItem', 'ShipItem')\n                        AND ").concat(itemFulfillmentLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.IsCOGS, " = 'F')\n                LEFT JOIN ").concat(transaction_1.TransactionTable, " AS ").concat(transferOrderAlias, " (NOLOCK) ON\n                        ").concat(transferOrderAlias, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(itemFulfillmentLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, "\n                LEFT JOIN ").concat(transaction_1.TransactionLineTable, " AS ").concat(transferOrderLineItemAlias, " (NOLOCK) ON\n                        (").concat(transferOrderLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transferOrderAlias, ".").concat(transaction_1.TransactionFields.Id, "\n                        AND ").concat(transferOrderLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.TransactionLineType, " = '").concat(transaction_1.TransactionLineTypeEnum.Shipping, "'\n                        AND ").concat(transferOrderLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Item, " = ").concat(itemFulfillmentLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Item, ")\n                LEFT JOIN ").concat(transaction_1.TransactionShipmentTable, " (NOLOCK) ON\n                        ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.TransactionId, " = ").concat(itemFulfillmentAlias, ".").concat(transaction_1.TransactionStandardFields.Id, "\n                LEFT JOIN ").concat(item_1.ShippingItemTable, " (NOLOCK) ON\n                        ").concat(item_1.ShippingItemTable, ".").concat(item_1.ItemFields.ItemName, " = ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.ShippingMethod, "\n                LEFT JOIN ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK) ON\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(transferOrderAlias, ".").concat(transferOrder_1.TransferOrderFields.ToSubsidiary, "\n                LEFT JOIN ").concat(customer_1.CustomerTable, " (NOLOCK) ON\n                        ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Id, " = \n                        (SELECT TOP 1 ").concat(customer_1.CustomerFields.Id, "\n                        FROM ").concat(customer_1.CustomerTable, "\n                        WHERE ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FederalTaxRegistration, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration, ")\n                WHERE ").concat(itemFulfillmentAlias, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(itemFulfillmentId);
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        var creationData = null;
        if (results && results.length > 0) {
            var transferOrderId = results[0][transferOrderAlias];
            creationData = {
                shippingCost: results[0][transaction_1.TransactionShipmentFields.ShippingRate],
                handlingCost: results[0][transaction_1.TransactionShipmentFields.HandlingRate],
                shippingMethod: results[0][shippingMethodAlias],
                location: results[0][transaction_1.TransactionLineStandardFields.Location],
                subsidiaryId: results[0][transaction_1.TransactionLineStandardFields.Subsidiary],
                customerId: results[0][customerIdAlias],
                items: []
            };
            var orderLinesMapping = (0, transferOrderDAO_1.getTransactionTransferOrderLines)(itemFulfillmentId, itemFulfillment_1.ItemFulfillmentRecordType);
            var itemFulfillmentItemsData = (0, transactionLib_1.getTransactionInventoryItemsDataMappedByLine)(itemFulfillmentId, record_1.Type.ITEM_FULFILLMENT);
            var transferOrderData = (0, transferOrderDAO_1.loadTransferOrderItemsData)(transferOrderId);
            var _loop_1 = function (itemLine) {
                var lineNumber = itemLine[itemFulfillmentLineNumberAlias];
                var item = itemLine[transaction_1.TransactionItemFields.Item];
                if (orderLinesMapping.some(function (mapping) { return mapping.transactionLine === lineNumber && mapping.orderLine === itemLine[transferOrderLineNumberAlias]; })) {
                    creationData.items.push((0, transactionLib_1.mergeQueryItemsDataAndLoadItemsData)(itemLine, itemFulfillmentItemsData[lineNumber], transferOrderData[item]));
                }
            };
            for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
                var itemLine = results_1[_i];
                _loop_1(itemLine);
            }
        }
        return creationData;
    };
    exports.queryItemFulfillmentById = queryItemFulfillmentById;
});
