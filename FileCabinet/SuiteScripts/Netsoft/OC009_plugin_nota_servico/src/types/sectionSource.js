/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SectionSourceTypeEnum = void 0;
    var SectionSourceTypeEnum;
    (function (SectionSourceTypeEnum) {
        SectionSourceTypeEnum[SectionSourceTypeEnum["HeaderTrailer"] = 1] = "HeaderTrailer";
        SectionSourceTypeEnum[SectionSourceTypeEnum["Data"] = 2] = "Data";
    })(SectionSourceTypeEnum = exports.SectionSourceTypeEnum || (exports.SectionSourceTypeEnum = {}));
});
