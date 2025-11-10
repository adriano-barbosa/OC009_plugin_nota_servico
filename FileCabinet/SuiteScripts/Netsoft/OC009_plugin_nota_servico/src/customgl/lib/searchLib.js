/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
function nlapiSearchRecordBrl(type, id, filters, columns) {
    return nlapiSearchRecord(type, id, filters, columns) || [];
}
