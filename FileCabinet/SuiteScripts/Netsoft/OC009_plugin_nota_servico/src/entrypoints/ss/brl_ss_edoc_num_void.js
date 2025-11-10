/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "../../entity/transactionEntity", "../../entity/numberVoidingRequestEntity", "../../dao/scheduledScriptInstanceDAO", "../spa/constants", "../../lib/taxAuthorityLib"], function (require, exports, transactionEntity_1, numberVoidingRequestEntity_1, scheduledScriptInstanceDAO_1, constants_1, taxAuthorityLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        var body = JSON.parse(context.request.body);
        if (body.endpoint === constants_1.EDOC_NUMBER_VOIDING_ENDPOINTS.SERIES) {
            var subsidiary = body.params.subsidiary;
            var series = (0, taxAuthorityLib_1.getTaxAuthoritySeriesWithApi)(subsidiary, false) || [];
            context.response.write(JSON.stringify(series.map(function (item) {
                return {
                    id: item.id,
                    name: item.series
                };
            })));
        }
        if (body.endpoint === constants_1.EDOC_NUMBER_VOIDING_ENDPOINTS.NUMBERS_TO_VOID) {
            var params = body.params;
            var numbersToVoid = (0, transactionEntity_1.getTransactionEDocNumbersToVoid)(params);
            context.response.write(JSON.stringify(numbersToVoid));
        }
        if (body.endpoint === constants_1.EDOC_NUMBER_VOIDING_ENDPOINTS.VOID_NUMBERS) {
            var params = body.params;
            var requestId = (0, numberVoidingRequestEntity_1.createNumberVoidingRequest)(params);
            (0, scheduledScriptInstanceDAO_1.queueMapReduce)(numberVoidingRequestEntity_1.NumberVoidingRequestScriptId, numberVoidingRequestEntity_1.NumberVoidingRequestDeploymentId);
            context.response.write(JSON.stringify({ id: requestId }));
        }
    }
    exports.onRequest = onRequest;
});
