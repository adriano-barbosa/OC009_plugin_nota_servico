/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ImportDeclarationTypeFields = exports.ImportDeclarationTypeEnum = exports.ImportDeclarationTypeList = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ImportDeclarationTypeList = "customlist_brl_import_decl_type";
    var ImportDeclarationTypeEnum;
    (function (ImportDeclarationTypeEnum) {
        ImportDeclarationTypeEnum["DeclarationType"] = "BRL_IMP_DECL_TYPE_DECL_IMP";
        ImportDeclarationTypeEnum["SimpleDeclarationType"] = "BRL_IMP_DECL_TYPE_DECL_SIMPL_IMP";
        ImportDeclarationTypeEnum["SingleDeclarationType"] = "BRL_IMP_DECL_TYPE_DECL_UNIC_IMP";
    })(ImportDeclarationTypeEnum = exports.ImportDeclarationTypeEnum || (exports.ImportDeclarationTypeEnum = {}));
    var ImportDeclarationTypeFields;
    (function (ImportDeclarationTypeFields) {
        ImportDeclarationTypeFields["Id"] = "id";
        ImportDeclarationTypeFields["ScriptId"] = "scriptid";
        ImportDeclarationTypeFields["Name"] = "name";
    })(ImportDeclarationTypeFields = exports.ImportDeclarationTypeFields || (exports.ImportDeclarationTypeFields = {}));
});
