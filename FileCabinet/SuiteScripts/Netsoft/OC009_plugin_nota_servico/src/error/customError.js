/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CustomError = void 0;
    var CustomError = /** @class */ (function () {
        function CustomError(name, message) {
            this.name = name;
            this.message = message;
        }
        return CustomError;
    }());
    exports.CustomError = CustomError;
});
