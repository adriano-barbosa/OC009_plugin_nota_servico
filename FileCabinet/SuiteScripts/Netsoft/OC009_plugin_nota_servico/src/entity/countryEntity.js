/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/countryDAO"], function (require, exports, countryDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCountryById = void 0;
    var getCountryById = function (id) {
        return (0, countryDAO_1.queryCountryById)(id);
    };
    exports.getCountryById = getCountryById;
});
