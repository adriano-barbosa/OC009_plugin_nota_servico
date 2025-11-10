/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/task", "N/file"], function (require, exports, task, file) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.checkTaskStatus = exports.queueMapReduceScript = exports.createTaskCsvImport = void 0;
    /**
     * Create a CSV Import Task
     * @param filePath - The path of CSV file
     * @param mappingId - The ID of Saved CSV Import
     */
    function createTaskCsvImport(filePath, mappingId) {
        var csvImport = task.create({
            taskType: task.TaskType.CSV_IMPORT,
            mappingId: mappingId,
            importFile: file.load(filePath)
        });
        return csvImport.submit();
    }
    exports.createTaskCsvImport = createTaskCsvImport;
    function queueMapReduceScript(scriptId, deploymentId, params) {
        var mrTask = task.create({
            taskType: task.TaskType.MAP_REDUCE,
            scriptId: scriptId,
            deploymentId: deploymentId,
            params: params
        });
        return mrTask.submit();
    }
    exports.queueMapReduceScript = queueMapReduceScript;
    /**
     * Check the status of a task
     * @param taskId - The Task ID
     */
    function checkTaskStatus(taskId) {
        return task.checkStatus({
            taskId: taskId
        }).status;
    }
    exports.checkTaskStatus = checkTaskStatus;
});
