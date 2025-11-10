/**
 * Copyright (c) 2020, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.removeEmptyStrings = exports.removeDuplicates = exports.splitStringIntoChunks = exports.getUniqueValues = exports.mergeStringArrays = exports.getObjectValues = exports.convertArrayItemsToJsonString = exports.removeObjectByKey = exports.findObjectByKey = void 0;
    function findObjectByKey(array, key, value) {
        if (array == null)
            return null;
        for (var _i = 0, array_1 = array; _i < array_1.length; _i++) {
            var item = array_1[_i];
            if (item[key] === value) {
                return item;
            }
        }
        return null;
    }
    exports.findObjectByKey = findObjectByKey;
    function removeObjectByKey(array, key, value) {
        if (array == null)
            return null;
        for (var i = 0; i < array.length; i++) {
            if (array[i][key] === value) {
                array.splice(i, 1);
                return i;
            }
        }
        return null;
    }
    exports.removeObjectByKey = removeObjectByKey;
    function convertArrayItemsToJsonString(array) {
        if (array === null)
            return null;
        return array.map(function (item) { return JSON.stringify(item); });
    }
    exports.convertArrayItemsToJsonString = convertArrayItemsToJsonString;
    function getObjectValues(obj) {
        return Object.keys(obj).map(function (key) { return obj[key]; });
    }
    exports.getObjectValues = getObjectValues;
    function mergeStringArrays(sourceArray, targetArray) {
        if (sourceArray && targetArray) {
            sourceArray.forEach(function (fromItem) {
                if (!targetArray.some(function (toItem) { return toItem == fromItem; })) {
                    targetArray.push(fromItem);
                }
            });
        }
    }
    exports.mergeStringArrays = mergeStringArrays;
    function getUniqueValues(array, fieldName) {
        var fieldArray = array.map(function (i) { return i[fieldName]; });
        return fieldArray.filter(function (field, index, self) { return self.indexOf(field) === index; });
    }
    exports.getUniqueValues = getUniqueValues;
    function splitStringIntoChunks(str, chunkSize) {
        if (chunkSize < 1)
            return [];
        var result = [];
        for (var i = 0; i < str.length; i += chunkSize) {
            result.push(str.substring(i, i + chunkSize));
        }
        return result;
    }
    exports.splitStringIntoChunks = splitStringIntoChunks;
    function removeDuplicates(array) {
        if (array == null)
            return [];
        return array.filter(function (value, index, self) { return self.indexOf(value) === index; });
    }
    exports.removeDuplicates = removeDuplicates;
    function removeEmptyStrings(array) {
        if (array == null)
            return [];
        return array.filter(function (item) { return item !== ""; });
    }
    exports.removeEmptyStrings = removeEmptyStrings;
});
