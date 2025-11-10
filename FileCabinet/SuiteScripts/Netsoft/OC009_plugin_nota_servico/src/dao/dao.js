/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/search", "N/query", "N/record"], function (require, exports, tslib_1, search, query, record) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.QueryWrapper = exports.SearchWrapper = exports.CustomListWrapper = exports.RecordWrapper = void 0;
    var RecordWrapper = /** @class */ (function () {
        function RecordWrapper(recordType) {
            this.recordType = recordType;
        }
        RecordWrapper.prototype.getRecordObj = function () {
            return this.recordObj;
        };
        RecordWrapper.prototype.create = function (fieldValues, isDynamic, saveRecord, defaultValues) {
            saveRecord = saveRecord !== null && saveRecord !== void 0 ? saveRecord : true;
            if (defaultValues) {
                this.recordObj = record.create({
                    type: this.recordType,
                    isDynamic: isDynamic !== null && isDynamic !== void 0 ? isDynamic : true,
                    defaultValues: defaultValues
                });
            }
            else {
                this.recordObj = record.create({
                    type: this.recordType,
                    isDynamic: isDynamic !== null && isDynamic !== void 0 ? isDynamic : true
                });
            }
            this.updateFields(fieldValues);
            if (saveRecord) {
                this.id = this.recordObj.save();
            }
        };
        RecordWrapper.prototype.load = function (id, isDynamic) {
            this.id = id;
            this.recordObj = record.load({
                type: this.recordType,
                id: id,
                isDynamic: isDynamic !== null && isDynamic !== void 0 ? isDynamic : true
            });
        };
        RecordWrapper.prototype.updateFields = function (fieldValues, saveRecord) {
            if (this.recordObj) {
                for (var _i = 0, fieldValues_1 = fieldValues; _i < fieldValues_1.length; _i++) {
                    var fieldValue = fieldValues_1[_i];
                    this.recordObj.setValue({
                        fieldId: fieldValue.id,
                        value: fieldValue.value
                    });
                }
            }
            if (saveRecord) {
                this.id = this.save();
            }
        };
        RecordWrapper.prototype.updateSublistFields = function (sublistFieldValues, sublist, saveRecord) {
            var _this = this;
            if (this.recordObj) {
                sublistFieldValues.forEach(function (sublistFieldValue) {
                    _this.recordObj.setSublistValue({
                        sublistId: sublist,
                        fieldId: sublistFieldValue.id,
                        line: sublistFieldValue.line,
                        value: sublistFieldValue.value
                    });
                });
            }
            if (saveRecord) {
                this.id = this.save();
            }
        };
        RecordWrapper.prototype.save = function () {
            if (this.recordObj) {
                this.id = this.recordObj.save();
                return this.id;
            }
            return null;
        };
        RecordWrapper.prototype.submitFields = function (id, fieldValues) {
            var values = {};
            fieldValues.forEach(function (pair) {
                values[pair.id] = pair.value;
            });
            return record.submitFields({
                type: this.recordType,
                id: id,
                values: values
            });
        };
        RecordWrapper.prototype.delete = function (id) {
            record.delete({
                type: this.recordType,
                id: id
            });
        };
        RecordWrapper.prototype.copy = function (id, fieldValues, isDynamic, saveRecord) {
            saveRecord = saveRecord !== null && saveRecord !== void 0 ? saveRecord : true;
            this.recordObj = record.copy({
                type: this.recordType,
                id: id,
                isDynamic: isDynamic
            });
            if (fieldValues) {
                this.updateFields(fieldValues);
            }
            if (saveRecord) {
                this.id = this.recordObj.save();
            }
        };
        return RecordWrapper;
    }());
    exports.RecordWrapper = RecordWrapper;
    var CustomListWrapper = /** @class */ (function () {
        function CustomListWrapper(customList) {
            this.customList = customList;
        }
        CustomListWrapper.prototype.getCustomListOptionId = function (scriptId) {
            if (!scriptId)
                return null;
            var queryWrapper = new QueryWrapper();
            var sqlQuery = "\n            SELECT id\n            FROM ".concat(this.customList, "\n            WHERE UPPER(scriptid) = UPPER('").concat(scriptId, "')");
            var results = queryWrapper.runSuiteQL(sqlQuery);
            if (results && results.length > 0) {
                return results[0].id;
            }
            return null;
        };
        CustomListWrapper.prototype.getCustomListOptionScriptId = function (id) {
            if (!id)
                return null;
            var queryWrapper = new QueryWrapper();
            var sqlQuery = "\n            SELECT scriptid\n            FROM ".concat(this.customList, "\n            WHERE id = ").concat(id);
            var results = queryWrapper.runSuiteQL(sqlQuery);
            if (results && results.length > 0) {
                return results[0].scriptid;
            }
            return null;
        };
        CustomListWrapper.prototype.getCustomListExternalIdMapping = function () {
            var queryWrapper = new QueryWrapper();
            var sqlQuery = "\n            SELECT id, scriptid\n            FROM ".concat(this.customList, "\n        ");
            var results = queryWrapper.runSuiteQL(sqlQuery);
            return results.reduce(function (previous, current) {
                var _a;
                return tslib_1.__assign(tslib_1.__assign({}, previous), (_a = {}, _a[current.id] = current.scriptid, _a));
            }, {});
        };
        CustomListWrapper.prototype.getCustomListById = function (id) {
            if (!id)
                return null;
            var customList = null;
            var queryWrapper = new QueryWrapper();
            var sqlQuery = "\n            SELECT id, scriptid, name\n            FROM ".concat(this.customList, "\n            WHERE id = ").concat(id);
            var results = queryWrapper.runSuiteQL(sqlQuery);
            if (results && results.length > 0) {
                customList = {
                    id: results[0].id,
                    scriptId: results[0].scriptid,
                    name: results[0].name
                };
            }
            return customList;
        };
        CustomListWrapper.prototype.getCustomListByScriptId = function (scriptId) {
            if (!scriptId)
                return null;
            var customList = null;
            var queryWrapper = new QueryWrapper();
            var sqlQuery = "\n            SELECT id, scriptid, name\n            FROM ".concat(this.customList, "\n            WHERE scriptid = '").concat(scriptId, "'");
            var results = queryWrapper.runSuiteQL(sqlQuery);
            if (results && results.length > 0) {
                customList = {
                    id: results[0].id,
                    scriptId: results[0].scriptid,
                    name: results[0].name
                };
            }
            return customList;
        };
        return CustomListWrapper;
    }());
    exports.CustomListWrapper = CustomListWrapper;
    var SearchWrapper = /** @class */ (function () {
        function SearchWrapper(recordType) {
            this.recordType = recordType;
        }
        SearchWrapper.prototype.searchPaged = function (filters, columns) {
            var searchObj = search.create({
                type: this.recordType,
                filters: filters,
                columns: columns
            });
            var searchRes = [];
            var pagedData = searchObj.runPaged({ pageSize: 1000 });
            pagedData.pageRanges.forEach(function (pageRange) {
                var page = pagedData.fetch({ index: pageRange.index });
                searchRes = searchRes.concat(page.data);
            });
            return searchRes;
        };
        SearchWrapper.prototype.runSearch = function (filters, columns) {
            var searchObj = search.create({
                type: this.recordType,
                filters: filters,
                columns: columns
            });
            return searchObj.run().getRange({
                start: 0,
                end: 1000
            });
        };
        SearchWrapper.prototype.runSearchByPage = function (page, pageSize, filters, columns) {
            if (pageSize === void 0) { pageSize = 100; }
            var searchObj = search.create({
                type: this.recordType,
                filters: filters,
                columns: columns
            });
            var pages = searchObj.runPaged({ pageSize: pageSize });
            var searchRes = [];
            pages.pageRanges.forEach(function (pageRange) {
                if (pageRange.index === page) {
                    var pagedData = pages.fetch({ index: pageRange.index });
                    searchRes = pagedData.data;
                }
            });
            return {
                total: pages.count,
                result: searchRes
            };
        };
        SearchWrapper.prototype.lookupFields = function (id, columns) {
            var lookup = search.lookupFields({
                type: this.recordType,
                id: id,
                columns: columns
            });
            var values = {};
            if (lookup && Object.keys(lookup).length > 0) {
                for (var field in lookup) {
                    values[field] = lookup[field];
                    if (typeof lookup[field] !== "string" && typeof lookup[field] !== "number" && typeof lookup[field] !== "boolean") {
                        values[field] = lookup[field][0];
                    }
                }
                return values;
            }
            return null;
        };
        return SearchWrapper;
    }());
    exports.SearchWrapper = SearchWrapper;
    var QueryWrapper = /** @class */ (function () {
        function QueryWrapper(recordType) {
            if (recordType) {
                this.query = query.create({
                    type: recordType
                });
            }
        }
        QueryWrapper.prototype.run = function (condition, columns) {
            if (columns) {
                this.query.columns = columns;
            }
            if (condition) {
                this.query.condition = condition;
            }
            var suiteQLQuery = this.query.run();
            return suiteQLQuery.asMappedResults();
        };
        QueryWrapper.prototype.runPaged = function (condition, columns, pageSize) {
            if (pageSize === void 0) { pageSize = 1000; }
            if (columns) {
                this.query.columns = columns;
            }
            if (condition) {
                this.query.condition = condition;
            }
            var suiteQLQuery = this.query.toSuiteQL();
            var pagedResult = suiteQLQuery.runPaged({
                pageSize: pageSize
            });
            this.pagedResult = pagedResult;
        };
        QueryWrapper.prototype.getPageRange = function (pageIndex) {
            var hasNext = false;
            var data = [];
            if (this.pagedResult.pageRanges && this.pagedResult.pageRanges.length > 0) {
                var currentPage = this.pagedResult.fetch({ index: pageIndex });
                var currentPagedData = currentPage.data;
                data = currentPagedData.asMappedResults();
                hasNext = !currentPage.isLast;
            }
            return { hasNext: hasNext, data: data };
        };
        QueryWrapper.prototype.runSuiteQL = function (sqlQuery, params) {
            var results = query.runSuiteQL({
                query: sqlQuery,
                params: params || []
            });
            return results.asMappedResults();
        };
        QueryWrapper.prototype.runSuiteQLPaged = function (sqlQuery, pageSize) {
            if (pageSize === void 0) { pageSize = 1000; }
            var results = query.runSuiteQLPaged({
                query: sqlQuery,
                pageSize: pageSize
            });
            var data = [];
            results.pageRanges.forEach(function (page) {
                var fetchResult = results.fetch({ index: page.index });
                data = tslib_1.__spreadArray(tslib_1.__spreadArray([], data, true), fetchResult.data.asMappedResults(), true);
            });
            return data;
        };
        return QueryWrapper;
    }());
    exports.QueryWrapper = QueryWrapper;
});
