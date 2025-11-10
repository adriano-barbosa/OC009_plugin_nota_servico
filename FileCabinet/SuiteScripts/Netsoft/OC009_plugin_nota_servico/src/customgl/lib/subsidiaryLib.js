/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
/**
 * Get the subsidiary data related to the given id
 * @param subsidiaryId {string}  internal id of the subsidiary
 * @returns {object} Subsidiary data
 */
function getSubsidiary(subsidiaryId) {
    var subsidiary = {
        id: Number(subsidiaryId),
        name: null,
        cancellationAccount: null
    };
    var subsidiarySearch = nlapiSearchRecordBrl(Records.Subsidiary, null, [new nlobjSearchFilter(SubsidiaryFields.InternalId, null, Operators.AnyOf, subsidiaryId)], [new nlobjSearchColumn(SubsidiaryFields.Name), new nlobjSearchColumn(SubsidiaryFields.CancellationAccount)]);
    if (subsidiarySearch && subsidiarySearch.length > 0) {
        subsidiary.name = subsidiarySearch[0].getValue(SubsidiaryFields.Name);
        subsidiary.cancellationAccount = subsidiarySearch[0].getValue(SubsidiaryFields.CancellationAccount);
    }
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    nlapiLogExecution("DEBUG", "subsidiary", JSON.stringify(subsidiary));
    return subsidiary;
}
