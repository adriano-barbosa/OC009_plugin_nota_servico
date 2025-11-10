/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/otherSublistFieldDAO", "../const/constants", "../lib/arrayLib"], function (require, exports, otherSublistFieldDAO_1, constants_1, arrayLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getOtherSublistFieldsIds = exports.createOtherSublistFields = void 0;
    function createOtherSublistFields(otherSublistFields) {
        var existingOtherSublistFieldsIds = (0, exports.getOtherSublistFieldsIds)(otherSublistFields.map(function (field) { return "".concat(constants_1.Constants.CUSTOM_RECORD_PREFIX).concat(field.scriptId).toUpperCase(); }));
        otherSublistFields.forEach(function (otherSublistField) {
            var existingField = (0, arrayLib_1.findObjectByKey)(existingOtherSublistFieldsIds, "scriptId", "".concat(constants_1.Constants.CUSTOM_RECORD_PREFIX).concat(otherSublistField.scriptId).toUpperCase());
            if (!existingField) {
                (0, otherSublistFieldDAO_1.createOtherSublistField)(otherSublistField);
            }
            else {
                (0, otherSublistFieldDAO_1.updateOtherSublistField)(otherSublistField, existingField.id);
            }
        });
    }
    exports.createOtherSublistFields = createOtherSublistFields;
    var getOtherSublistFieldsIds = function (scriptIds) {
        return (0, otherSublistFieldDAO_1.queryOtherSublistFieldsIds)(scriptIds);
    };
    exports.getOtherSublistFieldsIds = getOtherSublistFieldsIds;
});
