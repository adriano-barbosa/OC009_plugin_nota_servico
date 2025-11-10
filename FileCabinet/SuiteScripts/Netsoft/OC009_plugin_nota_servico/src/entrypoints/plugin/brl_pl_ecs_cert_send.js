/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.x
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "N/log", "../../const/translationKeys", "../../lib/eiStatusUpdateAPILib", "../../translator/translator", "../../const/constants", "../../entity/transactionEntity", "../../lib/ecsAPILib", "../../error/customError"], function (require, exports, log, translationKeys_1, eiStatusUpdateAPILib_1, translator_1, constants_1, transactionEntity_1, ecsAPILib_1, customError_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.send = void 0;
    function send(plugInContext) {
        var xmlContent = plugInContext.eInvoiceContent;
        var transactionId = plugInContext.transaction.id;
        var transactionType = plugInContext.transaction.tranType;
        var subsidiary = plugInContext.transaction.subsidiary;
        var category = (0, transactionEntity_1.getTransactionEDocumentCategory)(transactionId).categoryId;
        var sendResult = buildResult(plugInContext);
        try {
            var eiTemplate = { value: "", text: "" };
            if (plugInContext.eiTemplate == null) {
                var template = (0, transactionEntity_1.getTransactionEITemplate)(transactionId);
                eiTemplate.value = template === null || template === void 0 ? void 0 : template.id;
                eiTemplate.text = template === null || template === void 0 ? void 0 : template.name;
            }
            else {
                eiTemplate.value = plugInContext.eiTemplate.id;
                eiTemplate.text = plugInContext.eiTemplate.name;
            }
            if (!eiTemplate.value) {
                throw new customError_1.CustomError("EDOCUMENT_TEMPLATE_NOT_SET", (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_PL_SEND_CERTIFY_EDOC_TEMPLATE_NOT_SET_ERROR_MSG));
            }
            var apiContext = {
                category: category,
                eiContent: xmlContent,
                recordId: transactionId,
                recordType: transactionType,
                subsidiaryId: subsidiary,
                eiTemplateId: eiTemplate.value.toString(),
                eiTemplateName: eiTemplate.text.toString()
            };
            var apiResult = (0, ecsAPILib_1.externalSendDocument)(apiContext);
            log.debug("ECS API Call result", JSON.stringify(apiResult));
            if (apiResult.success) {
                sendResult.success = true;
                sendResult.message = apiResult.message;
                sendResult.eiStatus["details"] = sendResult.message;
                sendResult.eiStatus["eventType"] = eiStatusUpdateAPILib_1.EIStatusEnum.CERTIFICATION_IN_PROGRESS;
                sendResult.eiStatus["eDocStatus"] = eiStatusUpdateAPILib_1.EIStatusEnum.CERTIFICATION_IN_PROGRESS;
            }
            else {
                throw new customError_1.CustomError("MESSAGE_QUEUE_ITEM_NOT_CREATED", apiResult.message);
            }
        }
        catch (err) {
            handleError(err, sendResult);
        }
        return sendResult;
    }
    exports.send = send;
    function buildResult(plugInContext) {
        var result = {
            success: false,
            message: "",
            eiStatus: {
                transactionId: plugInContext.transaction.id,
                transactionType: plugInContext.transaction.tranType,
                entity: plugInContext.customer.id,
                owner: plugInContext.sender.id,
                eDocStatus: "",
                eventType: "",
                details: "",
                isUpdateFields: "true",
                extraFieldsForUpdate: {},
                bundleId: constants_1.Constants.SUITEAPP_ID,
                bundleName: constants_1.Constants.SUITEAPP_NAME
            }
        };
        return result;
    }
    function handleError(err, sendResult) {
        switch (err.name) {
            case "MESSAGE_QUEUE_ITEM_NOT_CREATED":
            case "EDOCUMENT_TEMPLATE_NOT_SET":
                sendResult.message = err.message;
                break;
            default:
                log.error("An error has occurred when trying to add the E-Document Certification Request", err);
                sendResult.message = "Unknow error occurred";
                break;
        }
        sendResult.success = false;
        sendResult.eiStatus["details"] = sendResult.message;
        sendResult.eiStatus["eventType"] = eiStatusUpdateAPILib_1.EIStatusEnum.CERTIFICATION_FAILED;
        sendResult.eiStatus["eDocStatus"] = eiStatusUpdateAPILib_1.EIStatusEnum.CERTIFICATION_FAILED;
    }
});
