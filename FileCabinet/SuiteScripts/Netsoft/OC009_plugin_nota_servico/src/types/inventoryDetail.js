/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SearchInventoryDetailFormulas = exports.InventoryDetailFields = exports.InventoryDetailsTable = exports.InventoryDetailRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.InventoryDetailRecordType = "inventorydetail";
    exports.InventoryDetailsTable = "inventoryassignment";
    var InventoryDetailFields;
    (function (InventoryDetailFields) {
        InventoryDetailFields["InternalId"] = "internalid";
        InventoryDetailFields["InventoryNumber"] = "inventorynumber";
        InventoryDetailFields["SerialLotNumber"] = "issueinventorynumber";
        InventoryDetailFields["ReceiptInventoryNumber"] = "receiptinventorynumber";
        InventoryDetailFields["Quantity"] = "quantity";
        InventoryDetailFields["ExpirationDate"] = "expirationdate";
        InventoryDetailFields["TransactionLine"] = "transactionline";
        InventoryDetailFields["Transaction"] = "transaction";
        InventoryDetailFields["InventoryStatus"] = "inventorystatus";
        InventoryDetailFields["BinId"] = "bin";
        InventoryDetailFields["BinNumberId"] = "binnumber";
    })(InventoryDetailFields = exports.InventoryDetailFields || (exports.InventoryDetailFields = {}));
    var SearchInventoryDetailFormulas;
    (function (SearchInventoryDetailFormulas) {
        SearchInventoryDetailFormulas["ExpirationDate"] = "formulatextexpirationddate";
        SearchInventoryDetailFormulas["ManufacturedDate"] = "formulatextmanufactureddate";
    })(SearchInventoryDetailFormulas = exports.SearchInventoryDetailFormulas || (exports.SearchInventoryDetailFormulas = {}));
});
// Stryker restore all
