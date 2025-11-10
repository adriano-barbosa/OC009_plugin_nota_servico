/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EDOC_NUMBER_VOIDING_EVENTS = void 0;
    var EDOC_NUMBER_VOIDING_EVENTS;
    (function (EDOC_NUMBER_VOIDING_EVENTS) {
        EDOC_NUMBER_VOIDING_EVENTS["SEARCH_STARTED"] = "searchStarted";
        EDOC_NUMBER_VOIDING_EVENTS["SEARCH_FINISHED"] = "searchFinished";
        EDOC_NUMBER_VOIDING_EVENTS["CLEAR_NUMBERS_GRID"] = "clearNumbersGrid";
        EDOC_NUMBER_VOIDING_EVENTS["SET_JUSTIFICATION"] = "setJustification";
        EDOC_NUMBER_VOIDING_EVENTS["ROW_SELECTION_CHANGED"] = "rowSelectionChanged";
        EDOC_NUMBER_VOIDING_EVENTS["VOID_NUMBERS"] = "voidNumbers";
    })(EDOC_NUMBER_VOIDING_EVENTS = exports.EDOC_NUMBER_VOIDING_EVENTS || (exports.EDOC_NUMBER_VOIDING_EVENTS = {}));
});
