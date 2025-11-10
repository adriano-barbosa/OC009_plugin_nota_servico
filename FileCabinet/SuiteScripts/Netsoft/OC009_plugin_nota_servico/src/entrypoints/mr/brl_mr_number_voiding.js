/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType MapReduceScript
 */
define(["require", "exports", "N/log", "N/render", "../../entrypoints/plugin/brl_pl_custom_data_source", "../../entity/numberVoidingRequestEntity", "../../entity/numberVoidingProcessEntity", "../../dao/scheduledScriptInstanceDAO", "../../entity/eDocumentTemplateEntity", "../../lib/ecsAPILib", "../../lib/xmlLib", "../../error/customError", "../../translator/translator", "../../const/translationKeys", "../../dao/eDocumentCategoryDAO", "../../types/eDocumentCategory", "../../types/numberVoidingProcess", "../../types/voidingRequestStatus", "../../lib/logUtilsLib"], function (require, exports, log, render, brl_pl_custom_data_source, numberVoidingRequestEntity_1, numberVoidingProcessEntity_1, scheduledScriptInstanceDAO_1, eDocumentTemplateEntity_1, ecsAPILib_1, xmlLib_1, customError_1, translator_1, translationKeys_1, eDocumentCategoryDAO_1, eDocumentCategory_1, numberVoidingProcess_1, voidingRequestStatus_1, logUtilsLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.summarize = exports.reduce = exports.map = exports.getInputData = void 0;
    function getInputData(_context) {
        var inputData = [];
        try {
            inputData = (0, numberVoidingRequestEntity_1.getPendingNumberVoidingRequests)();
        }
        catch (error) {
            log.error("Error on getInputData stage", error);
        }
        return inputData;
    }
    exports.getInputData = getInputData;
    function map(context) {
        try {
            var pendingRequest_1 = JSON.parse(context.value);
            pendingRequest_1.numbers.forEach(function (number) {
                context.write("".concat(pendingRequest_1.id, "-").concat(number.number), {
                    subsidiary: pendingRequest_1.subsidiary,
                    transaction: number.transaction,
                    eDocumentNumber: number.number,
                    justification: number.justification || "",
                    eDocumentSeries: pendingRequest_1.eDocumentSeries,
                    numberVoidingRequest: pendingRequest_1.id
                });
            });
            (0, numberVoidingRequestEntity_1.updateNumberVoidingRequestWithStatus)(pendingRequest_1.id, voidingRequestStatus_1.VoidingRequestStatusValues.Processing);
        }
        catch (error) {
            log.error("Error on map stage", error);
        }
    }
    exports.map = map;
    function reduce(context) {
        var numberVoiding = JSON.parse(context.values[0]);
        try {
            var numberVoidingProcessId = (0, numberVoidingProcessEntity_1.createNumberVoidingProcess)(numberVoiding);
            createEDocumentCertificationRequest(numberVoiding, numberVoidingProcessId.toString());
        }
        catch (error) {
            log.error("Error on reduce stage", error);
            var statusDetails = error.name === "NUMBER_VOIDING_EDOC_TEMPLATE_NOT_SET" ? error.message : "";
            (0, numberVoidingRequestEntity_1.updateNumberVoidingRequestWithStatus)(numberVoiding.numberVoidingRequest, voidingRequestStatus_1.VoidingRequestStatusValues.Failed, statusDetails);
        }
    }
    exports.reduce = reduce;
    var summarize = function (_summary) {
        var numberVoidingRequestPending = (0, numberVoidingRequestEntity_1.getPendingNumberVoidingRequests)();
        if (numberVoidingRequestPending.length > 0) {
            (0, scheduledScriptInstanceDAO_1.queueMapReduce)(numberVoidingRequestEntity_1.NumberVoidingRequestScriptId, numberVoidingRequestEntity_1.NumberVoidingRequestDeploymentId);
        }
    };
    exports.summarize = summarize;
    function createEDocumentCertificationRequest(numberVoiding, numberVoidingId) {
        var numberVoidingEDocTemplateData = (0, eDocumentTemplateEntity_1.getNumberVoidingEDocTemplate)(numberVoiding.subsidiary);
        if (!numberVoidingEDocTemplateData) {
            throw new customError_1.CustomError("NUMBER_VOIDING_EDOC_TEMPLATE_NOT_SET", (0, translator_1.translate)(translationKeys_1.TranslationKeys.NUMBER_VOIDING_EDOC_TEMPLATE_NOT_SET_ERROR_MSG));
        }
        var dataSource = brl_pl_custom_data_source.inject({
            transactionRecord: {
                id: numberVoidingId,
                type: numberVoidingProcess_1.NumberVoidingProcessRecordType
            }
        });
        var xmlTemplate = renderXMLTemplate(numberVoidingEDocTemplateData.content, dataSource);
        var signedXmlTemplate = signXMLTemplate(xmlTemplate, numberVoiding);
        (0, logUtilsLib_1.logLargeText)(signedXmlTemplate, logUtilsLib_1.LogType.Debug, "Number voiding signedXmlTemplate");
        (0, ecsAPILib_1.externalSendDocument)({
            category: (0, eDocumentCategoryDAO_1.queryEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods).id,
            eiContent: signedXmlTemplate,
            eiTemplateId: numberVoidingEDocTemplateData.id.toString(),
            eiTemplateName: numberVoidingEDocTemplateData.name,
            recordId: numberVoidingId.toString(),
            recordType: numberVoidingProcess_1.NumberVoidingProcessRecordType,
            subsidiaryId: numberVoiding.subsidiary.toString()
        });
    }
    function renderXMLTemplate(xmlTemplate, dataSource) {
        var renderFile = render.create();
        renderFile.templateContent = xmlTemplate;
        dataSource.customDataSources.forEach(function (customDataSource) {
            renderFile.addCustomDataSource({
                alias: customDataSource.alias,
                format: customDataSource.format,
                data: customDataSource.data
            });
        });
        return renderFile.renderAsString();
    }
    function signXMLTemplate(xmlTemplate, numberVoiding) {
        var unsignedString = (0, xmlLib_1.removeEmptySpacesBetweenTags)((0, xmlLib_1.removeLineBreaks)(xmlTemplate));
        var signedDocument = (0, ecsAPILib_1.externalSignDocument)({ subsidiaryId: numberVoiding.subsidiary.toString(), unsignedString: unsignedString });
        return signedDocument.signedString;
    }
});
