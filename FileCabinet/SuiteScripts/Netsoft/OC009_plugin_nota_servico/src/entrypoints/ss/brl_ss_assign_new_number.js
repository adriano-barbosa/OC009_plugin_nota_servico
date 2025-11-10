/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "N/log", "../../entity/transactionEntity"], function (require, exports, log, transactionEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        try {
            var body = JSON.parse(context.request.body);
            var transactionId = body.transactionId, seriesId = body.seriesId, transactionType = body.transactionType, currentNumber = body.currentNumber;
            (0, transactionEntity_1.assignNewNumber)(transactionId, seriesId, currentNumber, transactionType);
            context.response.write(JSON.stringify({ success: true }));
        }
        catch (err) {
            log.error("Error occurred during assign new number", err);
            throw err;
        }
    }
    exports.onRequest = onRequest;
});
