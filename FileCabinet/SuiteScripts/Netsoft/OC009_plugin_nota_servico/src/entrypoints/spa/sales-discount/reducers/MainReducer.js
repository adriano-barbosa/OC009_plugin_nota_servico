/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "n/ui/classes/app/Reducer"], function (require, exports, tslib_1, Reducer_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MainReducer = void 0;
    Reducer_1 = tslib_1.__importDefault(Reducer_1);
    exports.MainReducer = Reducer_1.default.create({
        name: "MainReducer",
        initialState: {},
        Action: {}
    });
});
