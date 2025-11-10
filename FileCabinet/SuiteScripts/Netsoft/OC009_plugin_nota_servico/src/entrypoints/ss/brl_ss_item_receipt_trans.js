/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "N/url", "N/log", "../../entity/itemReceiptEntity"], function (require, exports, url, log, itemReceiptEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        try {
            var body = JSON.parse(context.request.body);
            var transformedRecordId = (0, itemReceiptEntity_1.transformItemReceipt)(body);
            var transformedRecordUrl = url.resolveRecord({
                recordType: body.targetRecordType,
                recordId: transformedRecordId,
                isEditMode: true,
                params: { whence: "" }
            });
            context.response.write(transformedRecordUrl);
        }
        catch (err) {
            log.error("Error occurred during transformation", err);
            throw err;
        }
    }
    exports.onRequest = onRequest;
});
