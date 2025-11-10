/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "../../lib/ecsAPILib"], function (require, exports, ecsAPILib) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        var body = JSON.parse(context.request.body);
        if ((body === null || body === void 0 ? void 0 : body.functionName) && body.apiContext) {
            context.response.write(JSON.stringify(ecsAPILib[body.functionName](body.apiContext)));
        }
        return null;
    }
    exports.onRequest = onRequest;
});
