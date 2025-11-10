/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabCentralClearingHouseFields = exports.CnabCentralClearingHouseTable = exports.CnabCentralClearingHouseRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabCentralClearingHouseRecordType = "customrecord_brl_cnab_cent_clear_house";
    exports.CnabCentralClearingHouseTable = "customrecord_brl_cnab_cent_clear_house";
    // Stryker restore all
    var CnabCentralClearingHouseFields;
    (function (CnabCentralClearingHouseFields) {
        CnabCentralClearingHouseFields["Id"] = "id";
        CnabCentralClearingHouseFields["Name"] = "name";
        CnabCentralClearingHouseFields["Code"] = "custrecord_brl_ctclhs_t_code";
        CnabCentralClearingHouseFields["Description"] = "custrecord_brl_ctclhs_ta_description";
        CnabCentralClearingHouseFields["Bank"] = "custrecord_brl_ctclhs_m_bank";
        CnabCentralClearingHouseFields["StandardRecord"] = "custrecord_brl_ctclhs_f_std_record";
        CnabCentralClearingHouseFields["ExternalId"] = "externalid";
    })(CnabCentralClearingHouseFields = exports.CnabCentralClearingHouseFields || (exports.CnabCentralClearingHouseFields = {}));
});
