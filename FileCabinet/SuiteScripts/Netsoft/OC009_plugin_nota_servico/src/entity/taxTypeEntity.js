/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/taxTypeDAO"], function (require, exports, taxTypeDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTaxTypeParameters = void 0;
    function getTaxTypeParameters(taxTypeIds) {
        if (!taxTypeIds || taxTypeIds.length == 0)
            return null;
        return (0, taxTypeDAO_1.searchTaxTypeParameters)(taxTypeIds);
    }
    exports.getTaxTypeParameters = getTaxTypeParameters;
});
