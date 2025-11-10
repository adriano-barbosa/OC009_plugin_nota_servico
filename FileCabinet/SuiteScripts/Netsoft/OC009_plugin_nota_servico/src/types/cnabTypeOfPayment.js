/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.cnabTypeOfPaymentCode = exports.CnabTypeOfPaymentFields = exports.CnabTypeOfPaymentTable = exports.CnabTypeOfPaymentRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabTypeOfPaymentRecordType = "customrecord_brl_cnab_payment_type";
    exports.CnabTypeOfPaymentTable = "customrecord_brl_cnab_payment_type";
    // Stryker restore all
    var CnabTypeOfPaymentFields;
    (function (CnabTypeOfPaymentFields) {
        CnabTypeOfPaymentFields["Id"] = "id";
        CnabTypeOfPaymentFields["Name"] = "name";
        CnabTypeOfPaymentFields["Code"] = "custrecord_brl_cpmttp_t_code";
        CnabTypeOfPaymentFields["Description"] = "custrecord_brl_cpmttp_ta_description";
        CnabTypeOfPaymentFields["PaymentMethod"] = "custrecord_brl_cpmttp_l_pay_method";
        CnabTypeOfPaymentFields["Bank"] = "custrecord_brl_cpmttp_m_bank";
        CnabTypeOfPaymentFields["StandardRecord"] = "custrecord_brl_cpmttp_f_std_record";
        CnabTypeOfPaymentFields["ExternalId"] = "externalid";
    })(CnabTypeOfPaymentFields = exports.CnabTypeOfPaymentFields || (exports.CnabTypeOfPaymentFields = {}));
    exports.cnabTypeOfPaymentCode = {
        ORDEM_PAGAMENTO_DISPOSICAO: "10"
    };
});
