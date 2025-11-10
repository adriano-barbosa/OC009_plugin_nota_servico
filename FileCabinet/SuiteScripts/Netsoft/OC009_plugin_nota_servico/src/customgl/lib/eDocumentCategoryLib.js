/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
function getEDocumentCategoryExternalId(transactionRecord) {
    var eDocumentCategoryId = transactionRecord.getFieldValue(TransactionFields.EDocumentCategory);
    if (!eDocumentCategoryId)
        return null;
    var eDocumentCategoryExternalId = null;
    var eDocumentCategorySearch = nlapiSearchRecordBrl(Records.EDocumentCategory, null, [new nlobjSearchFilter(EDocumentCategoryFields.InternalId, null, Operators.AnyOf, [eDocumentCategoryId])], [new nlobjSearchColumn(EDocumentCategoryFields.ExternalId)]);
    for (var _i = 0, eDocumentCategorySearch_1 = eDocumentCategorySearch; _i < eDocumentCategorySearch_1.length; _i++) {
        var item = eDocumentCategorySearch_1[_i];
        eDocumentCategoryExternalId = item.getValue(EDocumentCategoryFields.ExternalId);
    }
    return eDocumentCategoryExternalId;
}
