/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "N/url", "N/log", "../../entity/invoiceEntity"], function (require, exports, url, log, invoiceEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        try {
            var body = JSON.parse(context.request.body);
            var transformedRecordId = (0, invoiceEntity_1.transformInvoice)(body);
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
