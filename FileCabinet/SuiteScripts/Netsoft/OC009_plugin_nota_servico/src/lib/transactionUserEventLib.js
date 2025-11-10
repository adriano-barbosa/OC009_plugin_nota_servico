/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "N/runtime", "N/ui/serverWidget", "N/ui/serverWidget", "N/format", "../const/translationKeys", "../dao/transactionDAO", "../entity/paymentFileStatusEntity", "../entity/eDocumentCategoryEntity", "../entity/paymentMethodEntity", "../enum/certifiedEDocumentStatusEnum", "../runtime/runtime", "../translator/translator", "./eDocumentFormLib", "./formUtilsLib", "./barcodeNumberLib", "./transactionClientLib", "N/ui/message", "../entity/transactionEntity", "./transactionLib", "../dao/paymentFileStatusDAO", "../entity/fileEntity", "../const/constants", "../entity/typeOfPaymentInformationEntity", "./fieldUtilsLib", "../dao/dao", "./sleAPILib", "./sleAdditionalTaxDetailsLib", "./roundingLib", "../entity/termEntity", "../entity/taxCodeEntity", "../entity/cityEntity", "./taxAuthorityLib", "./centerLib", "../entity/installmentEntity", "../entity/itemEntity", "../entity/additionalInformationPresetEntity", "../entity/itemOriginEntity", "../entity/inventoryNumberEntity", "../dao/scheduledScriptInstanceDAO", "../entity/serialLotNumberUpdateRequestEntity", "../types/cnabDeliveryFile", "../types/installment", "../types/paymentMethod", "../types/address", "../types/cancellationJournal", "../types/city", "../types/cnabDeliveryFileStatus", "../types/entity", "../types/expenseReport", "../types/inventoryDetail", "../types/outboundDelivery", "../types/serialLotNumberUpdateRequest", "../types/vendorBill", "../types/vendorPrepayment", "../types/transaction", "../dao/outboundDeliveryDAO", "../types/inboundDelivery", "../dao/inboundDeliveryDAO", "../types/paymentFileStatus", "N/suiteAppInfo"], function (require, exports, log, runtime_1, serverWidget, serverWidget_1, format, translationKeys_1, transactionDAO_1, paymentFileStatusEntity_1, eDocumentCategoryEntity_1, paymentMethodEntity_1, certifiedEDocumentStatusEnum_1, runtime_2, translator_1, eDocumentFormLib_1, formUtilsLib_1, barcodeNumberLib_1, transactionClientLib_1, message, transactionEntity_1, transactionLib_1, paymentFileStatusDAO_1, fileEntity_1, constants_1, typeOfPaymentInformationEntity_1, fieldUtilsLib_1, dao_1, sleAPILib_1, sleAdditionalTaxDetailsLib_1, roundingLib_1, termEntity_1, taxCodeEntity_1, cityEntity_1, taxAuthorityLib_1, centerLib_1, installmentEntity_1, itemEntity_1, additionalInformationPresetEntity_1, itemOriginEntity_1, inventoryNumberEntity_1, scheduledScriptInstanceDAO_1, serialLotNumberUpdateRequestEntity_1, cnabDeliveryFile_1, installment_1, paymentMethod_1, address_1, cancellationJournal_1, city_1, cnabDeliveryFileStatus_1, entity_1, expenseReport_1, inventoryDetail_1, outboundDelivery_1, serialLotNumberUpdateRequest_1, vendorBill_1, vendorPrepayment_1, transaction_1, outboundDeliveryDAO_1, inboundDelivery_1, inboundDeliveryDAO_1, paymentFileStatus_1, suiteAppInfo) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setOriginCode = exports.scheduleInventoryNumbersUpdate = exports.getItemsSerialLoteNumber = exports.setInventoryDetailOriginCode = exports.hideOriginCodeOnExpenseList = exports.handleBisPaymentMethod = exports.disableBankingInformationField = exports.disableOriginCode = exports.setDefaultAdditionalInformation = exports.setDefaultPaymentFileStatusWhenEmpty = exports.clearTermField = exports.setCsrfIrrfPjWithheldValues = exports.setCityStateFieldValueWhenCSVImport = exports.createTransactionNatureField = exports.positionEDocumentCategoryField = exports.setPostIncomingEDocumentRecordValues = exports.formatDateFunction = exports.createPostIncomingEDocumentCustpages = exports.validatePostIncomingEDocumentFields = exports.setEDocFieldsWhenIsPostIncomingDocument = exports.validateAccessKeyDuplicity = exports.handleCnab240AccountFieldsStatus = exports.positionCnabPaymentFieldsInOrder = exports.setCnabPaymentFieldsDefaultValue = exports.getInventoryAdjustmentItemTransactionRecord = exports.getInventoryAdjustmentCreationDataFromTransaction = exports.setEDocumentNumberEmptyIfVoided = exports.showAssignNewNumberBanner = exports.addAssignNewNumberButton = exports.getTaxAuthoritySeriesData = exports.addPaymentFileStatusField = exports.setPaymentFileStatusValue = exports.showEditingWarning = exports.validateInstallmentSublist = exports.validateCertifiedTransactionEdit = exports.isUiOrCsvEditing = exports.isTransactionEditable = exports.setDefaultPaymentMethods = exports.getTransactionNatureField = exports.getTransactionNatureOptions = exports.createTransactionNatureCustPage = exports.showRpsFieldGroup = exports.createEDocumentCategoryCustPageField = void 0;
    var ASSIGN_NEW_NUMBER_BUTTON_ID = "custpage_brl_assign_new_number_btn";
    var createEDocumentCategoryCustPageField = function (context, isCashSale, addTaxExpenseUtility, addBillOfLading) {
        if (isCashSale === void 0) { isCashSale = false; }
        if (addTaxExpenseUtility === void 0) { addTaxExpenseUtility = false; }
        if (addBillOfLading === void 0) { addBillOfLading = false; }
        var nonBTAEDocumentCategories = isCashSale ? (0, eDocumentCategoryEntity_1.getCashSaleEDocumentCategories)() : (0, eDocumentCategoryEntity_1.getNonBTAEDocumentCategories)(addTaxExpenseUtility, addBillOfLading);
        var custPageContext = {
            fieldId: transaction_1.TransactionFields.EDocumentCategory,
            custPageId: transaction_1.TransactionCustpageFields.EDocumentCategory,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_EDOCUMENT_CATEGORY_HELP),
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_EDOCUMENT_CATEGORY_LABEL),
            fieldType: serverWidget.FieldType.SELECT,
            isMandatory: false,
            addBlankOption: true,
            replaceOptions: (0, eDocumentFormLib_1.getEDocumentCategoryOptions)(nonBTAEDocumentCategories)
        };
        (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, custPageContext);
    };
    exports.createEDocumentCategoryCustPageField = createEDocumentCategoryCustPageField;
    var showRpsFieldGroup = function (context) {
        if (context.type === context.UserEventType.VIEW) {
            var eDocumentCategoryId = (0, eDocumentFormLib_1.getEDocumentCategoryValue)(context.newRecord);
            if (eDocumentCategoryId) {
                var isServicesCategory = (0, eDocumentCategoryEntity_1.isEDocumentCategoryService)(eDocumentCategoryId);
                if (!isServicesCategory) {
                    return false;
                }
            }
        }
        return true;
    };
    exports.showRpsFieldGroup = showRpsFieldGroup;
    var createTransactionNatureCustPage = function (context, custpageId, options) {
        var creationContext = {
            fieldId: transaction_1.TransactionFields.TransactionNature,
            custPageId: custpageId,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_L_TRANSACTION_NATURE_HELP),
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_L_TRANSACTION_NATURE_LABEL),
            fieldType: serverWidget.FieldType.SELECT,
            isMandatory: false,
            addBlankOption: true,
            replaceOptions: options ? (0, exports.getTransactionNatureOptions)(options) : null
        };
        return (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, creationContext);
    };
    exports.createTransactionNatureCustPage = createTransactionNatureCustPage;
    var getTransactionNatureOptions = function (options) {
        return options === null || options === void 0 ? void 0 : options.map(function (option) { return ({ text: option.name, value: option.id }); });
    };
    exports.getTransactionNatureOptions = getTransactionNatureOptions;
    var getTransactionNatureField = function (context, options) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE && context.type !== context.UserEventType.VIEW) {
            return (0, exports.createTransactionNatureCustPage)(context, transaction_1.TransactionCustpageFields.TransactionNature, options);
        }
        (0, formUtilsLib_1.toggleCustBodyCustPageFieldVisibility)(context.form, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature);
        return context.form.getField({ id: transaction_1.TransactionFields.TransactionNature });
    };
    exports.getTransactionNatureField = getTransactionNatureField;
    var setDefaultPaymentMethods = function (currentRecord, transactionType) {
        var _a;
        var entityId = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Entity });
        var defaultPaymentMethod = (0, paymentMethodEntity_1.getDefaultPaymentMethod)(entityId, currentRecord.type);
        if (defaultPaymentMethod) {
            var lineCount = currentRecord.getLineCount(installment_1.InstallmentRecordType);
            for (var i = 0; i < lineCount; i++) {
                if (!currentRecord.getSublistValue(installment_1.InstallmentRecordType, installment_1.InstallmentFields.PaymentMethod, i)) {
                    currentRecord.setSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.PaymentMethod,
                        line: i,
                        value: defaultPaymentMethod.id
                    });
                    if ((0, transactionLib_1.hasPaymentFileStatus)(transactionType, defaultPaymentMethod.externalId)) {
                        currentRecord.setSublistValue({
                            sublistId: installment_1.InstallmentRecordType,
                            fieldId: installment_1.InstallmentFields.PaymentFileStatus,
                            line: i,
                            value: (_a = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.ReadyForGeneration)) === null || _a === void 0 ? void 0 : _a.id
                        });
                    }
                }
            }
        }
    };
    exports.setDefaultPaymentMethods = setDefaultPaymentMethods;
    var isTransactionEditable = function (statusId) {
        var eDocStatusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(statusId);
        return eDocStatusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted || eDocStatusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected;
    };
    exports.isTransactionEditable = isTransactionEditable;
    var isUiOrCsvEditing = function (type, userEventType) {
        return ((type === userEventType.EDIT &&
            (runtime_2.Runtime.getExecutionContext() == runtime_1.ContextType.CSV_IMPORT || runtime_2.Runtime.getExecutionContext() == runtime_1.ContextType.USER_INTERFACE)) ||
            (type === userEventType.XEDIT && runtime_2.Runtime.getExecutionContext() == runtime_1.ContextType.USER_INTERFACE));
    };
    exports.isUiOrCsvEditing = isUiOrCsvEditing;
    var validateCertifiedTransactionEdit = function (context) {
        if (!(0, exports.isUiOrCsvEditing)(context.type, context.UserEventType))
            return;
        var eDocStatus = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus }) ||
            context.oldRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if (eDocStatus && !(0, exports.isTransactionEditable)(eDocStatus)) {
            var eDocStatusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(eDocStatus);
            if ((0, transactionLib_1.canHaveCorrectionLetter)(eDocStatusScriptId, context.newRecord.type)) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_CORRECTION_LETTER_ERROR_MSG);
            }
            else {
                var transactionStatusName = (0, certifiedEDocumentStatusEnum_1.getCertifiedEDocumentStatusDescriptionMap)()[eDocStatusScriptId];
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_ERROR_MSG, [transactionStatusName.toLowerCase()]);
            }
        }
    };
    exports.validateCertifiedTransactionEdit = validateCertifiedTransactionEdit;
    var validateInstallmentSublist = function (currentRecord) {
        for (var i = 0; i < currentRecord.getLineCount(transaction_1.TransactionSublists.Installments); i++) {
            var currentPaymentMethodValue = currentRecord.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Installments,
                fieldId: installment_1.InstallmentFields.PaymentMethod,
                line: i
            });
            var currentBarcodeNumberValue = currentRecord.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Installments,
                fieldId: installment_1.InstallmentFields.BarcodeNumber,
                line: i
            });
            var currentPaymentMethod = (0, paymentMethodEntity_1.getPaymentMethodById)(currentPaymentMethodValue);
            if ((0, transactionClientLib_1.isPaymentMethodGivenType)(paymentMethod_1.PaymentMethodEnum.BankSlip, currentPaymentMethod)) {
                evaluateBarcodeNumber(currentBarcodeNumberValue, (0, barcodeNumberLib_1.isBarcodeNumberValid)(currentBarcodeNumberValue));
            }
            if ((0, transactionClientLib_1.isPaymentMethodGivenType)(paymentMethod_1.PaymentMethodEnum.TaxOrUtiliyBillWithBarcode, currentPaymentMethod)) {
                evaluateBarcodeNumber(currentBarcodeNumberValue, (0, barcodeNumberLib_1.isBarcodeValidForTaxOrUtilityBill)(currentBarcodeNumberValue));
            }
        }
    };
    exports.validateInstallmentSublist = validateInstallmentSublist;
    function evaluateBarcodeNumber(barcodeNumber, validation) {
        if (barcodeNumber === "") {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_BARCODE_MISSING_TITLE);
        }
        if (!validation.valid) {
            throw (0, translator_1.translate)(validation.errorMessageTranslationKey);
        }
    }
    var showEditingWarning = function (currentRecord, form, transactionType) {
        var eDocStatus = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if (eDocStatus && !(0, exports.isTransactionEditable)(eDocStatus)) {
            var transactionName = (0, transactionLib_1.getTransactionTypeDescription)(transactionType);
            var eDocStatusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(eDocStatus);
            var transactionStatusName = (0, certifiedEDocumentStatusEnum_1.getCertifiedEDocumentStatusDescriptionMap)()[eDocStatusScriptId];
            if ((0, transactionLib_1.canHaveCorrectionLetter)(eDocStatusScriptId, transactionType)) {
                form.addPageInitMessage({
                    type: message.Type.WARNING,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_CORRECTION_LETTER_WARN_TITLE, [transactionName]),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_CORRECTION_LETTER_WARN_MSG)
                });
            }
            else {
                form.addPageInitMessage({
                    type: message.Type.WARNING,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_WARN_TITLE, [transactionName]),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_WARN_MSG, [transactionStatusName.toLowerCase()])
                });
            }
        }
    };
    exports.showEditingWarning = showEditingWarning;
    var setPaymentFileStatusValue = function (context, deliveryFileStatusMapping, line) {
        var installmentSubList = context.form.getSublist({
            id: installment_1.InstallmentsSublistId
        });
        var deliveryFileId = Number(installmentSubList.getSublistValue({
            id: installment_1.InstallmentFields.CnabDeliveryFile,
            line: line
        }));
        var paymentFileStatusId = Number(installmentSubList.getSublistValue({
            id: installment_1.InstallmentFields.PaymentFileStatus,
            line: line
        }));
        var paymentFileStatus = (0, paymentFileStatusEntity_1.getPaymentFileStatusById)(paymentFileStatusId);
        var cnabDeliveryFileStatus = deliveryFileStatusMapping[deliveryFileId];
        if (deliveryFileId &&
            cnabDeliveryFileStatus &&
            (paymentFileStatus === null || paymentFileStatus === void 0 ? void 0 : paymentFileStatus.scriptId) === paymentFileStatus_1.PaymentFileStatusValues.Generated &&
            (cnabDeliveryFileStatus === null || cnabDeliveryFileStatus === void 0 ? void 0 : cnabDeliveryFileStatus.scriptId) !== cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.RemovingInstallmentsFromDeliveryFile &&
            (cnabDeliveryFileStatus === null || cnabDeliveryFileStatus === void 0 ? void 0 : cnabDeliveryFileStatus.scriptId) !== cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.ReadyToBeGeneratedAgain) {
            installmentSubList.setSublistValue({
                id: installment_1.InstallmentFields.PaymentFileStatusCustPage,
                line: line,
                value: cnabDeliveryFileStatus ? cnabDeliveryFileStatus.name : null
            });
        }
        else {
            installmentSubList.setSublistValue({
                id: installment_1.InstallmentFields.PaymentFileStatusCustPage,
                line: line,
                value: paymentFileStatus ? paymentFileStatus.name : null
            });
        }
    };
    exports.setPaymentFileStatusValue = setPaymentFileStatusValue;
    var addPaymentFileStatusField = function (subList) {
        subList.addField({
            id: installment_1.InstallmentFields.PaymentFileStatusCustPage,
            type: serverWidget_1.FieldType.TEXT,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INSTALLMENT_PAYMENT_FILE_STATUS)
        });
        hidePaymentFileStatus(subList);
    };
    exports.addPaymentFileStatusField = addPaymentFileStatusField;
    var hidePaymentFileStatus = function (subList) {
        var paymentFileStatus = subList.getField({
            id: installment_1.InstallmentFields.PaymentFileStatus
        });
        paymentFileStatus.updateDisplayType({
            displayType: serverWidget_1.FieldDisplayType.HIDDEN
        });
    };
    var getTaxAuthoritySeriesData = function (context, isServicesCategory) {
        var subsidiaryId = context.newRecord.getValue(transaction_1.TransactionFields.Subsidiary);
        var fieldId;
        if (isServicesCategory) {
            fieldId = transaction_1.TransactionFields.RpsSeries;
        }
        else {
            fieldId = transaction_1.TransactionFields.CertifiedDocumentSeries;
        }
        var selectedSeries = context.newRecord.getValue(fieldId);
        if (subsidiaryId) {
            var series = (0, taxAuthorityLib_1.getTaxAuthoritySeriesWithApi)(subsidiaryId, isServicesCategory);
            if (series && selectedSeries) {
                for (var _i = 0, series_1 = series; _i < series_1.length; _i++) {
                    var serie = series_1[_i];
                    if (serie.series == selectedSeries) {
                        return serie.id;
                    }
                }
            }
        }
    };
    exports.getTaxAuthoritySeriesData = getTaxAuthoritySeriesData;
    var addAssignNewNumberButton = function (context, clientScriptName, transactionType) {
        if ((0, centerLib_1.isUnsupportedRole)())
            return;
        var eDocumentStatus = (0, transactionEntity_1.getEDocumentStatus)(context.newRecord.id);
        var eDocumentCategoryId = (0, eDocumentFormLib_1.getEDocumentCategoryValue)(context.newRecord);
        var isServicesCategory = (0, eDocumentCategoryEntity_1.isEDocumentCategoryService)(eDocumentCategoryId);
        if (eDocumentStatus == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected && context.type == context.UserEventType.VIEW && !isServicesCategory) {
            context.form.clientScriptFileId = (0, fileEntity_1.getFileIdByName)(clientScriptName);
            var seriesId = (0, exports.getTaxAuthoritySeriesData)(context, false);
            var currentNumber = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.CertifiedDocumentNumber });
            context.form.addButton({
                id: ASSIGN_NEW_NUMBER_BUTTON_ID,
                label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_BUTTON_LABEL),
                functionName: "assignNewNumber(".concat(context.newRecord.id, ", ").concat(seriesId, ", ").concat(currentNumber, ", \"").concat(transactionType, "\")")
            });
        }
    };
    exports.addAssignNewNumberButton = addAssignNewNumberButton;
    var showAssignNewNumberBanner = function (context) {
        var params = context.request.parameters;
        if (params[constants_1.Constants.ASSIGN_NEW_NUMBER_PARAM_NAME] === constants_1.Constants.ASSIGN_NEW_NUMBER_PARAM_VALUE) {
            var newNumber = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.CertifiedDocumentNumber });
            context.form.addPageInitMessage({
                type: message.Type.CONFIRMATION,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_SUCCESS_BANNER_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_SUCCESS_BANNER_MSG, [newNumber.toString()])
            });
        }
    };
    exports.showAssignNewNumberBanner = showAssignNewNumberBanner;
    var setEDocumentNumberEmptyIfVoided = function (context, transactionType) {
        var transactionId = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.Id });
        var isVoided = (0, transactionEntity_1.isTransactionVoided)(transactionId);
        if (isVoided) {
            (0, transactionDAO_1.setEDocumentNumberEmpty)(transactionId, transactionType);
        }
    };
    exports.setEDocumentNumberEmptyIfVoided = setEDocumentNumberEmptyIfVoided;
    var getInventoryAdjustmentCreationDataFromTransaction = function (transaction) {
        var itemsTransaction = (0, exports.getInventoryAdjustmentItemTransactionRecord)(transaction);
        if (itemsTransaction == null)
            return null;
        return {
            subsidiaryId: itemsTransaction.getValue(transaction_1.TransactionStandardFields.Subsidiary),
            locationId: itemsTransaction.getValue(transaction_1.TransactionStandardFields.Location),
            originTransactionId: transaction.getValue(transaction_1.TransactionStandardFields.Id),
            transactionType: transaction.type,
            items: (0, transactionLib_1.getTransactionInventoryItemsData)(itemsTransaction)
        };
    };
    exports.getInventoryAdjustmentCreationDataFromTransaction = getInventoryAdjustmentCreationDataFromTransaction;
    var getInventoryAdjustmentItemTransactionRecord = function (transaction) {
        var _a, _b;
        if (transaction.type === cancellationJournal_1.CancellationJournalTransactionType) {
            var cancelledTransactionId = transaction.getValue({ fieldId: transaction_1.TransactionFields.CreatedFrom });
            var cancelledRecordType = (0, transactionDAO_1.queryTransactionRecordType)(cancelledTransactionId);
            if (cancelledRecordType === outboundDelivery_1.OutboundDeliveryCustomTransactionType) {
                return (_a = (0, outboundDeliveryDAO_1.loadOutboundDeliveryTransaction)(cancelledTransactionId)) === null || _a === void 0 ? void 0 : _a.getRecordObj();
            }
            else if (cancelledRecordType === inboundDelivery_1.InboundDeliveryCustomTransactionType || cancelledRecordType === inboundDelivery_1.InboundDeliveryCreditCustomTransactionType) {
                return (_b = (0, inboundDeliveryDAO_1.loadInboundDeliveryTransaction)(cancelledTransactionId, cancelledRecordType)) === null || _b === void 0 ? void 0 : _b.getRecordObj();
            }
        }
        return transaction;
    };
    exports.getInventoryAdjustmentItemTransactionRecord = getInventoryAdjustmentItemTransactionRecord;
    var setCnabPaymentFieldsDefaultValue = function (context) {
        var readyforGeneration = (0, paymentFileStatusDAO_1.queryPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.ReadyForGeneration);
        context.newRecord.setValue({
            fieldId: transaction_1.TransactionCnabPaymentFields.PaymentFileStatus,
            value: readyforGeneration.id
        });
        context.newRecord.setValue({ fieldId: transaction_1.TransactionCnabPaymentFields.DeliveryFile, value: "" });
        context.newRecord.setValue({ fieldId: transaction_1.TransactionCnabPaymentFields.BarCode, value: "" });
        if (transactionHasQrCodeField(context.newRecord.type)) {
            context.newRecord.setValue({ fieldId: transaction_1.TransactionCnabPaymentFields.QrCode, value: "" });
        }
    };
    exports.setCnabPaymentFieldsDefaultValue = setCnabPaymentFieldsDefaultValue;
    function transactionHasQrCodeField(transactionType) {
        return transactionType === vendorBill_1.VendorBillRecordType || transactionType === expenseReport_1.ExpenseReportRecordType || transactionType === vendorPrepayment_1.VendorPrepaymentRecordType;
    }
    var positionCnabPaymentFieldsInOrder = function (context) {
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionCnabPaymentFields.PaymentMethod, [
            transaction_1.TransactionCnabPaymentFields.BarCode,
            transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation,
            transaction_1.TransactionCnabPaymentFields.TypeOfPayment,
            transaction_1.TransactionCnabPaymentFields.TypeOfService,
            transaction_1.TransactionCnabPaymentFields.VendorPaymentPreferences,
            transaction_1.TransactionCnabPaymentFields.CentralClearingHouse,
            transaction_1.TransactionCnabPaymentFields.DocPurpose,
            transaction_1.TransactionCnabPaymentFields.TedPurpose,
            transaction_1.TransactionCnabPaymentFields.QrCode,
            transaction_1.TransactionCnabPaymentFields.DeliveryFile,
            transaction_1.TransactionCnabPaymentFields.PaymentFileStatus
        ], true);
    };
    exports.positionCnabPaymentFieldsInOrder = positionCnabPaymentFieldsInOrder;
    var handleCnab240AccountFieldsStatus = function (context, options) {
        if (!options.typeOfPaymentInformation)
            return;
        var isBankAccount = (0, typeOfPaymentInformationEntity_1.isBankAccountTypeOfPaymentInformation)(options.typeOfPaymentInformation);
        (0, formUtilsLib_1.setFormFieldsDisabled)(options.pixFields, isBankAccount, context.form);
        (0, formUtilsLib_1.setFormFieldsDisabled)(options.bankAccountFields, !isBankAccount, context.form);
    };
    exports.handleCnab240AccountFieldsStatus = handleCnab240AccountFieldsStatus;
    var validateAccessKeyDuplicity = function (context, transactionTranslationKey, filterOutbound, filterCancellation) {
        if (filterOutbound === void 0) { filterOutbound = false; }
        if (filterCancellation === void 0) { filterCancellation = false; }
        var transactionId = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.Id });
        var accessKey = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.AccessKey });
        if ((0, transactionEntity_1.hasTransactionWithAccessKey)(transactionId, accessKey, filterOutbound, filterCancellation)) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANSACTION_DUPLICATED_ACCESS_KEY_ERROR_MSG, [(0, translator_1.translate)(transactionTranslationKey)]);
        }
    };
    exports.validateAccessKeyDuplicity = validateAccessKeyDuplicity;
    var setEDocFieldsWhenIsPostIncomingDocument = function (context) {
        var isPostIncomingEDocument = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
        if (isPostIncomingEDocument) {
            var certifiedStatusId = new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified);
            var certifiedStatusReturnMessage = (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_CERTIFIED_RETURN_MSG);
            context.newRecord.setValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus, value: certifiedStatusId });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentReturnMessage,
                value: certifiedStatusReturnMessage
            });
            context.newRecord.setValue({ fieldId: transaction_1.TransactionEIFields.Template, value: "" });
            context.newRecord.setValue({ fieldId: transaction_1.TransactionEIFields.SendingMethod, value: "" });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.TransactionStatus,
                value: (0, transactionDAO_1.getTransactionStatusFromEDocumentStatus)(context.newRecord.type, certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified)
            });
        }
    };
    exports.setEDocFieldsWhenIsPostIncomingDocument = setEDocFieldsWhenIsPostIncomingDocument;
    var validatePostIncomingEDocumentFields = function (context) {
        var isPostIncomingEDocument = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
        if (isPostIncomingEDocument) {
            var mandatoryFields = [
                transaction_1.TransactionFields.AccessKey,
                transaction_1.TransactionFields.CertifiedDocumentSeries,
                transaction_1.TransactionFields.CertifiedDocumentNumber,
                transaction_1.TransactionFields.CertificationDate,
                transaction_1.TransactionFields.EDocumentModel
            ];
            var fieldsWithoutValue = (0, transactionLib_1.getFieldLabelsFromFieldsWithoutValue)(context.newRecord, mandatoryFields);
            if (fieldsWithoutValue.length > 0) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.MANDATORY_FIELDS_ARE_REQUIRED, [fieldsWithoutValue.join(", ")]);
            }
        }
    };
    exports.validatePostIncomingEDocumentFields = validatePostIncomingEDocumentFields;
    var createPostIncomingEDocumentCustpages = function (context) {
        (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, {
            fieldId: transaction_1.TransactionFields.CertificationDate,
            custPageId: transaction_1.TransactionCustpageFields.CertificationDate,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_EDOCUMENT_CERTIFICATION_DATE_HELP),
            isMandatory: false,
            fieldType: serverWidget_1.FieldType.DATE
        });
        (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, {
            fieldId: transaction_1.TransactionFields.AccessKey,
            custPageId: transaction_1.TransactionCustpageFields.AccessKey,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CUSTPAGE_BRL_TRAN_T_ACCESS_KEY_HELP),
            isMandatory: false,
            fieldType: serverWidget_1.FieldType.TEXT
        });
        (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, {
            fieldId: transaction_1.TransactionFields.CertifiedDocumentSeries,
            custPageId: transaction_1.TransactionCustpageFields.CertifiedDocumentSeriesPostIncoming,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CUSTPAGE_BRL_TRAN_L_CERT_DOC_SERIES_POST_HELP),
            isMandatory: false,
            fieldType: serverWidget_1.FieldType.TEXT
        });
        if (context.type !== context.UserEventType.VIEW) {
            (0, eDocumentFormLib_1.createCertDocSeriesCustPage)(context);
        }
        else {
            (0, eDocumentFormLib_1.showCertDocSeriesCustBody)(context);
        }
        (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, {
            fieldId: transaction_1.TransactionFields.EDocumentModel,
            custPageId: transaction_1.TransactionCustpageFields.EDocumentModel,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CUSTPAGE_BRL_TRAN_T_EDOC_MODEL_HELP),
            isMandatory: false,
            fieldType: serverWidget_1.FieldType.TEXT
        });
        (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, {
            fieldId: transaction_1.TransactionFields.CertifiedDocumentNumber,
            custPageId: transaction_1.TransactionCustpageFields.CertifiedDocumentNumber,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CUSTPAGE_BRL_TRAN_T_EDOC_NUMBER_HELP),
            isMandatory: false,
            fieldType: serverWidget_1.FieldType.TEXT
        });
    };
    exports.createPostIncomingEDocumentCustpages = createPostIncomingEDocumentCustpages;
    var formatDateFunction = function (date) {
        return format.parse({
            value: date,
            type: format.Type.DATE
        });
    };
    exports.formatDateFunction = formatDateFunction;
    var setPostIncomingEDocumentRecordValues = function (newRecord) {
        var isPostIncomingEDocument = newRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
        var seriesCustPage = isPostIncomingEDocument
            ? transaction_1.TransactionCustpageFields.CertifiedDocumentSeriesPostIncoming
            : transaction_1.TransactionCustpageFields.CertifiedDocumentSeries;
        var fields = [
            { fieldId: transaction_1.TransactionFields.AccessKey, custPageId: transaction_1.TransactionCustpageFields.AccessKey },
            { fieldId: transaction_1.TransactionFields.EDocumentModel, custPageId: transaction_1.TransactionCustpageFields.EDocumentModel },
            {
                fieldId: transaction_1.TransactionFields.CertifiedDocumentNumber,
                custPageId: transaction_1.TransactionCustpageFields.CertifiedDocumentNumber
            },
            {
                fieldId: transaction_1.TransactionFields.CertificationDate,
                custPageId: transaction_1.TransactionCustpageFields.CertificationDate,
                formatFunction: exports.formatDateFunction
            }
        ];
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnotherText)(newRecord, seriesCustPage, transaction_1.TransactionFields.CertifiedDocumentSeries, false);
        for (var _i = 0, fields_1 = fields; _i < fields_1.length; _i++) {
            var field = fields_1[_i];
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(newRecord, field.custPageId, field.fieldId, false, field.formatFunction);
        }
    };
    exports.setPostIncomingEDocumentRecordValues = setPostIncomingEDocumentRecordValues;
    var positionEDocumentCategoryField = function (context) {
        var eDocCategory = context.form.getField({ id: transaction_1.TransactionFields.EDocumentCategory });
        if (eDocCategory) {
            context.form.insertField({ field: eDocCategory, nextfield: transaction_1.TransactionFields.Memo });
        }
        var memo = context.form.getField({ id: transaction_1.TransactionFields.Memo });
        if (memo) {
            context.form.insertField({ field: memo, nextfield: transaction_1.TransactionFields.EDocumentCategory });
        }
    };
    exports.positionEDocumentCategoryField = positionEDocumentCategoryField;
    var createTransactionNatureField = function (context, referenceFieldId, options) {
        var transactionNatureField = (0, exports.getTransactionNatureField)(context, options);
        if (!referenceFieldId) {
            var EDocumentCategoryField = context.form.getField({ id: transaction_1.TransactionCustpageFields.EDocumentCategory }) || context.form.getField({ id: transaction_1.TransactionFields.EDocumentCategory });
            referenceFieldId = EDocumentCategoryField === null || EDocumentCategoryField === void 0 ? void 0 : EDocumentCategoryField.id;
        }
        if (referenceFieldId) {
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, referenceFieldId, [transactionNatureField.id], true);
        }
        else {
            log.error("Could not position Transaction Nature field", "Could not position Transaction Nature field because E-Document Category field was not found.");
        }
    };
    exports.createTransactionNatureField = createTransactionNatureField;
    function setCityStateFieldValueWhenCSVImport(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.CSV_IMPORT) {
            var addressCount = context.newRecord.getLineCount({ sublistId: entity_1.AddressBookSubRecord });
            for (var i = 0; i < addressCount; i++) {
                var addressBookSubRecord = context.newRecord.getSublistSubrecord({
                    sublistId: entity_1.AddressBookSubRecord,
                    fieldId: entity_1.AddressBookFields.Address,
                    line: i
                });
                var cityBRL = (0, cityEntity_1.getCityNameById)(addressBookSubRecord.getValue({ fieldId: address_1.AddressFields.CityBRL })) || "";
                var stateFieldValue = addressBookSubRecord.getValue({ fieldId: address_1.AddressFields.StateFormField });
                var _a = splitCityBRLName(cityBRL), cityName = _a[0], stateName = _a[1];
                if (cityName) {
                    addressBookSubRecord.setValue({ fieldId: address_1.AddressFields.City, value: cityName.trim() });
                }
                if (stateName && !stateFieldValue) {
                    addressBookSubRecord.setValue({ fieldId: address_1.AddressFields.StateFormField, value: stateName.trim() });
                }
            }
        }
    }
    exports.setCityStateFieldValueWhenCSVImport = setCityStateFieldValueWhenCSVImport;
    var splitCityBRLName = function (cityBRL) {
        var cityName = "";
        var stateName = "";
        if (cityBRL) {
            cityName = cityBRL.split(city_1.CITY_STATE_SEPARATOR)[0];
            stateName = cityBRL.split(city_1.CITY_STATE_SEPARATOR)[1];
        }
        return [cityName, stateName];
    };
    var setCsrfIrrfPjWithheldValues = function (currentRecord) {
        var transactionId = currentRecord.id;
        var transactionType = currentRecord.type;
        var termId = (currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms }) || 0);
        var term = (0, termEntity_1.getTermData)(termId);
        if (!(0, installmentEntity_1.transactionHasInstallments)(transactionType, term === null || term === void 0 ? void 0 : term.installment)) {
            var _a = summarizeIrrfPjCsrfWithheldAmount(currentRecord), withheldIrrfPJAmount = _a.withheldIrrfPJAmount, withheldCsrfAmount = _a.withheldCsrfAmount;
            (0, transactionEntity_1.updateCsrfIrrfPjWithheldAmount)(transactionId, transactionType, withheldIrrfPJAmount, withheldCsrfAmount);
        }
    };
    exports.setCsrfIrrfPjWithheldValues = setCsrfIrrfPjWithheldValues;
    function summarizeIrrfPjCsrfWithheldAmount(currentRecord) {
        var withheldIrrfPJAmount = 0;
        var withheldCsrfAmount = 0;
        var taxDetailsData = getTaxDetails(currentRecord);
        var additionalInformation = getAdditionalTaxDetails(currentRecord.id);
        var csrfIrrjPjTaxCodeMap = (0, taxCodeEntity_1.getCsrfIrrjPjTaxCodeMap)();
        for (var taxDetail in taxDetailsData) {
            var taxCodeName = csrfIrrjPjTaxCodeMap[taxDetailsData[taxDetail].taxCode];
            var isPayment = (0, sleAdditionalTaxDetailsLib_1.isTypeOfDatePayment)(taxCodeName, taxDetailsData[taxDetail].taxDetailReference, additionalInformation, currentRecord);
            if ((0, taxCodeEntity_1.isCsrfRetidoBrTaxCode)(taxCodeName) && isPayment) {
                withheldCsrfAmount = (0, roundingLib_1.sum)(withheldCsrfAmount, taxDetailsData[taxDetail].taxAmount);
            }
            if ((0, taxCodeEntity_1.isIrrfPjRetidoBrTaxCode)(taxCodeName) && isPayment) {
                withheldIrrfPJAmount = (0, roundingLib_1.sum)(withheldIrrfPJAmount, taxDetailsData[taxDetail].taxAmount);
            }
        }
        return {
            withheldIrrfPJAmount: withheldIrrfPJAmount,
            withheldCsrfAmount: withheldCsrfAmount
        };
    }
    function getTaxDetails(record) {
        var taxDetailData = {};
        var taxDetailsCount = record.getLineCount({ sublistId: transaction_1.TaxDetailsSublistId });
        for (var i = 0; i < taxDetailsCount; i++) {
            var taxType = record.getSublistValue({
                fieldId: transaction_1.TaxDetailsFields.TaxType,
                sublistId: transaction_1.TaxDetailsSublistId,
                line: i
            });
            var taxCode = record.getSublistValue({
                fieldId: transaction_1.TaxDetailsFields.TaxCode,
                sublistId: transaction_1.TaxDetailsSublistId,
                line: i
            });
            var taxAmount = record.getSublistValue({
                fieldId: transaction_1.TaxDetailsFields.TaxAmount,
                sublistId: transaction_1.TaxDetailsSublistId,
                line: i
            });
            var taxDetailReference = record.getSublistValue({
                fieldId: transaction_1.TaxDetailsFields.Reference,
                sublistId: transaction_1.TaxDetailsSublistId,
                line: i
            });
            taxDetailData["".concat(taxDetailReference, "-").concat(taxType)] = {
                taxType: taxType,
                taxCode: taxCode,
                taxAmount: taxAmount,
                taxDetailReference: taxDetailReference
            };
        }
        return taxDetailData;
    }
    function getAdditionalTaxDetails(transactionId) {
        var additionalTaxDetails = [];
        var additionalInformation = (0, sleAPILib_1.getSLEApiAdditionalTaxDetails)(transactionId);
        if (additionalInformation.success) {
            additionalTaxDetails = additionalInformation.additionalTaxDetails.lines;
        }
        return additionalTaxDetails;
    }
    var clearTermField = function (newRecord) {
        newRecord.setValue({
            fieldId: transaction_1.TransactionFields.Terms,
            value: ""
        });
    };
    exports.clearTermField = clearTermField;
    var setDefaultPaymentFileStatusWhenEmpty = function (currentRecord, transactionType) {
        var _a;
        var lineCount = currentRecord.getLineCount(installment_1.InstallmentRecordType);
        for (var i = 0; i < lineCount; i++) {
            var paymentFileStatus = currentRecord.getSublistValue(installment_1.InstallmentRecordType, installment_1.InstallmentFields.PaymentFileStatus, i);
            var paymentMethodId = currentRecord.getSublistValue(installment_1.InstallmentRecordType, installment_1.InstallmentFields.PaymentMethod, i);
            if (!paymentFileStatus && paymentMethodId) {
                var paymentMethod = (0, paymentMethodEntity_1.getPaymentMethodById)(paymentMethodId);
                if ((0, transactionLib_1.hasPaymentFileStatus)(transactionType, paymentMethod === null || paymentMethod === void 0 ? void 0 : paymentMethod.externalId)) {
                    currentRecord.setSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.PaymentFileStatus,
                        line: i,
                        value: (_a = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.ReadyForGeneration)) === null || _a === void 0 ? void 0 : _a.id
                    });
                }
            }
        }
    };
    exports.setDefaultPaymentFileStatusWhenEmpty = setDefaultPaymentFileStatusWhenEmpty;
    var setDefaultAdditionalInformation = function (currentRecord) {
        var transactionNature = currentRecord.getValue(transaction_1.TransactionFields.TransactionNature);
        if (currentRecord.getValue(transaction_1.TransactionFields.AdditionalInformationPreset) || !transactionNature)
            return;
        var additionalInformationData = (0, additionalInformationPresetEntity_1.getAdditionalInformationPresetDataForTransactionNatureId)(transactionNature);
        if (!additionalInformationData)
            return;
        currentRecord.setValue({
            fieldId: transaction_1.TransactionFields.AdditionalInformation,
            value: additionalInformationData.additionalInformationText
        });
        currentRecord.setValue({
            fieldId: transaction_1.TransactionFields.AdditionalInformationPreset,
            value: additionalInformationData.id
        });
    };
    exports.setDefaultAdditionalInformation = setDefaultAdditionalInformation;
    var disableOriginCode = function (context) {
        (0, formUtilsLib_1.updateDisplaySublistFieldsIfExist)(context.form, transaction_1.ItemSublistId, [transaction_1.TransactionItemFields.OriginCode], serverWidget.FieldDisplayType.DISABLED);
    };
    exports.disableOriginCode = disableOriginCode;
    var disableBankingInformationField = function (context) {
        var termId = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms });
        if (!(0, transactionLib_1.isThereInstallment)(termId)) {
            (0, formUtilsLib_1.updateDisplayFieldsIfExist)(context.form, [transaction_1.TransactionFields.BankingInformation], serverWidget_1.FieldDisplayType.DISABLED);
        }
    };
    exports.disableBankingInformationField = disableBankingInformationField;
    function handleBisPaymentMethod(context) {
        var termId = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms });
        if ((0, transactionLib_1.isThereInstallment)(termId) && suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.BANKING_INTEGRATION_SERVICE_SUITEAPP_ID })) {
            (0, formUtilsLib_1.updateDisplayFieldsIfExist)(context.form, [transaction_1.TransactionFields.BisPaymentMethod], serverWidget_1.FieldDisplayType.DISABLED);
        }
    }
    exports.handleBisPaymentMethod = handleBisPaymentMethod;
    var hideOriginCodeOnExpenseList = function (context) {
        (0, formUtilsLib_1.updateDisplaySublistFieldsIfExist)(context.form, transaction_1.ExpenseSublistId, [transaction_1.TransactionItemFields.OriginCode], serverWidget.FieldDisplayType.HIDDEN);
    };
    exports.hideOriginCodeOnExpenseList = hideOriginCodeOnExpenseList;
    var setInventoryDetailOriginCode = function (context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            if (!runtime_2.Runtime.isNumberedInventoryManagementEnabled()) {
                return;
            }
            var itemsSerialLoteNumber = (0, exports.getItemsSerialLoteNumber)(context.newRecord);
            if (itemsSerialLoteNumber.length > 0) {
                var inventoryNumbersToUpdate = getInventoryNumberRecordToUpdate(itemsSerialLoteNumber, context.newRecord);
                (0, exports.scheduleInventoryNumbersUpdate)(inventoryNumbersToUpdate, context.newRecord.id);
            }
        }
    };
    exports.setInventoryDetailOriginCode = setInventoryDetailOriginCode;
    var getItemsSerialLoteNumber = function (transactionRecord) {
        var itemsSerialLoteNumber = [];
        var itemCount = transactionRecord.getLineCount({ sublistId: transaction_1.ItemSublistId });
        for (var i = 0; i < itemCount; i++) {
            var itemType = transactionRecord.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                line: i,
                fieldId: transaction_1.TransactionItemFields.ItemType
            });
            if (!(0, itemEntity_1.isInventoryItem)(itemType) && !(0, itemEntity_1.isAssemblyItem)(itemType))
                continue;
            var inventoryDetailSublist = transactionRecord.getSublistSubrecord({
                sublistId: transaction_1.ItemSublistId,
                fieldId: transaction_1.TransactionItemFields.InventoryDetail,
                line: i
            });
            var inventoryDetailLineCount = inventoryDetailSublist.getLineCount({ sublistId: transaction_1.InventoryDetailsSublistId });
            for (var j = 0; j < inventoryDetailLineCount; j++) {
                var receiptInventoryNumber = inventoryDetailSublist.getSublistValue({
                    sublistId: transaction_1.InventoryDetailsSublistId,
                    fieldId: inventoryDetail_1.InventoryDetailFields.ReceiptInventoryNumber,
                    line: j
                });
                itemsSerialLoteNumber.push(receiptInventoryNumber);
            }
        }
        return itemsSerialLoteNumber;
    };
    exports.getItemsSerialLoteNumber = getItemsSerialLoteNumber;
    var getInventoryNumberRecordToUpdate = function (itemsSerialLoteNumber, transactionRecord) {
        var itemsSerialLotNumberMapping = (0, inventoryNumberEntity_1.getItemsSerialLotNumberMapping)(itemsSerialLoteNumber);
        var itemOriginCodeMapping = (0, itemOriginEntity_1.getItemOriginCodeMapping)();
        var inventoryNumbersToUpdate = [];
        var itemCount = transactionRecord.getLineCount({ sublistId: transaction_1.ItemSublistId });
        for (var i = 0; i < itemCount; i++) {
            var itemOriginCode = transactionRecord.getSublistValue({
                fieldId: transaction_1.TransactionItemFields.OriginCode,
                line: i,
                sublistId: transaction_1.ItemSublistId
            });
            var itemId = transactionRecord.getSublistValue({
                fieldId: transaction_1.TransactionItemFields.Item,
                line: i,
                sublistId: transaction_1.ItemSublistId
            });
            var inventoryDetailSublist = transactionRecord.getSublistSubrecord({
                fieldId: transaction_1.TransactionItemFields.InventoryDetail,
                line: i,
                sublistId: transaction_1.ItemSublistId
            });
            var inventoryDetailLineCount = inventoryDetailSublist.getLineCount({ sublistId: transaction_1.InventoryDetailsSublistId });
            for (var j = 0; j < inventoryDetailLineCount; j++) {
                var receiptInventoryNumber = inventoryDetailSublist.getSublistValue({
                    fieldId: inventoryDetail_1.InventoryDetailFields.ReceiptInventoryNumber,
                    line: j,
                    sublistId: transaction_1.InventoryDetailsSublistId
                });
                if (receiptInventoryNumber) {
                    inventoryNumbersToUpdate.push({
                        inventoryNumberId: itemsSerialLotNumberMapping["".concat(receiptInventoryNumber, "-").concat(itemId)],
                        itemOriginCodeId: itemOriginCodeMapping[itemOriginCode] || null
                    });
                }
            }
        }
        return inventoryNumbersToUpdate;
    };
    var scheduleInventoryNumbersUpdate = function (inventoryNumbersData, transactionId) {
        if (inventoryNumbersData.length > 0) {
            var pendingStatusId = (0, serialLotNumberUpdateRequestEntity_1.getUpdateSerialLotNumberStatusByScriptId)(serialLotNumberUpdateRequest_1.UpdateSerialLotNumberStatusValues.Pending);
            (0, serialLotNumberUpdateRequestEntity_1.addSerialLotNumberUpdateRequest)(JSON.stringify(inventoryNumbersData), pendingStatusId, transactionId);
            (0, scheduledScriptInstanceDAO_1.queueMapReduce)(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateMapReduceScriptId, serialLotNumberUpdateRequest_1.UpdateSerialLotNumberMapReduceDeploymentId);
        }
    };
    exports.scheduleInventoryNumbersUpdate = scheduleInventoryNumbersUpdate;
    function getItemIds(context) {
        var itemIds = [];
        var itemLineCount = context.newRecord.getLineCount({ sublistId: transaction_1.TransactionSublists.Item });
        for (var line = 0; line < itemLineCount; line++) {
            var itemId = context.newRecord.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.Item,
                line: line
            });
            itemIds.push(itemId);
        }
        return itemIds;
    }
    var setOriginCode = function (context) {
        var itemIds = getItemIds(context);
        var itemsElement = (0, itemEntity_1.getGoodsItemByInternalIds)(itemIds);
        var itemOriginIdMapping = (0, itemOriginEntity_1.getItemOriginIdMapping)();
        var itemLargestInventoryNumberIdMapping = (0, transactionLib_1.getItemLargestInventoryNumberIdMapping)(context, itemsElement);
        var inventoryNumberOriginCodeMapping = (0, inventoryNumberEntity_1.getOriginCodeByInventoryNumberIds)(Object.values(itemLargestInventoryNumberIdMapping));
        var itemLineCount = context.newRecord.getLineCount({ sublistId: transaction_1.TransactionSublists.Item });
        var isNumberedInventoryManagementEnabled = runtime_2.Runtime.isNumberedInventoryManagementEnabled();
        for (var line = 0; line < itemLineCount; line++) {
            var itemId = context.newRecord.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.Item,
                line: line
            });
            var lineNumber = context.newRecord.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemSublistFields.Line,
                line: line
            });
            var itemElement = itemsElement[itemId];
            if (!itemElement) {
                continue;
            }
            var originCodeId = itemElement.origin;
            if (isNumberedInventoryManagementEnabled && (0, itemEntity_1.hasInventoryDetail)(itemElement)) {
                var inventoryNumberId = itemLargestInventoryNumberIdMapping["".concat(itemId, "_").concat(lineNumber)];
                originCodeId = inventoryNumberOriginCodeMapping[inventoryNumberId];
            }
            context.newRecord.setSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.OriginCode,
                value: itemOriginIdMapping[originCodeId || itemElement.origin],
                line: line
            });
        }
    };
    exports.setOriginCode = setOriginCode;
});
