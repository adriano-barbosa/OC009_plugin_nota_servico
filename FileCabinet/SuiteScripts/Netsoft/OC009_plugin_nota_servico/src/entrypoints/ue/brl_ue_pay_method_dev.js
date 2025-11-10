/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../translator/translator", "../../const/translationKeys", "../installation/data/paymentMethods", "../../entity/paymentMethodEntity", "../../types/paymentMethod"], function (require, exports, translator_1, translationKeys_1, paymentMethods_1, paymentMethodEntity_1, paymentMethod_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateStandardPaymentMethod = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.DELETE) {
            (0, exports.validateStandardPaymentMethod)(context);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    var validateStandardPaymentMethod = function (context) {
        var paymentMethod = (0, paymentMethodEntity_1.getPaymentMethodById)(context.newRecord.getValue(paymentMethod_1.PaymentMethodFields.Id));
        if (paymentMethod) {
            var isStandard = false;
            for (var _i = 0, PaymentMethods_1 = paymentMethods_1.PaymentMethods; _i < PaymentMethods_1.length; _i++) {
                var method = PaymentMethods_1[_i];
                if (method.externalId == paymentMethod.externalId) {
                    isStandard = true;
                    break;
                }
            }
            if (isStandard) {
                var methodName = paymentMethod.name;
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_PAYMENT_METHOD_DELETE_ERROR_MSG, [methodName]);
            }
        }
    };
    exports.validateStandardPaymentMethod = validateStandardPaymentMethod;
});
