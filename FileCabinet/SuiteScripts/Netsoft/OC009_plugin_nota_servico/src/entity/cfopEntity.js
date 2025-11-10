/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cfopDAO", "../types/transaction"], function (require, exports, cfopDAO_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCfopCodeByCfopId = exports.getDefaultCfopByAddress = exports.getAllCfopsSorted = exports.getSuggestedCfopCode = exports.getDefaultCfop = exports.getSuggestedCfopFromIntrastateCfop = exports.getCfopByCode = exports.isOutgoingCfop = exports.isIncomingCfop = exports.isInternationalCfop = exports.isInterstateCfop = exports.isIntrastateCfop = exports.CFOPTransactionDestination = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var DEFAULT_INTERNATIONAL_PURCHASE_CFOP_CODE = "3.949";
    var DEFAULT_INTERNATIONAL_SALE_CFOP_CODE = "7.949";
    // Stryker restore all
    var CFOPTransactionDestination;
    (function (CFOPTransactionDestination) {
        CFOPTransactionDestination["Intrastate"] = "Intrastate";
        CFOPTransactionDestination["Interstate"] = "Interstate";
        CFOPTransactionDestination["International"] = "International";
    })(CFOPTransactionDestination = exports.CFOPTransactionDestination || (exports.CFOPTransactionDestination = {}));
    function isIntrastateCfop(cfopCode) {
        if (!cfopCode)
            return false;
        return cfopCode.indexOf("1.") > -1 || cfopCode.indexOf("5.") > -1;
    }
    exports.isIntrastateCfop = isIntrastateCfop;
    function isInterstateCfop(cfopCode) {
        if (!cfopCode)
            return false;
        return cfopCode.indexOf("2.") > -1 || cfopCode.indexOf("6.") > -1;
    }
    exports.isInterstateCfop = isInterstateCfop;
    function isInternationalCfop(cfopCode) {
        if (!cfopCode)
            return false;
        return cfopCode.indexOf("3.") > -1 || cfopCode.indexOf("7.") > -1;
    }
    exports.isInternationalCfop = isInternationalCfop;
    function isIncomingCfop(cfopCode) {
        if (!cfopCode)
            return false;
        return cfopCode.indexOf("1.") > -1 || cfopCode.indexOf("2.") > -1 || cfopCode.indexOf("3.") > -1;
    }
    exports.isIncomingCfop = isIncomingCfop;
    function isOutgoingCfop(cfopCode) {
        if (!cfopCode)
            return false;
        return cfopCode.indexOf("5.") > -1 || cfopCode.indexOf("6.") > -1 || cfopCode.indexOf("7.") > -1;
    }
    exports.isOutgoingCfop = isOutgoingCfop;
    var getCfopByCode = function (code) {
        if (!code)
            return null;
        return (0, cfopDAO_1.queryCfopByCode)(code);
    };
    exports.getCfopByCode = getCfopByCode;
    function getSuggestedCfopFromIntrastateCfop(intrastateCfop, transactionDestination) {
        if (!intrastateCfop)
            return null;
        if (!transactionDestination)
            return null;
        var suggestedCfop;
        var suggestedCfopCode = (0, exports.getSuggestedCfopCode)(intrastateCfop, transactionDestination);
        suggestedCfop = (0, exports.getCfopByCode)(suggestedCfopCode);
        if (!suggestedCfop) {
            suggestedCfop = (0, exports.getDefaultCfop)(intrastateCfop, transactionDestination);
        }
        return suggestedCfop;
    }
    exports.getSuggestedCfopFromIntrastateCfop = getSuggestedCfopFromIntrastateCfop;
    var getDefaultCfop = function (intrastateCfop, transactionDestination) {
        if (!intrastateCfop)
            return null;
        if (!transactionDestination)
            return null;
        var defaultCfop = null;
        if (transactionDestination === CFOPTransactionDestination.International) {
            var defaultCfopCode = isIncomingCfop(intrastateCfop) ? DEFAULT_INTERNATIONAL_PURCHASE_CFOP_CODE : DEFAULT_INTERNATIONAL_SALE_CFOP_CODE;
            defaultCfop = (0, exports.getCfopByCode)(defaultCfopCode);
        }
        return defaultCfop;
    };
    exports.getDefaultCfop = getDefaultCfop;
    var getSuggestedCfopCode = function (sourceCfopCode, transactionDestination) {
        if (!sourceCfopCode)
            return null;
        if (!transactionDestination)
            return null;
        var suggestedCfopCode = null;
        var cfopMinorCode = sourceCfopCode.substring(2, 6);
        switch (transactionDestination) {
            case CFOPTransactionDestination.Intrastate:
                suggestedCfopCode = isIncomingCfop(sourceCfopCode) ? "1.".concat(cfopMinorCode) : "5.".concat(cfopMinorCode);
                break;
            case CFOPTransactionDestination.Interstate:
                suggestedCfopCode = isIncomingCfop(sourceCfopCode) ? "2.".concat(cfopMinorCode) : "6.".concat(cfopMinorCode);
                break;
            case CFOPTransactionDestination.International:
                suggestedCfopCode = isIncomingCfop(sourceCfopCode) ? "3.".concat(cfopMinorCode) : "7.".concat(cfopMinorCode);
                break;
        }
        return suggestedCfopCode;
    };
    exports.getSuggestedCfopCode = getSuggestedCfopCode;
    var getAllCfopsSorted = function () {
        var result = (0, cfopDAO_1.queryAllCfops)();
        if (result) {
            result.sort(function (a, b) {
                if (a.name < b.name)
                    return -1;
                if (a.name > b.name)
                    return 1;
                return 0;
            });
        }
        return result;
    };
    exports.getAllCfopsSorted = getAllCfopsSorted;
    var getDefaultCfopByAddress = function (address) {
        var isIncoming = transaction_1.TransactionDirection.Incoming === address.transactionDirection;
        if (address.entityState == address.subsidiaryState) {
            return isIncoming ? address.incomingIntrastateCfop : address.outgoingIntrastateCfop;
        }
        if (address.entityState == "EX" && address.entityCity == "Exterior - EX") {
            return isIncoming ? address.incomingInternationalCfop : address.outgoingInternationalCfop;
        }
        return isIncoming ? address.incomingInterstateCfop : address.outgoingInterstateCfop;
    };
    exports.getDefaultCfopByAddress = getDefaultCfopByAddress;
    var getCfopCodeByCfopId = function (cfopId) {
        if (!cfopId)
            return null;
        return (0, cfopDAO_1.queryCfopCodeByCfopId)(cfopId);
    };
    exports.getCfopCodeByCfopId = getCfopCodeByCfopId;
});
