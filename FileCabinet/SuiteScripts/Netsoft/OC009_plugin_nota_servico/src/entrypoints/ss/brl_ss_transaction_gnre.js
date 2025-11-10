/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "N/log", "../plugin/brl_pl_custom_data_source", "N/render", "../../lib/ecsAPILib", "../../lib/xmlLib", "../../translator/translator", "../../const/translationKeys", "../../entity/eDocumentTemplateEntity", "../../lib/logUtilsLib", "../../entity/eDocumentCategoryEntity"], function (require, exports, log, brl_pl_custom_data_source, render, ecsAPILib_1, xmlLib_1, translator_1, translationKeys_1, eDocumentTemplateEntity_1, logUtilsLib_1, eDocumentCategoryEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.signXmlTemplate = exports.renderXmlTemplate = exports.onRequest = void 0;
    function onRequest(context) {
        try {
            var body = JSON.parse(context.request.body);
            var transactionId = body.sourceTransactionId;
            var subsidiaryId = body.subsidiaryId;
            var transactionType = body.transactionType;
            var dataSource = brl_pl_custom_data_source.inject({
                transactionRecord: {
                    id: transactionId,
                    type: body.targetRecordType
                }
            });
            var gnreEDocTemplateData = (0, eDocumentTemplateEntity_1.getGnreEDocTemplate)(subsidiaryId);
            var xmlTemplate = (0, exports.renderXmlTemplate)(gnreEDocTemplateData === null || gnreEDocTemplateData === void 0 ? void 0 : gnreEDocTemplateData.content, dataSource);
            var signedXmlTemplate = (0, exports.signXmlTemplate)(xmlTemplate, subsidiaryId.toString());
            (0, logUtilsLib_1.logLargeText)(JSON.stringify(signedXmlTemplate), logUtilsLib_1.LogType.Debug, "GNRE xml content to be sent to ECS");
            var sendDocumentResult = (0, ecsAPILib_1.externalSendDocument)({
                category: (0, eDocumentCategoryEntity_1.getGnreCategoryInternalId)(),
                eiContent: signedXmlTemplate,
                eiTemplateId: gnreEDocTemplateData === null || gnreEDocTemplateData === void 0 ? void 0 : gnreEDocTemplateData.id.toString(),
                eiTemplateName: gnreEDocTemplateData === null || gnreEDocTemplateData === void 0 ? void 0 : gnreEDocTemplateData.name,
                recordId: transactionId.toString(),
                recordType: transactionType,
                subsidiaryId: subsidiaryId.toString()
            });
            context.response.write(JSON.stringify(sendDocumentResult));
        }
        catch (err) {
            log.error("Error occurred during GNRE creation", err);
            context.response.write(JSON.stringify({
                success: false,
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SS_TRANSACTION_GNRE_UNEXPECTED_ERROR_MSG)
            }));
        }
    }
    exports.onRequest = onRequest;
    var renderXmlTemplate = function (xmlTemplate, dataSource) {
        if (!xmlTemplate)
            return null;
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
    };
    exports.renderXmlTemplate = renderXmlTemplate;
    var signXmlTemplate = function (xmlTemplate, subsidiaryId) {
        var unsignedString = (0, xmlLib_1.removeEmptySpacesBetweenTags)((0, xmlLib_1.removeLineBreaks)(xmlTemplate));
        var signedDocument = (0, ecsAPILib_1.externalSignDocument)({ subsidiaryId: subsidiaryId, unsignedString: unsignedString });
        return signedDocument.signedString;
    };
    exports.signXmlTemplate = signXmlTemplate;
});
