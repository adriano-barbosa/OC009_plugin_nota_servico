/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/bankSecurityTypeDAO"], function (require, exports, bankSecurityTypeDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getBankSecurityTypeAbbreviation = exports.getBankSecurityTypeById = void 0;
    var getBankSecurityTypeById = function (id) {
        return (0, bankSecurityTypeDAO_1.queryBankSecurityTypeById)(id);
    };
    exports.getBankSecurityTypeById = getBankSecurityTypeById;
    function getBankSecurityTypeAbbreviation(id) {
        var bankSecurityType = (0, bankSecurityTypeDAO_1.queryBankSecurityTypeById)(id);
        return bankSecurityType ? bankSecurityType.abbreviation : "";
    }
    exports.getBankSecurityTypeAbbreviation = getBankSecurityTypeAbbreviation;
});
