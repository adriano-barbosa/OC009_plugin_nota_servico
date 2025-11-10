/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope SameAccount
 */
define(["require", "exports", "N/runtime"], function (require, exports, NRuntime) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Runtime = void 0;
    var Runtime = /** @class */ (function () {
        function Runtime() {
        }
        Runtime.getLanguage = function () {
            return NRuntime.getCurrentUser().getPreference({ name: "LANGUAGE" });
        };
        Runtime.isOW = function () {
            return NRuntime.isFeatureInEffect({ feature: "subsidiaries" });
        };
        Runtime.isMultiBook = function () {
            return NRuntime.isFeatureInEffect({ feature: "multibook" });
        };
        Runtime.isMultiCurrency = function () {
            return NRuntime.isFeatureInEffect({ feature: "multicurrency" });
        };
        Runtime.isNumberedInventoryManagementEnabled = function () {
            return NRuntime.isFeatureInEffect({ feature: "advbinseriallotmgmt" });
        };
        Runtime.isSerializedInventoryEnabled = function () {
            return NRuntime.isFeatureInEffect({ feature: "serializedinventory" });
        };
        Runtime.isLotTrackingEnabled = function () {
            return NRuntime.isFeatureInEffect({ feature: "lotnumberedinventory" });
        };
        Runtime.isInventoryStatusEnabled = function () {
            return NRuntime.isFeatureInEffect({ feature: "inventorystatus" });
        };
        Runtime.isCustomRecords = function () {
            return NRuntime.isFeatureInEffect({ feature: "customrecords" });
        };
        Runtime.isMultiLanguage = function () {
            return NRuntime.isFeatureInEffect({ feature: "multilanguage" });
        };
        Runtime.isMultipleCalendars = function () {
            return NRuntime.isFeatureInEffect({ feature: "multiplecalendars" });
        };
        Runtime.isLocationEnabled = function () {
            return NRuntime.isFeatureInEffect({ feature: "locations" });
        };
        Runtime.isBinManagementEnabled = function () {
            return NRuntime.isFeatureInEffect({ feature: "binmanagement" });
        };
        Runtime.isAdministrator = function () {
            return NRuntime.getCurrentUser().roleId.toLowerCase() === "administrator";
        };
        Runtime.isEmployeeCenter = function () {
            return NRuntime.getCurrentUser().roleCenter === "EMPLOYEE";
        };
        Runtime.isCustomerCenter = function () {
            return NRuntime.getCurrentUser().roleCenter === "CUSTOMER";
        };
        Runtime.isVendorCenter = function () {
            return NRuntime.getCurrentUser().roleCenter === "VENDOR";
        };
        Runtime.getCurrentUser = function () {
            return NRuntime.getCurrentUser();
        };
        Runtime.getCurrentScript = function () {
            return NRuntime.getCurrentScript();
        };
        Runtime.getRemainingUsage = function () {
            return this.getCurrentScript().getRemainingUsage();
        };
        Runtime.getCurrentUserID = function () {
            return NRuntime.getCurrentUser().id;
        };
        Runtime.getAccountingContext = function () {
            return Runtime.getCurrentUser().getPreference({ name: "ACCOUNTING_CONTEXT" });
        };
        Runtime.getNumberFormatEnum = function () {
            return this.getCurrentUser().getPreference({ name: "NUMBERFORMAT" });
        };
        Runtime.getDecimalSeparator = function () {
            var numFormatEnum = Number(this.getNumberFormatEnum());
            switch (numFormatEnum) {
                case 1:
                case 3:
                case 5: {
                    return ",";
                }
                default: {
                    return ".";
                }
            }
        };
        Runtime.getThousandsSeparator = function () {
            var numFormatEnum = Number(this.getNumberFormatEnum());
            switch (numFormatEnum) {
                case 0: {
                    return ",";
                }
                case 1: {
                    return ".";
                }
                case 4:
                case 5: {
                    return "٬";
                }
                default: {
                    return " ";
                }
            }
        };
        Runtime.getNegativeNumberFormatEnum = function () {
            return this.getCurrentUser().getPreference({ name: "NEGATIVE_NUMBER_FORMAT" });
        };
        Runtime.getCurrentSubsidiaryID = function () {
            return NRuntime.getCurrentUser().subsidiary;
        };
        Runtime.getCurrentRoleID = function () {
            return NRuntime.getCurrentUser().role;
        };
        Runtime.getColorTheme = function () {
            return this.getCurrentUser().getPreference({ name: "COLORTHEME" });
        };
        Runtime.getExecutionContext = function () {
            return NRuntime.executionContext;
        };
        Runtime.getParameter = function (options) {
            return NRuntime.getCurrentScript().getParameter(options);
        };
        return Runtime;
    }());
    exports.Runtime = Runtime;
});
