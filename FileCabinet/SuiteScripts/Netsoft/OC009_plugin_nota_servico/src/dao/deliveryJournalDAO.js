/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "../types/deliveryJournal"], function (require, exports, dao_1, deliveryJournal_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createDeliveryJournalRecord = void 0;
    var createDeliveryJournalRecord = function (fieldValues) {
        var recordWrapper = new dao_1.RecordWrapper(deliveryJournal_1.DeliveryJournalTransactionType);
        recordWrapper.create(fieldValues, false, false);
        return recordWrapper;
    };
    exports.createDeliveryJournalRecord = createDeliveryJournalRecord;
});
