/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 */
define(["require", "exports", "N/file", "N/render", "./objectLib", "../entity/folderEntity", "./customDataSourceDataLib"], function (require, exports, file, render, objectLib_1, folderEntity_1, customDataSourceDataLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.generateBankSlipFileName = exports.getTemplateUtils = exports.loadBankSlipTemplateById = exports.generateInstallmentBankSlip = void 0;
    function generateInstallmentBankSlip(dataSource, bankSlipTemplateFile, templateUtils) {
        dataSource = (0, objectLib_1.replaceAmpersand)(dataSource);
        var renderer = render.create();
        renderer.templateContent = bankSlipTemplateFile.getContents();
        addDataSourceObjectToRender(renderer, dataSource, "transaction");
        addDataSourceObjectToRender(renderer, dataSource, "customer");
        addDataSourceObjectToRender(renderer, dataSource, "subsidiary");
        addDataSourceObjectToRender(renderer, dataSource, "bank");
        addDataSourceObjectToRender(renderer, dataSource, "bankingInformation");
        addDataSourceObjectToRender(renderer, dataSource, "installment");
        addDataSourceObjectToRender(renderer, dataSource, "bankSlipPluginData");
        renderer.addCustomDataSource({
            format: render.DataSource.OBJECT,
            alias: "templateUtils",
            data: templateUtils
        });
        var pdfFile = renderer.renderAsPdf();
        pdfFile.folder = dataSource.bank.bankSlipsFolderId || folderEntity_1.USER_DOCUMENTS_FOLDER_ID;
        pdfFile.name = generateBankSlipFileName(dataSource.transaction.id, dataSource.installment.installmentNumber);
        return pdfFile.save();
    }
    exports.generateInstallmentBankSlip = generateInstallmentBankSlip;
    function loadBankSlipTemplateById(bankSlipTemplateId) {
        return file.load(bankSlipTemplateId);
    }
    exports.loadBankSlipTemplateById = loadBankSlipTemplateById;
    var getTemplateUtils = function () {
        return {
            fonts: (0, customDataSourceDataLib_1.getFontsData)()
        };
    };
    exports.getTemplateUtils = getTemplateUtils;
    function addDataSourceObjectToRender(renderer, dataSource, dataSourceKey) {
        renderer.addCustomDataSource({
            format: render.DataSource.OBJECT,
            alias: dataSourceKey,
            data: dataSource[dataSourceKey]
        });
    }
    function generateBankSlipFileName(transactionId, installmentNumber) {
        return "".concat(transactionId, "_").concat(installmentNumber, "_BoletoBancario.pdf");
    }
    exports.generateBankSlipFileName = generateBankSlipFileName;
});
