/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.OtherSublistFieldFields = exports.CustomFieldFilterCompareType = exports.CustomFieldFilter = exports.CustomFieldFilterRecordType = exports.CustomFieldTable = exports.OtherSublistFieldRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.OtherSublistFieldRecordType = "othersublistfield";
    exports.CustomFieldTable = "customfield";
    exports.CustomFieldFilterRecordType = "customfieldfilter";
    // Stryker restore all
    var CustomFieldFilter;
    (function (CustomFieldFilter) {
        CustomFieldFilter["FieldFilter"] = "fldfilter";
        CustomFieldFilter["CompareType"] = "fldfiltercomparetype";
        CustomFieldFilter["CompareField"] = "fldcomparefield";
    })(CustomFieldFilter = exports.CustomFieldFilter || (exports.CustomFieldFilter = {}));
    var CustomFieldFilterCompareType;
    (function (CustomFieldFilterCompareType) {
        CustomFieldFilterCompareType["Equal"] = "EQ";
    })(CustomFieldFilterCompareType = exports.CustomFieldFilterCompareType || (exports.CustomFieldFilterCompareType = {}));
    var OtherSublistFieldFields;
    (function (OtherSublistFieldFields) {
        OtherSublistFieldFields["InternalId"] = "internalid";
        OtherSublistFieldFields["Label"] = "label";
        OtherSublistFieldFields["RecordType"] = "rectype";
        OtherSublistFieldFields["ScriptId"] = "scriptid";
        OtherSublistFieldFields["FieldType"] = "fieldtype";
        OtherSublistFieldFields["SelectRecordType"] = "selectrecordtype";
        OtherSublistFieldFields["ApplicationId"] = "package";
        OtherSublistFieldFields["DisplayType"] = "displaytype";
    })(OtherSublistFieldFields = exports.OtherSublistFieldFields || (exports.OtherSublistFieldFields = {}));
});
