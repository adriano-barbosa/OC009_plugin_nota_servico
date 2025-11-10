/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSummaryOutputValueByKey = void 0;
    var getSummaryOutputValueByKey = function (output, key) {
        var value = null;
        output.iterator().each(function (iterationKey, iterationValue) {
            if (iterationKey === key) {
                value = iterationValue !== "null" ? iterationValue : null;
                return false;
            }
            return true;
        });
        return value;
    };
    exports.getSummaryOutputValueByKey = getSummaryOutputValueByKey;
});
