/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "../../entity/cfopEntity"], function (require, exports, cfopEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        var params = JSON.parse(context.request.body);
        context.response.write(JSON.stringify({
            code: (0, cfopEntity_1.getCfopCodeByCfopId)(params.id)
        }));
    }
    exports.onRequest = onRequest;
});
