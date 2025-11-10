/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "../dao/scriptDAO"], function (require, exports, log, scriptDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getScriptDeploymentConcurrencyLimit = exports.addScriptDeployment = void 0;
    function addScriptDeployment(scriptId, transactionScriptId, deploymentId) {
        if ((0, scriptDAO_1.scriptDeploymentExists)(deploymentId)) {
            log.audit("Deployment Creation skipped", "The deployment with scriptid customdeploy".concat(deploymentId, " already exits"));
            return;
        }
        (0, scriptDAO_1.createScriptDeployment)(scriptId, transactionScriptId, deploymentId);
    }
    exports.addScriptDeployment = addScriptDeployment;
    function getScriptDeploymentConcurrencyLimit(scriptDeploymentId) {
        return (0, scriptDAO_1.queryScriptDeploymentConcurrencyLimit)(scriptDeploymentId);
    }
    exports.getScriptDeploymentConcurrencyLimit = getScriptDeploymentConcurrencyLimit;
});
