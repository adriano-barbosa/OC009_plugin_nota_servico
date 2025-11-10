/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TypeOfPaymentInformationOptions = exports.TypeOfPaymentInformationFields = exports.TypeOfPaymentInformationList = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.TypeOfPaymentInformationList = "customlist_brl_type_of_payment_info";
    var TypeOfPaymentInformationFields;
    (function (TypeOfPaymentInformationFields) {
        TypeOfPaymentInformationFields["Id"] = "id";
        TypeOfPaymentInformationFields["Name"] = "name";
        TypeOfPaymentInformationFields["ScriptId"] = "scriptid";
    })(TypeOfPaymentInformationFields = exports.TypeOfPaymentInformationFields || (exports.TypeOfPaymentInformationFields = {}));
    exports.TypeOfPaymentInformationOptions = {
        ContaCorrente: "TYPE_OF_PAYMENT_INFO_CONTA_CORRENTE",
        ContaPoupanca: "TYPE_OF_PAYMENT_INFO_CONTA_POUPANCA",
        Pix: "TYPE_OF_PAYMENT_INFO_CHAVE_PIX"
    };
});
// Stryker restore all
