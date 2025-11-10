/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "../spa/constants", "../../entity/salesDiscountCreationRequestEntity", "../../entity/installmentEntity"], function (require, exports, constants_1, salesDiscountCreationRequestEntity_1, installmentEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        var body = JSON.parse(context.request.body);
        if (body.endpoint === constants_1.SALES_DISCOUNT_ENDPOINTS.CREATE_REQUEST) {
            var params = body.params;
            var requestId = (0, salesDiscountCreationRequestEntity_1.addSalesDiscountRequestData)(params);
            context.response.write(JSON.stringify({ id: requestId }));
        }
        if (body.endpoint === constants_1.SALES_DISCOUNT_ENDPOINTS.INSTALLMENTS) {
            var params = body.params;
            var installments = (0, installmentEntity_1.getSalesDiscountInstallments)(params);
            context.response.write(JSON.stringify(installments));
        }
        return null;
    }
    exports.onRequest = onRequest;
});
