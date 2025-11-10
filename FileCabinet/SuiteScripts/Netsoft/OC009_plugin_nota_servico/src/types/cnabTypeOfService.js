/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabTypeOfServiceFields = exports.CnabTypeOfServiceTable = exports.CnabTypeOfServiceRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabTypeOfServiceRecordType = "customrecord_brl_cnab_service_type";
    exports.CnabTypeOfServiceTable = "customrecord_brl_cnab_service_type";
    // Stryker restore all
    var CnabTypeOfServiceFields;
    (function (CnabTypeOfServiceFields) {
        CnabTypeOfServiceFields["Id"] = "id";
        CnabTypeOfServiceFields["Name"] = "name";
        CnabTypeOfServiceFields["Code"] = "custrecord_brl_csvctp_t_code";
        CnabTypeOfServiceFields["Description"] = "custrecord_brl_csvctp_ta_description";
        CnabTypeOfServiceFields["Bank"] = "custrecord_brl_csvctp_m_bank";
        CnabTypeOfServiceFields["StandardRecord"] = "custrecord_brl_csvctp_f_std_record";
        CnabTypeOfServiceFields["ExternalId"] = "externalid";
    })(CnabTypeOfServiceFields = exports.CnabTypeOfServiceFields || (exports.CnabTypeOfServiceFields = {}));
});
