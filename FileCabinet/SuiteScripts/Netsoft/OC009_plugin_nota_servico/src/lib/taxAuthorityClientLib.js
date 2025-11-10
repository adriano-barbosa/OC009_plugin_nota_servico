/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../entity/eDocumentCategoryEntity", "../dao/transactionDAO", "N/log"], function (require, exports, eDocumentCategoryEntity_1, transactionDAO_1, log) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTaxAuthoritySeries = void 0;
    var getTaxAuthoritySeries = function (subsidiaryId, isServicesCategory) {
        try {
            var category = (0, eDocumentCategoryEntity_1.getInvoiceEDocumentCategoryExternalId)(isServicesCategory);
            if (category) {
                return (0, transactionDAO_1.listSeriesFromTaxAuthorityEcsAPI)({ subsidiaryId: subsidiaryId, category: category });
            }
        }
        catch (err) {
            log.error("Error ocurred on getTaxAuthoritySeries", err);
        }
    };
    exports.getTaxAuthoritySeries = getTaxAuthoritySeries;
});
