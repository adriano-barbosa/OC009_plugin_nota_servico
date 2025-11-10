/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/subsidiaryDAO", "../lib/clientCacheLib", "../lib/formatLib"], function (require, exports, subsidiaryDAO_1, clientCacheLib_1, formatLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isSubsidiaryTaxRegistrationExempt = exports.getSubsidiaryCurrency = exports.getSubsidiaryById = exports.getActiveAndNoEliminationSubsidiaries = exports.getSubsidiariesDataEcsMonitor = exports.getSubsidiaryHasInventoryAdjustmentAccount = exports.getSubsidiaryName = exports.getActiveSubsidiaries = exports.getFederalTaxRegistrationBySubsidiaryId = void 0;
    var subsidiaryTaxRegistrationExemptCache = new clientCacheLib_1.ClientCache();
    function getFederalTaxRegistrationBySubsidiaryId(subsidiaryId) {
        if (subsidiaryId == null)
            return null;
        return (0, subsidiaryDAO_1.queryFederalTaxRegistrationBySubsidiaryId)(subsidiaryId);
    }
    exports.getFederalTaxRegistrationBySubsidiaryId = getFederalTaxRegistrationBySubsidiaryId;
    function getActiveSubsidiaries() {
        return (0, subsidiaryDAO_1.queryActiveSubsidiaries)();
    }
    exports.getActiveSubsidiaries = getActiveSubsidiaries;
    function getSubsidiaryName(subsidiaryId) {
        if (subsidiaryId == null)
            return null;
        return (0, subsidiaryDAO_1.querySubsidiaryName)(subsidiaryId);
    }
    exports.getSubsidiaryName = getSubsidiaryName;
    function getSubsidiaryHasInventoryAdjustmentAccount(subsidiaryId) {
        if (subsidiaryId == null)
            return null;
        return (0, subsidiaryDAO_1.querySubsidiaryHasInventoryAdjustmentAccount)(subsidiaryId);
    }
    exports.getSubsidiaryHasInventoryAdjustmentAccount = getSubsidiaryHasInventoryAdjustmentAccount;
    var getSubsidiariesDataEcsMonitor = function (subsidiaries) {
        if (!subsidiaries || subsidiaries.length === 0)
            return [];
        return (0, subsidiaryDAO_1.querySubsidiariesDataEcsMonitor)(subsidiaries);
    };
    exports.getSubsidiariesDataEcsMonitor = getSubsidiariesDataEcsMonitor;
    var getActiveAndNoEliminationSubsidiaries = function (subsidiaries) {
        return (0, subsidiaryDAO_1.queryActiveAndNoEliminationSubsidiaries)(subsidiaries);
    };
    exports.getActiveAndNoEliminationSubsidiaries = getActiveAndNoEliminationSubsidiaries;
    var getSubsidiaryById = function (subsidiaryId) {
        return (0, subsidiaryDAO_1.querySubsidiaryById)(subsidiaryId);
    };
    exports.getSubsidiaryById = getSubsidiaryById;
    var getSubsidiaryCurrency = function (subsidiaryId) {
        return (0, subsidiaryDAO_1.querySubsidiaryCurrency)(subsidiaryId);
    };
    exports.getSubsidiaryCurrency = getSubsidiaryCurrency;
    var isSubsidiaryTaxRegistrationExempt = function (subsidiaryId, transactionDate) {
        var transactionISODate = (0, formatLib_1.formatDateToISODate)(transactionDate);
        var subsidiaryTaxRegistration = subsidiaryTaxRegistrationExemptCache.get({
            key: "".concat(subsidiaryId.toString(), "-").concat(transactionISODate),
            loader: function () { return (0, subsidiaryDAO_1.querySubsidiaryTaxRegistration)(subsidiaryId, transactionISODate); }
        });
        return subsidiaryTaxRegistration.isTaxExempt;
    };
    exports.isSubsidiaryTaxRegistrationExempt = isSubsidiaryTaxRegistrationExempt;
});
