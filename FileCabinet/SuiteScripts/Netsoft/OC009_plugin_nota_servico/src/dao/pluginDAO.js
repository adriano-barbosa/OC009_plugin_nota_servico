/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/plugin", "./scriptDAO", "./fileDAO", "../lib/requireLib"], function (require, exports, plugin, scriptDAO_1, fileDAO_1, requireLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPluginImplementationWithoutPluginType = exports.getPluginImplementation = exports.findImplementations = void 0;
    /**
     * Get all implementations of a custom plugin type
     * @param pluginType- Plugin Type Id
     * @return string[] An array containing a list of custom plug-in implementation script IDs
     */
    function findImplementations(pluginType) {
        if (!pluginType)
            return null;
        return plugin.findImplementations({
            type: pluginType,
            includeDefault: false
        });
    }
    exports.findImplementations = findImplementations;
    /**
     * Get an instance of plugin implementation
     * @param pluginType - Tax Authority Plugin Type Id
     * @param pluginImplId - Tax Authority Plugin Type Implementation Id
     * @return Instantiates an implementation of the custom plugin type
     */
    function getPluginImplementation(pluginType, pluginImplId) {
        if (!pluginType || !pluginImplId)
            return null;
        return plugin.loadImplementation({
            type: pluginType,
            implementation: pluginImplId
        });
    }
    exports.getPluginImplementation = getPluginImplementation;
    var getPluginImplementationWithoutPluginType = function (pluginImplId) {
        if (!pluginImplId)
            return null;
        var scriptFileId = (0, scriptDAO_1.getScriptFileIdByScriptId)(pluginImplId);
        if (!scriptFileId)
            return null;
        var filePath = (0, fileDAO_1.getFilePathFromId)(scriptFileId);
        if (!filePath)
            return null;
        return (0, requireLib_1.getScriptModule)(filePath);
    };
    exports.getPluginImplementationWithoutPluginType = getPluginImplementationWithoutPluginType;
});
