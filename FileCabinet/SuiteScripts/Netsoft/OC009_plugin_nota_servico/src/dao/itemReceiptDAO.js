/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/transaction", "./transferOrderDAO", "./dao", "../types/item", "../types/itemReceipt", "../types/subsidiary", "../types/transferOrder", "../types/vendor", "N/record", "../lib/transactionLib"], function (require, exports, transaction_1, transferOrderDAO_1, dao_1, item_1, itemReceipt_1, subsidiary_1, transferOrder_1, vendor_1, record_1, transactionLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryInboundDeliveryCreationDataFromItemReceipt = void 0;
    var queryInboundDeliveryCreationDataFromItemReceipt = function (itemReceiptId, itemFulfillmentId) {
        if (!itemReceiptId || !itemFulfillmentId)
            return null;
        var itemReceiptAlias = "itemreceipt";
        var itemReceiptLineItemAlias = "itemreceiptlineitem";
        var itemFulfillmentAlias = "itemfulfillment";
        var transferOrderAlias = "transferorder";
        var transferOrderLineItemAlias = "transferorderlineitem";
        var transferOrderLineItemOriginAlias = "transferorderlineitemorigin";
        var outboundDeliveryAlias = "outbounddelivery";
        var vendorIdAlias = "vendorid";
        var quantityAlias = "quantity";
        var shippingMethodAlias = "shippingmethod";
        var itemReceiptLineNumberAlias = "itemreceiptlinenumber";
        var transferOrderLineNumberAlias = "transferorderlinenumber";
        var sql = "SELECT ".concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.ShippingRate, ",\n                        ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.HandlingRate, ",\n                        ").concat(item_1.ShippingItemTable, ".").concat(item_1.ItemFields.Id, " AS ").concat(shippingMethodAlias, ",\n                        ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, " AS ").concat(vendorIdAlias, ",\n                        ABS(").concat(itemReceiptLineItemAlias, ".").concat(transaction_1.TransactionItemFields.Quantity, ") AS ").concat(quantityAlias, ",\n                        ").concat(itemReceiptLineItemAlias, ".").concat(transaction_1.TransactionItemFields.Line, " AS ").concat(itemReceiptLineNumberAlias, ",\n                        ").concat(itemReceiptLineItemAlias, ".").concat(transaction_1.TransactionItemFields.Item, ",\n                        ").concat(itemReceiptLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Location, ",\n                        ").concat(transferOrderLineItemAlias, ".").concat(transaction_1.TransactionItemFields.Rate, ",\n                        ").concat(transferOrderAlias, ".").concat(transferOrder_1.TransferOrderFields.ToSubsidiary, ",\n                        ").concat(outboundDeliveryAlias, ".").concat(transaction_1.TransactionFields.CertifiedDocumentSeries, ",\n                        ").concat(outboundDeliveryAlias, ".").concat(transaction_1.TransactionFields.CertifiedDocumentNumber, ",\n                        TO_CHAR(").concat(outboundDeliveryAlias, ".").concat(transaction_1.TransactionFields.CertificationDate, ", 'YYYY-MM-DD\"T\"HH24:MI:SS') as ").concat(transaction_1.TransactionFields.CertificationDate, ",\n                        ").concat(outboundDeliveryAlias, ".").concat(transaction_1.TransactionFields.CertificationProtocol, ",\n                        ").concat(outboundDeliveryAlias, ".").concat(transaction_1.TransactionFields.AccessKey, ",\n                        ").concat(outboundDeliveryAlias, ".").concat(transaction_1.TransactionFields.AdditionalInformationPreset, ",\n                        ").concat(outboundDeliveryAlias, ".").concat(transaction_1.TransactionFields.AdditionalInformation, ",\n                        ").concat(outboundDeliveryAlias, ".").concat(transaction_1.TransactionFields.EDocumentReturnMessage, ",\n                        ").concat(transferOrderAlias, ".").concat(transaction_1.TransactionFields.Id, " as ").concat(transferOrderAlias, ",\n                        ").concat(transferOrderLineItemAlias, ".").concat(transaction_1.TransactionItemFields.Line, " AS ").concat(transferOrderLineNumberAlias, "\n                FROM ").concat(transaction_1.TransactionTable, " AS ").concat(itemReceiptAlias, "\n                JOIN ").concat(transaction_1.TransactionLineTable, " AS ").concat(itemReceiptLineItemAlias, " (NOLOCK) ON\n                        (").concat(itemReceiptLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(itemReceiptAlias, ".").concat(transaction_1.TransactionStandardFields.Id, "\n                        AND ").concat(itemReceiptLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.ItemType, "  NOT IN ('TaxItem', 'ShipItem')\n                        AND ").concat(itemReceiptLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.IsInventoryAffecting, " = 'T'\n                        AND ").concat(itemReceiptLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.IsCOGS, " = 'F')\n                LEFT JOIN ").concat(transaction_1.TransactionTable, " AS ").concat(transferOrderAlias, " (NOLOCK) ON\n                        ").concat(transferOrderAlias, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(itemReceiptLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, "\n                LEFT JOIN ").concat(transaction_1.TransactionLineTable, " AS ").concat(transferOrderLineItemAlias, " (NOLOCK) ON\n                        (").concat(transferOrderLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transferOrderAlias, ".").concat(transaction_1.TransactionStandardFields.Id, "\n                        AND ").concat(transferOrderLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.TransactionLineType, " = '").concat(transaction_1.TransactionLineTypeEnum.Receiveing, "'\n                        AND ").concat(transferOrderLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Item, " = ").concat(itemReceiptLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Item, ")\n                JOIN ").concat(transaction_1.TransactionLineTable, " AS ").concat(transferOrderLineItemOriginAlias, " (NOLOCK) ON (\n                        ").concat(transferOrderLineItemOriginAlias, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transferOrderAlias, ".id\n                        AND ").concat(transferOrderLineItemOriginAlias, ".").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'T')\n                LEFT JOIN ").concat(transaction_1.TransactionShipmentTable, " (NOLOCK) ON\n                        ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.TransactionId, " = ").concat(itemReceiptAlias, ".").concat(transaction_1.TransactionStandardFields.Id, "\n                LEFT JOIN ").concat(item_1.ShippingItemTable, " (NOLOCK) ON\n                        ").concat(item_1.ShippingItemTable, ".").concat(item_1.ItemFields.ItemName, " = ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.ShippingMethod, "\n                LEFT JOIN ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK) ON\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(transferOrderLineItemOriginAlias, ".").concat(transaction_1.TransactionLineStandardFields.Subsidiary, "\n                LEFT JOIN ").concat(vendor_1.VendorTable, " (NOLOCK) ON\n                        ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, " = \n                        (SELECT TOP 1 ").concat(vendor_1.VendorFields.Id, "\n                        FROM ").concat(vendor_1.VendorTable, "\n                        WHERE ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.FederalTaxRegistration, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration, ")\n                LEFT JOIN ").concat(transaction_1.TransactionTable, " as ").concat(itemFulfillmentAlias, " (NOLOCK) ON\n                        ").concat(itemFulfillmentAlias, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(itemFulfillmentId, "\n                LEFT JOIN ").concat(transaction_1.TransactionTable, " as ").concat(outboundDeliveryAlias, " (NOLOCK) ON\n                        ").concat(outboundDeliveryAlias, ".").concat(transaction_1.TransactionFields.CreatedFrom, " = ").concat(itemFulfillmentAlias, ".").concat(transaction_1.TransactionStandardFields.Id, "\n                WHERE ").concat(itemReceiptAlias, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(itemReceiptId);
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        var creationData = null;
        if (results && results.length > 0) {
            var transferOrderId = results[0][transferOrderAlias];
            creationData = {
                shippingCost: results[0][transaction_1.TransactionShipmentFields.ShippingRate],
                handlingCost: results[0][transaction_1.TransactionShipmentFields.HandlingRate],
                shippingMethod: results[0][shippingMethodAlias],
                subsidiaryId: results[0][transferOrder_1.TransferOrderFields.ToSubsidiary],
                vendorId: results[0][vendorIdAlias],
                certifiedDocumentSeries: results[0][transaction_1.TransactionFields.CertifiedDocumentSeries],
                certifiedDocumentNumber: results[0][transaction_1.TransactionFields.CertifiedDocumentNumber],
                certificationDate: results[0][transaction_1.TransactionFields.CertificationDate],
                certificationProtocol: results[0][transaction_1.TransactionFields.CertificationProtocol],
                accessKey: results[0][transaction_1.TransactionFields.AccessKey],
                additionalInfoPreset: results[0][transaction_1.TransactionFields.AdditionalInformationPreset],
                additionalInfoText: results[0][transaction_1.TransactionFields.AdditionalInformation],
                eDocReturnMessage: results[0][transaction_1.TransactionFields.EDocumentReturnMessage],
                items: []
            };
            var orderLinesMapping = (0, transferOrderDAO_1.getTransactionTransferOrderLines)(itemReceiptId, itemReceipt_1.ItemReceiptRecordType);
            var itemReceiptItemData = (0, transactionLib_1.getTransactionInventoryItemsDataMappedByLine)(itemReceiptId, record_1.Type.ITEM_RECEIPT);
            var transferOrderData = (0, transferOrderDAO_1.loadTransferOrderItemsData)(transferOrderId);
            var _loop_1 = function (itemLine) {
                var lineNumber = itemLine[itemReceiptLineNumberAlias];
                var item = itemLine[transaction_1.TransactionItemFields.Item];
                if (orderLinesMapping.some(function (mapping) { return mapping.transactionLine === lineNumber && mapping.orderLine === itemLine[transferOrderLineNumberAlias]; })) {
                    creationData.items.push((0, transactionLib_1.mergeQueryItemsDataAndLoadItemsData)(itemLine, itemReceiptItemData[lineNumber], transferOrderData[item]));
                }
            };
            for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
                var itemLine = results_1[_i];
                _loop_1(itemLine);
            }
        }
        return creationData;
    };
    exports.queryInboundDeliveryCreationDataFromItemReceipt = queryInboundDeliveryCreationDataFromItemReceipt;
});
