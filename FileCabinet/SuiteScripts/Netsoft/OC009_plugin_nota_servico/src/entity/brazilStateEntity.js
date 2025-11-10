/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/brazilStateDAO"], function (require, exports, brazilStateDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getStates = exports.getStateName = void 0;
    function getStateName(stateId) {
        if (stateId == null)
            return null;
        return (0, brazilStateDAO_1.queryStateName)(stateId);
    }
    exports.getStateName = getStateName;
    function getStates() {
        return (0, brazilStateDAO_1.queryStates)();
    }
    exports.getStates = getStates;
});
