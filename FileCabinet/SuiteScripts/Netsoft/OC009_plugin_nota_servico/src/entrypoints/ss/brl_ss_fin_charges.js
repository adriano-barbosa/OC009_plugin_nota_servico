/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "../spa/constants", "../../entity/fineInterestCreationRequestEntity"], function (require, exports, constants_1, fineInterestCreationRequestEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        var body = JSON.parse(context.request.body);
        if (body.endpoint === constants_1.FIN_CHARGE_ENDPOINTS.CREATE_REQUEST) {
            var params = body.params.options;
            var requestId = (0, fineInterestCreationRequestEntity_1.createFineInterestCreationRequestRecord)(params);
            context.response.write(JSON.stringify({ id: requestId }));
        }
        return null;
    }
    exports.onRequest = onRequest;
});
