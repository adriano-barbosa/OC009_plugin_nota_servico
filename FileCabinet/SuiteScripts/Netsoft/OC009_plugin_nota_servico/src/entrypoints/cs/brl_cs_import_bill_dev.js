/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../lib/external/tslib", "../../types/transaction", "../../entity/eDocumentCategoryEntity", "../../entity/transactionNatureEntity", "../../lib/arrayLib", "../../lib/federalTaxRegClientUtilsLib", "../../lib/fieldUtilsLib", "../../lib/taxAuthorityLib", "../../lib/transactionClientLib", "N/ui/message", "N/url", "N/https", "N/log", "N/ui/dialog", "../../translator/translator", "../../const/translationKeys", "../../entity/expenseCategoryEntity", "../../entity/internationalTransportationMethodEntity", "../../const/constants", "../../lib/carrierShippingFormClientLib", "./BannerHandler", "../../lib/taxAuthorityClientLib", "../../error/customError", "../../entity/gnreSubsidiaryPreferencesEntity", "../../types/cancellationJournal", "../../types/eDocumentCategory", "../../types/expenseCategory", "../../types/importBill", "../../types/internationalTransportationMethod", "../../types/taxAuthority", "../../types/transactionNature"], function (require, exports, tslib_1, transaction_1, eDocumentCategoryEntity_1, transactionNatureEntity_1, arrayLib_1, federalTaxRegClientUtilsLib_1, fieldUtilsLib_1, taxAuthorityLib_1, transactionClientLib_1, message, url, https, log, dialog, translator_1, translationKeys_1, expenseCategoryEntity_1, internationalTransportationMethodEntity_1, constants_1, carrierShippingFormClientLib_1, BannerHandler_1, taxAuthorityClientLib_1, customError_1, gnreSubsidiaryPreferencesEntity_1, cancellationJournal_1, eDocumentCategory_1, expenseCategory_1, importBill_1, internationalTransportationMethod_1, taxAuthority_1, transactionNature_1) {
    var _this = this;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.generateGnre = exports.assignNewNumber = exports.transformIntoCorrectionLetter = exports.cancelImportBill = exports.shouldValidateExpenseDeletion = exports.validateExpenseCategoryDeletion = exports.validateAfrmmExpense = exports.internationalTransportationMethodChanged = exports.isTransportMethodMaritime = exports.setGoodsFieldsVisibility = exports.getTaxAuthoritySeriesData = exports.isService = exports.setTransactionNature = exports.validateLine = exports.validateField = exports.postSourcing = exports.validateDelete = exports.saveRecord = exports.fieldChanged = exports.pageInit = void 0;
    var transactionNatures = [];
    var eDocumentCategories = [];
    var isProcessingAssignNewNumber = false;
    var isProcessingCancellation = false;
    var isProcessingGnre = false;
    function pageInit(context) {
        if (context.mode !== "view") {
            transactionNatures = (0, transactionClientLib_1.getAllActiveTransactionNatures)(transactionNatures, context.currentRecord);
            eDocumentCategories = (0, eDocumentCategoryEntity_1.getEDocumentCategories)(eDocumentCategories);
            var eDocumentCategoryId = context.currentRecord.getValue({
                fieldId: transaction_1.TransactionFields.EDocumentCategory
            });
            if (eDocumentCategoryId) {
                var isServicesCategory = (0, exports.isService)(context.currentRecord);
                (0, transactionClientLib_1.filterTransactionNatureListByEDocumentCategory)(eDocumentCategoryId, context.currentRecord, transactionNatures);
                (0, exports.getTaxAuthoritySeriesData)(isServicesCategory, context, context.mode === "copy");
                (0, exports.setGoodsFieldsVisibility)(isServicesCategory, context);
            }
            (0, carrierShippingFormClientLib_1.disableFilledInVendorCarrierInformation)(context.currentRecord);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        subsidiaryEntityFieldChanged(context);
        transactionNatureFieldChanged(context);
        seriesFieldChanged(context);
        (0, transactionClientLib_1.referencedElectronicInvoiceFieldChanged)(context);
        (0, transactionClientLib_1.additionalInformationPresetFieldChanged)(context);
        (0, federalTaxRegClientUtilsLib_1.federalTaxRegistrationFieldChanged)(context);
        eiPackagedFieldChanged(context);
        (0, exports.internationalTransportationMethodChanged)(context);
        (0, carrierShippingFormClientLib_1.shippingVendorFieldChanged)(context);
        acquirerFederalTaxRegistrationFieldChanged(context);
    }
    exports.fieldChanged = fieldChanged;
    function saveRecord(context) {
        var eDocStatus = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if (!(0, transactionClientLib_1.validateCertifiedTransactionEdit)(eDocStatus, importBill_1.ImportBillTransactionType))
            return false;
        (0, exports.setTransactionNature)(context.currentRecord);
        return (0, transactionClientLib_1.validateReferencedElectronicInvoice)(context.currentRecord, true) && (0, exports.validateAfrmmExpense)(context.currentRecord);
    }
    exports.saveRecord = saveRecord;
    function validateDelete(context) {
        return (0, exports.validateExpenseCategoryDeletion)(context);
    }
    exports.validateDelete = validateDelete;
    var postSourcing = function (context) {
        (0, transactionClientLib_1.suggestCurrentItemCfop)(context);
    };
    exports.postSourcing = postSourcing;
    function validateField(context) {
        return (0, transactionClientLib_1.validateLineItemCfopCodeField)(context);
    }
    exports.validateField = validateField;
    function validateLine(context) {
        if (context.sublistId == transaction_1.TransactionSublists.Item) {
            (0, transactionClientLib_1.setCurrentItemCfop)(context.currentRecord, null);
        }
        return (0, transactionClientLib_1.validateLineItemOriginField)(context);
    }
    exports.validateLine = validateLine;
    var setTransactionNature = function (currentRecord) {
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature);
    };
    exports.setTransactionNature = setTransactionNature;
    var isService = function (currentRecord, eDocumentCategoryId) {
        if (!eDocumentCategoryId) {
            eDocumentCategoryId = currentRecord.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory);
            if (!eDocumentCategoryId)
                return false;
        }
        var selectedEDocumentCategory = (0, arrayLib_1.findObjectByKey)(eDocumentCategories, "id", Number.parseInt(eDocumentCategoryId));
        return (selectedEDocumentCategory === null || selectedEDocumentCategory === void 0 ? void 0 : selectedEDocumentCategory.externalId) == eDocumentCategory_1.EDocumentCategoryExternalId.Services;
    };
    exports.isService = isService;
    function transactionNatureFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.TransactionNature) {
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(context.currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature, true);
            (0, transactionClientLib_1.setDefaultAdditionalInformation)(context.currentRecord, transactionNatures);
        }
    }
    var getTaxAuthoritySeriesData = function (isServicesCategory, context, isCopy) {
        if (isCopy === void 0) { isCopy = false; }
        var subsidiaryId = context.currentRecord.getValue(transaction_1.TransactionFields.Subsidiary);
        (0, transactionClientLib_1.resetSeriesList)(context, isServicesCategory);
        if (subsidiaryId) {
            var series = (0, taxAuthorityClientLib_1.getTaxAuthoritySeries)(subsidiaryId, isServicesCategory);
            if (series) {
                (0, transactionClientLib_1.populateSeriesList)(series, context, isServicesCategory, isCopy);
            }
            (0, exports.setGoodsFieldsVisibility)(isServicesCategory, context);
        }
    };
    exports.getTaxAuthoritySeriesData = getTaxAuthoritySeriesData;
    var setGoodsFieldsVisibility = function (isServicesCategory, context) {
        var isDisabled = isServicesCategory;
        var fieldIds = [
            transaction_1.TransactionFields.CertifiedDocumentSeries,
            transaction_1.TransactionFields.ReferencedElectronicInvoice,
            transaction_1.TransactionCustpageFields.CertifiedDocumentSeries
        ];
        (0, fieldUtilsLib_1.setFieldsDisabled)(fieldIds, isDisabled, context.currentRecord);
    };
    exports.setGoodsFieldsVisibility = setGoodsFieldsVisibility;
    var isTransportMethodMaritime = function (currentRecord) {
        var transportationMethodId = Number(currentRecord.getValue(transaction_1.TransactionFields.InternationalTransportationMethod));
        return (0, internationalTransportationMethodEntity_1.getInternationalTransportationMethodScriptId)(transportationMethodId) === internationalTransportationMethod_1.InternationalTransportationMethodValues.Maritime;
    };
    exports.isTransportMethodMaritime = isTransportMethodMaritime;
    var internationalTransportationMethodChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionFields.InternationalTransportationMethod) {
            var afrmmExpenseId = (0, expenseCategoryEntity_1.getExpenseCategoryIdFromScriptId)(expenseCategory_1.ExpenseCategoryValues.AFRMM);
            if ((0, exports.isTransportMethodMaritime)(context.currentRecord) && context.currentRecord.getValue(transaction_1.TransactionFields.Subsidiary)) {
                (0, expenseCategoryEntity_1.addExpenseCategoryIfNotPresent)(context.currentRecord, afrmmExpenseId);
            }
            else {
                (0, expenseCategoryEntity_1.removeExpenseCategoryById)(context.currentRecord, afrmmExpenseId);
            }
        }
    };
    exports.internationalTransportationMethodChanged = internationalTransportationMethodChanged;
    var validateAfrmmExpense = function (currentRecord) {
        var afrmmExpenseId = (0, expenseCategoryEntity_1.getExpenseCategoryIdFromScriptId)(expenseCategory_1.ExpenseCategoryValues.AFRMM);
        var isValid = true;
        if ((0, exports.isTransportMethodMaritime)(currentRecord) && (0, expenseCategoryEntity_1.getExpenseCategorySublistPosition)(currentRecord, afrmmExpenseId) < 0) {
            isValid = false;
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.MARITIME_IMPORT_WITHOUT_AFRMM_EXPENSE_ERROR_MSG),
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.MARITIME_IMPORT_WITHOUT_AFRMM_EXPENSE_ERROR_TITLE),
                type: message.Type.ERROR,
                duration: 10000
            });
        }
        return isValid;
    };
    exports.validateAfrmmExpense = validateAfrmmExpense;
    var validateExpenseCategoryDeletion = function (context) {
        var allowDelete = true;
        if ((0, exports.shouldValidateExpenseDeletion)(context)) {
            var currentCategory = context.currentRecord.getCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Expense,
                fieldId: transaction_1.TransactionExpensesSublistFields.Category
            });
            if (currentCategory == (0, expenseCategoryEntity_1.getExpenseCategoryIdFromScriptId)(expenseCategory_1.ExpenseCategoryValues.AFRMM)) {
                allowDelete = false;
                alert("".concat((0, translator_1.translate)(translationKeys_1.TranslationKeys.AFRMM_EXPENSE_CATEGORY_CANNOT_BE_REMOVED_TITLE, [(0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_AFRMM_EXPENSE_CATEGORY)]), "\n").concat((0, translator_1.translate)(translationKeys_1.TranslationKeys.AFRMM_EXPENSE_CATEGORY_CANNOT_BE_REMOVED_MSG, [(0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_AFRMM_EXPENSE_CATEGORY)])));
            }
        }
        return allowDelete;
    };
    exports.validateExpenseCategoryDeletion = validateExpenseCategoryDeletion;
    var shouldValidateExpenseDeletion = function (context) {
        return (context.sublistId === transaction_1.TransactionSublists.Expense &&
            (0, exports.isTransportMethodMaritime)(context.currentRecord) &&
            !!context.currentRecord.getValue(transaction_1.TransactionFields.Subsidiary));
    };
    exports.shouldValidateExpenseDeletion = shouldValidateExpenseDeletion;
    function seriesFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.RpsSeries) {
            (0, transactionClientLib_1.setRpsSeries)(context);
        }
        if (context.fieldId === transaction_1.TransactionCustpageFields.CertifiedDocumentSeries) {
            (0, transactionClientLib_1.setCertEDocSeries)(context);
        }
    }
    function subsidiaryEntityFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary || context.fieldId === transaction_1.TransactionFields.Entity) {
            if (context.fieldId === transaction_1.TransactionFields.Subsidiary) {
                (0, transactionClientLib_1.loadSubsidiaryFederalTaxRegistration)(context.currentRecord);
                var eDocumentCategoryId = context.currentRecord.getValue({
                    fieldId: transaction_1.TransactionFields.EDocumentCategory
                });
                if (eDocumentCategoryId) {
                    (0, exports.getTaxAuthoritySeriesData)(false, context);
                    setDefaultTransactionNature(context);
                }
            }
            if (context.fieldId === transaction_1.TransactionFields.Entity) {
                (0, transactionClientLib_1.loadVendorFederalTaxRegistration)(context.currentRecord);
            }
            (0, transactionClientLib_1.resetFieldsIfEmptySubsidiaryEntity)(context.currentRecord);
        }
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary && (0, exports.isTransportMethodMaritime)(context.currentRecord)) {
            var afrmmExpenseId = (0, expenseCategoryEntity_1.getExpenseCategoryIdFromScriptId)(expenseCategory_1.ExpenseCategoryValues.AFRMM);
            if (!context.currentRecord.getValue(transaction_1.TransactionFields.Subsidiary)) {
                (0, expenseCategoryEntity_1.removeExpenseCategoryById)(context.currentRecord, afrmmExpenseId);
            }
        }
    }
    function setDefaultTransactionNature(context) {
        var defaultTransactionNature = (0, transactionNatureEntity_1.getTransactionNatureByExternalId)(transactionNature_1.TransactionNatureExternalId.NotaFiscalImportacaoBens);
        if (defaultTransactionNature === null || defaultTransactionNature === void 0 ? void 0 : defaultTransactionNature.isActive) {
            var currentValue = context.currentRecord.getValue({ fieldId: transaction_1.TransactionCustpageFields.TransactionNature });
            if (currentValue == "") {
                context.currentRecord.setValue({
                    fieldId: transaction_1.TransactionCustpageFields.TransactionNature,
                    value: defaultTransactionNature.id
                });
            }
        }
    }
    function eiPackagedFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionEIFields.Package) {
            var eDocumentCategoryId = context.currentRecord.getValue(transaction_1.TransactionFields.EDocumentCategory);
            if (eDocumentCategoryId) {
                (0, taxAuthorityLib_1.setTaxAuthoritySendingPreferences)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods, context, taxAuthority_1.OperationTypeEnum["Send E-Document"], true);
            }
        }
    }
    var cancelImportBill = function (transactionId) {
        return new Promise(function (resolve, reject) {
            if (!isProcessingCancellation) {
                isProcessingCancellation = true;
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.INFORMATION,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_MSG)
                });
                var suiteletUrl = url.resolveScript({
                    scriptId: "customscript_brl_ss_imp_bill_transform",
                    deploymentId: "customdeploy_brl_ss_imp_bill_transform",
                    returnExternalUrl: false
                });
                https.post
                    .promise({
                    body: JSON.stringify({
                        sourceTransactionId: transactionId,
                        targetRecordType: cancellationJournal_1.CancellationJournalTransactionType
                    }),
                    url: suiteletUrl
                })
                    .then(function (response) {
                    BannerHandler_1.BannerHandler.getInstance().hideBanner();
                    window.location.href = response.body;
                    isProcessingCancellation = false;
                    resolve();
                })
                    .catch(function onRejected(reason) {
                    reason = (0, transactionClientLib_1.decodeSuiteScriptErrorMessage)(reason);
                    isProcessingCancellation = false;
                    var title;
                    var msg;
                    if (reason.name === constants_1.Constants.CANCELATION_ACCOUNT_NOT_FOUND) {
                        var errorBody = JSON.parse(reason.message);
                        title = (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANCELED_SALES_ACCOUNT_NOT_FOUND_TITLE);
                        msg = errorBody.message;
                    }
                    else {
                        title = (0, translator_1.translate)(translationKeys_1.TranslationKeys.IMP_BILL_TRANSF_EDOC_CANCEL_ERROR_TITLE);
                        msg = (0, translator_1.translate)(translationKeys_1.TranslationKeys.IMP_BILL_TRANSF_EDOC_CANCEL_ERROR_MSG);
                    }
                    BannerHandler_1.BannerHandler.getInstance().showBanner({
                        type: message.Type.ERROR,
                        title: title,
                        message: msg,
                        duration: 10000
                    });
                    log.error("Error occurred on Import Bill transform", reason);
                    reject(new customError_1.CustomError(reason.name, reason.message));
                });
            }
        });
    };
    exports.cancelImportBill = cancelImportBill;
    var transformIntoCorrectionLetter = function (transactionId) {
        return new Promise(function (resolve) {
            (0, transactionClientLib_1.createCorrectionLetter)(transactionId).then(function (returnedUrl) {
                window.location.href = returnedUrl;
                resolve();
            });
        });
    };
    exports.transformIntoCorrectionLetter = transformIntoCorrectionLetter;
    var assignNewNumber = function (transactionId, seriesId, currentNumber, transactionType) { return tslib_1.__awaiter(_this, void 0, void 0, function () {
        return tslib_1.__generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!!isProcessingAssignNewNumber) return [3 /*break*/, 2];
                    isProcessingAssignNewNumber = true;
                    return [4 /*yield*/, (0, transactionClientLib_1.assignNewEDocumentNumber)(transactionId, seriesId, currentNumber, transactionType)];
                case 1:
                    _a.sent();
                    isProcessingAssignNewNumber = false;
                    _a.label = 2;
                case 2: return [2 /*return*/];
            }
        });
    }); };
    exports.assignNewNumber = assignNewNumber;
    var generateGnre = function (context) {
        return new Promise(function (resolve, reject) {
            if (!isProcessingGnre) {
                if (!(0, gnreSubsidiaryPreferencesEntity_1.hasGnreSubsidiaryPreferences)(context.subsidiaryId)) {
                    BannerHandler_1.BannerHandler.getInstance().showBanner({
                        type: message.Type.ERROR,
                        title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GNRE_SUBSIDIARY_PREFERENCES_MISSING_GNRE_ERROR_TITLE),
                        message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GNRE_SUBSIDIARY_PREFERENCES_MISSING_GNRE_ERROR_MSG, [context.subsidiaryName]),
                        duration: 10000
                    });
                    reject(new Error((0, translator_1.translate)(translationKeys_1.TranslationKeys.GNRE_SUBSIDIARY_PREFERENCES_MISSING_GNRE_ERROR_TITLE)));
                    return;
                }
                isProcessingGnre = true;
                dialog
                    .confirm({
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GENERATE_GNRE_MODAL_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GENERATE_GNRE_MODAL_MSG)
                })
                    .then(function (result) {
                    if (result) {
                        (0, transactionClientLib_1.postGnreRequest)(context.transactionId, context.subsidiaryId, importBill_1.ImportBillTransactionType, resolve, reject);
                    }
                    else {
                        isProcessingGnre = false;
                        resolve();
                    }
                })
                    .catch(function (reason) {
                    isProcessingGnre = false;
                    reject(new customError_1.CustomError(reason.name, reason.message));
                });
            }
        });
    };
    exports.generateGnre = generateGnre;
    function acquirerFederalTaxRegistrationFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.AcquirerFederalTaxRegistration) {
            (0, federalTaxRegClientUtilsLib_1.validateAndSetFederalTaxRegistrationForCNPJ)({
                currentRecord: context.currentRecord,
                federalTaxRegFieldId: transaction_1.TransactionFields.AcquirerFederalTaxRegistration,
                titleScriptId: translationKeys_1.TranslationKeys.BRL_UE_TRANS_ACQUIRER_FED_TAX_REG_TITLE,
                messageScriptId: translationKeys_1.TranslationKeys.BRL_UE_TRANS_ACQUIRER_FED_TAX_REG_ERROR
            });
        }
    }
});
