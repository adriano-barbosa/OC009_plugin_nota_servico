/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../lib/external/tslib", "N/runtime", "N/ui/serverWidget", "../../const/constants", "../../const/translationKeys", "../../dao/dao", "../../types/transaction", "../../entity/vendorEntity", "../../entity/customerEntity", "../../entity/subsidiaryEntity", "../../enum/certifiedEDocumentStatusEnum", "../../lib/formUtilsLib", "../../lib/transactionClientLib", "../../runtime/runtime", "../../translator/translator", "../../lib/centerLib", "../../types/cancellationJournal", "../../types/correctionLetter", "../../types/eDocumentCancellation", "../../types/expenseReport", "../../types/fineInterest", "../../types/goodsReturn", "../../types/importBill", "../../types/installment", "../../types/outboundDelivery", "../../types/purchaseOrder", "../../types/vendorPrepayment", "../spa/constants", "../../dao/transactionDAO", "../../types/inboundDelivery"], function (require, exports, tslib_1, runtime_1, serverWidget_1, constants_1, translationKeys_1, dao_1, transaction_1, vendorEntity_1, customerEntity_1, subsidiaryEntity_1, certifiedEDocumentStatusEnum_1, formUtilsLib_1, transactionClientLib_1, runtime_2, translator_1, centerLib_1, cancellationJournal_1, correctionLetter_1, eDocumentCancellation_1, expenseReport_1, fineInterest_1, goodsReturn_1, importBill_1, installment_1, outboundDelivery_1, purchaseOrder_1, vendorPrepayment_1, constants_2, transactionDAO_1, inboundDelivery_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.correctionLetterFederalTaxRegistrationFieldsBasedOnSourceTransaction = exports.loadVendorFederalTaxRegistration = exports.loadSubsidiaryFederalTaxRegistration = exports.loadCustomerFederalTaxRegistration = exports.positionFederalTaxRegistration = exports.isTransactionCertified = exports.createAdditionalInformationFieldGroup = exports.positionAdditionalInformationFields = exports.hideInstallmentSublistFields = exports.hideInvoiceInstallmentSublistFields = exports.hideVendorBillInstallmentSublistFields = exports.hideEDocumentReturnFields = exports.hideFields = exports.hideFieldsForTransactions = exports.isTransactionPurchaseOrder = exports.isTransactionVendorBill = exports.isTransactionImportBill = exports.isTransactionOutboundDelivery = exports.isTransactionFineInterestSale = exports.isTransactionInvoice = exports.beforeSubmit = exports.beforeLoad = void 0;
    var ADDITIONAL_INFORMATION_HIDDEN_FIELD_ID = "custpage_hidden_field";
    var beforeLoad = function (context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.positionFederalTaxRegistration)(context, transaction_1.TransactionFields.CustomerFederalTaxRegistration);
            (0, exports.positionFederalTaxRegistration)(context, transaction_1.TransactionFields.VendorFederalTaxRegistration);
            positionSubsidiaryFederalTaxRegistration(context);
            (0, exports.hideFields)(context);
            (0, exports.hideVendorBillInstallmentSublistFields)(context);
            (0, exports.hideInvoiceInstallmentSublistFields)(context);
            (0, exports.hideInstallmentSublistFields)(context);
            (0, exports.positionAdditionalInformationFields)(context);
        }
    };
    exports.beforeLoad = beforeLoad;
    var beforeSubmit = function (context) {
        if (runtime_2.Runtime.getExecutionContext() !== runtime_1.ContextType.USER_INTERFACE) {
            var isPurchaseTransaction = constants_1.Constants.PURCHASE_RECORD_TYPES.indexOf(context.newRecord.type) > -1;
            if ((0, exports.isTransactionInvoice)(context.newRecord) || (0, exports.isTransactionFineInterestSale)(context.newRecord) || (0, exports.isTransactionOutboundDelivery)(context.newRecord)) {
                (0, exports.loadCustomerFederalTaxRegistration)(context);
                (0, exports.loadSubsidiaryFederalTaxRegistration)(context);
            }
            else if (isPurchaseTransaction) {
                (0, exports.loadVendorFederalTaxRegistration)(context);
                (0, exports.loadSubsidiaryFederalTaxRegistration)(context);
            }
        }
    };
    exports.beforeSubmit = beforeSubmit;
    var isTransactionInvoice = function (newRecord) {
        return newRecord.type === transaction_1.InvoiceRecordType;
    };
    exports.isTransactionInvoice = isTransactionInvoice;
    var isTransactionFineInterestSale = function (newRecord) {
        return newRecord.type === fineInterest_1.FineInterestCustomTransactionType;
    };
    exports.isTransactionFineInterestSale = isTransactionFineInterestSale;
    var isTransactionOutboundDelivery = function (newRecord) {
        return newRecord.type === outboundDelivery_1.OutboundDeliveryCustomTransactionType;
    };
    exports.isTransactionOutboundDelivery = isTransactionOutboundDelivery;
    var isTransactionImportBill = function (newRecord) {
        return newRecord.type === importBill_1.ImportBillTransactionType;
    };
    exports.isTransactionImportBill = isTransactionImportBill;
    var isTransactionVendorBill = function (newRecord) {
        return newRecord.type === constants_2.VendorBillRecordType;
    };
    exports.isTransactionVendorBill = isTransactionVendorBill;
    var isTransactionPurchaseOrder = function (newRecord) {
        return newRecord.type === purchaseOrder_1.PurchaseOrderTransactionType;
    };
    exports.isTransactionPurchaseOrder = isTransactionPurchaseOrder;
    var carrierShipmentFields = [
        transaction_1.TransactionCarrierInformationFields.ShippingVendor,
        transaction_1.TransactionCarrierInformationFields.Name,
        transaction_1.TransactionCarrierInformationFields.ShippingServiceType,
        transaction_1.TransactionCarrierInformationFields.ANTTCode,
        transaction_1.TransactionCarrierInformationFields.LicensePlate,
        transaction_1.TransactionCarrierInformationFields.LicensePlateState,
        transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
        transaction_1.TransactionCarrierInformationFields.Address,
        transaction_1.TransactionCarrierInformationFields.City,
        transaction_1.TransactionCarrierInformationFields.State,
        transaction_1.TransactionCarrierInformationFields.StateTaxRegistration,
        transaction_1.TransactionShipmentInformationFields.Quantity,
        transaction_1.TransactionShipmentInformationFields.Species,
        transaction_1.TransactionShipmentInformationFields.Brand,
        transaction_1.TransactionShipmentInformationFields.Numbering,
        transaction_1.TransactionShipmentInformationFields.GrossWeight,
        transaction_1.TransactionShipmentInformationFields.NetWeight
    ];
    var eDocFields = [
        transaction_1.TransactionFields.RpsSeries,
        transaction_1.TransactionFields.RpsNumber,
        transaction_1.TransactionFields.RpsDate,
        transaction_1.TransactionFields.CertifiedDocumentSeries,
        transaction_1.TransactionFields.CertifiedDocumentNumber,
        transaction_1.TransactionFields.AccessKey,
        transaction_1.TransactionFields.CertificationProtocol,
        transaction_1.TransactionFields.CertifiedEDocumentLink,
        transaction_1.TransactionFields.EDocumentStatus,
        transaction_1.TransactionFields.EDocumentReturnMessage,
        transaction_1.TransactionFields.CertificationDate,
        transaction_1.TransactionFields.CancellationDate,
        transaction_1.TransactionFields.EDocumentXmlFile,
        transaction_1.TransactionFields.EDocumentCertificationReturnLink,
        transaction_1.TransactionFields.EDocumentPdfFile
    ];
    var gnreFields = [
        transaction_1.TransactionFields.GnreReturnRecord,
        transaction_1.TransactionFields.GnrePdfFile,
        transaction_1.TransactionFields.GnreXmlFile,
        transaction_1.TransactionFields.GnreEDocumentStatus,
        transaction_1.TransactionFields.GnreEDocumentReturnMessage
    ];
    var cnabCommonTransactionFields = [
        transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation,
        transaction_1.TransactionCnabPaymentFields.PaymentMethod,
        transaction_1.TransactionCnabPaymentFields.DeliveryFile,
        transaction_1.TransactionCnabPaymentFields.PaymentFileStatus
    ];
    var purchaseCnabPaymentFields = tslib_1.__spreadArray(tslib_1.__spreadArray([], cnabCommonTransactionFields, true), [
        transaction_1.TransactionCnabPaymentFields.BarCode,
        transaction_1.TransactionCnabPaymentFields.TypeOfPayment,
        transaction_1.TransactionCnabPaymentFields.TypeOfService,
        transaction_1.TransactionCnabPaymentFields.CentralClearingHouse,
        transaction_1.TransactionCnabPaymentFields.DocPurpose,
        transaction_1.TransactionCnabPaymentFields.TedPurpose,
        transaction_1.TransactionCnabPaymentFields.QrCode,
        transaction_1.TransactionCnabPaymentFields.VendorPaymentPreferences
    ], false);
    var saleCnabPaymentFields = tslib_1.__spreadArray(tslib_1.__spreadArray([], cnabCommonTransactionFields, true), [
        transaction_1.TransactionCnabPaymentFields.PixTransferMethod,
        transaction_1.TransactionCnabPaymentFields.PixKey,
        transaction_1.TransactionCnabPaymentFields.DailyInterest,
        transaction_1.TransactionCnabPaymentFields.Fine
    ], false);
    var SatCashReceiptFields = [
        transaction_1.TransactionFields.SatCashReceiptNumber,
        transaction_1.TransactionFields.SatCashReceiptDate,
        transaction_1.TransactionFields.SatCashReceiptAccessKey,
        transaction_1.TransactionFields.SatCashReceiptSerialNumber,
        transaction_1.TransactionFields.SatCashReceiptPisWithheld,
        transaction_1.TransactionFields.SatCashReceiptCofinsWithheld
    ];
    var allFields = tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), carrierShipmentFields, true), gnreFields, true), purchaseCnabPaymentFields, true), SatCashReceiptFields, true), [
        transaction_1.TransactionCnabPaymentFields.PixTransferMethod,
        transaction_1.TransactionCnabPaymentFields.PixKey,
        transaction_1.TransactionCnabPaymentFields.DailyInterest,
        transaction_1.TransactionCnabPaymentFields.Fine,
        transaction_1.TransactionFields.TransactionNature,
        transaction_1.TransactionFields.EDocumentCategory,
        transaction_1.TransactionFields.BankingInformation,
        transaction_1.TransactionFields.ReferencedElectronicInvoice,
        transaction_1.TransactionFields.AdditionalInformation,
        transaction_1.TransactionFields.AdditionalInformationPreset,
        correctionLetter_1.CorrectionLetterFields.SequenceNumber,
        transaction_1.TransactionFields.EDocumentModel,
        transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
        transaction_1.TransactionFields.CustomerFederalTaxRegistration,
        transaction_1.TransactionFields.VendorFederalTaxRegistration,
        transaction_1.TransactionFields.PostIncomingEDocument,
        transaction_1.TransactionFields.MarketplacePlatformIntermediary,
        transaction_1.TransactionFields.ShippingNatureIndication
    ], false);
    /**
     * Hides Fields that are not listed in Transaction Type map
     * @param context BeforeLoad Context
     * @param transactionFieldsMap Map of Transaction type name to list of fields that should not be hidden
     */
    var hideFieldsForTransactions = function (context, transactionFieldsMap) {
        var _a;
        var fieldsToShow = (_a = transactionFieldsMap[context.newRecord.type]) !== null && _a !== void 0 ? _a : [];
        var fieldsToHide = allFields.filter(function (field) { return fieldsToShow.indexOf(field) === -1; });
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, fieldsToHide);
    };
    exports.hideFieldsForTransactions = hideFieldsForTransactions;
    /**
     * Defines the transaction fields visibility mapping. For each transaction type, indicate which fields must remain visible. The fields to be hidden must be defined at allFields const.
     * @param context BeforeLoad Context
     */
    var hideFields = function (context) {
        var _a;
        var transactionFieldsToShowMap = (_a = {},
            _a[transaction_1.TransactionTypes.CashSale] = tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), gnreFields, true), SatCashReceiptFields, true), carrierShipmentFields, true), [
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.CustomerFederalTaxRegistration,
                transaction_1.TransactionFields.AdditionalInformationPreset,
                transaction_1.TransactionFields.AdditionalInformation,
                transaction_1.TransactionFields.EDocumentCategory,
                transaction_1.TransactionFields.TransactionNature,
                transaction_1.TransactionFields.EDocumentModel,
                transaction_1.TransactionFields.MarketplacePlatformIntermediary
            ], false),
            _a[transaction_1.TransactionTypes.CashRefund] = [transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, transaction_1.TransactionFields.CustomerFederalTaxRegistration],
            _a[transaction_1.TransactionTypes.CreditMemo] = [transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, transaction_1.TransactionFields.CustomerFederalTaxRegistration],
            _a[transaction_1.TransactionTypes.Opportunity] = [transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, transaction_1.TransactionFields.CustomerFederalTaxRegistration],
            _a[transaction_1.TransactionTypes.Estimate] = tslib_1.__spreadArray([
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.CustomerFederalTaxRegistration,
                transaction_1.TransactionFields.EDocumentCategory,
                transaction_1.TransactionFields.TransactionNature
            ], carrierShipmentFields, true),
            _a[transaction_1.TransactionTypes.ReturnAuthorization] = [transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, transaction_1.TransactionFields.CustomerFederalTaxRegistration],
            _a[transaction_1.TransactionTypes.PurchaseOrder] = [
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.VendorFederalTaxRegistration,
                transaction_1.TransactionFields.TransactionNature,
                transaction_1.TransactionFields.EDocumentCategory
            ],
            _a[transaction_1.TransactionTypes.SalesOrder] = tslib_1.__spreadArray([
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.CustomerFederalTaxRegistration,
                transaction_1.TransactionFields.TransactionNature,
                transaction_1.TransactionFields.EDocumentCategory
            ], carrierShipmentFields, true),
            _a[transaction_1.TransactionTypes.VendorCredit] = tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), gnreFields, true), [
                transaction_1.TransactionFields.AdditionalInformation,
                transaction_1.TransactionFields.AdditionalInformationPreset,
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.VendorFederalTaxRegistration,
                transaction_1.TransactionFields.TransactionNature,
                transaction_1.TransactionFields.ReferencedElectronicInvoice
            ], false), carrierShipmentFields, true),
            _a[transaction_1.TransactionTypes.FineInterestSale] = [transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, transaction_1.TransactionFields.CustomerFederalTaxRegistration],
            _a[transaction_1.TransactionTypes.FineInterestPurchase] = [transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, transaction_1.TransactionFields.VendorFederalTaxRegistration],
            _a[transaction_1.TransactionTypes.DeliveryJournal] = [transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration],
            _a[transaction_1.InvoiceRecordType] = tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), carrierShipmentFields, true), gnreFields, true), saleCnabPaymentFields, true), [
                transaction_1.TransactionFields.AdditionalInformation,
                transaction_1.TransactionFields.AdditionalInformationPreset,
                transaction_1.TransactionFields.ReferencedElectronicInvoice,
                transaction_1.TransactionFields.TransactionNature,
                transaction_1.TransactionFields.EDocumentCategory,
                transaction_1.TransactionFields.BankingInformation,
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.CustomerFederalTaxRegistration,
                transaction_1.TransactionFields.MarketplacePlatformIntermediary
            ], false),
            _a[constants_2.VendorBillRecordType] = tslib_1.__spreadArray(tslib_1.__spreadArray([], purchaseCnabPaymentFields, true), [
                transaction_1.TransactionFields.RpsSeries,
                transaction_1.TransactionFields.RpsNumber,
                transaction_1.TransactionFields.RpsDate,
                transaction_1.TransactionFields.CertifiedDocumentSeries,
                transaction_1.TransactionFields.CertifiedDocumentNumber,
                transaction_1.TransactionFields.AccessKey,
                transaction_1.TransactionFields.CertificationDate,
                transaction_1.TransactionFields.AdditionalInformation,
                transaction_1.TransactionFields.TransactionNature,
                transaction_1.TransactionFields.EDocumentCategory,
                transaction_1.TransactionFields.EDocumentModel,
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.VendorFederalTaxRegistration,
                transaction_1.TransactionFields.ShippingNatureIndication,
                transaction_1.TransactionCarrierInformationFields.ShippingServiceType
            ], false),
            _a[correctionLetter_1.CorrectionLetterCustomTransactionType] = tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), [
                correctionLetter_1.CorrectionLetterFields.SequenceNumber,
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                (0, exports.correctionLetterFederalTaxRegistrationFieldsBasedOnSourceTransaction)(context)
            ], false),
            _a[eDocumentCancellation_1.EDocumentCancellationCustomTransactionType] = tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), [
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.CustomerFederalTaxRegistration
            ], false),
            _a[goodsReturn_1.GoodsReturnCustomTransactionType] = tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), gnreFields, true), carrierShipmentFields, true), [
                transaction_1.TransactionFields.AdditionalInformation,
                transaction_1.TransactionFields.AdditionalInformationPreset,
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.CustomerFederalTaxRegistration,
                transaction_1.TransactionFields.EDocumentModel,
                transaction_1.TransactionFields.TransactionNature,
                transaction_1.TransactionFields.PostIncomingEDocument
            ], false),
            _a[importBill_1.ImportBillTransactionType] = tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), gnreFields, true), carrierShipmentFields, true), [
                transaction_1.TransactionFields.ReferencedElectronicInvoice,
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.AdditionalInformation,
                transaction_1.TransactionFields.AdditionalInformationPreset,
                transaction_1.TransactionFields.TransactionNature,
                transaction_1.TransactionFields.VendorFederalTaxRegistration,
                transaction_1.TransactionFields.AcquirerFederalTaxRegistration,
                transaction_1.TransactionFields.StateOfTheAcquirer
            ], false),
            _a[inboundDelivery_1.InboundDeliveryCustomTransactionType] = tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), gnreFields, true), carrierShipmentFields, true), [
                transaction_1.TransactionFields.AdditionalInformation,
                transaction_1.TransactionFields.AdditionalInformationPreset,
                transaction_1.TransactionFields.ReferencedElectronicInvoice,
                transaction_1.TransactionFields.TransactionNature,
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.VendorFederalTaxRegistration,
                transaction_1.TransactionFields.EDocumentModel,
                transaction_1.TransactionFields.PostIncomingEDocument
            ], false),
            _a[inboundDelivery_1.InboundDeliveryCreditCustomTransactionType] = tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), gnreFields, true), carrierShipmentFields, true), [
                transaction_1.TransactionFields.AdditionalInformation,
                transaction_1.TransactionFields.AdditionalInformationPreset,
                transaction_1.TransactionFields.ReferencedElectronicInvoice,
                transaction_1.TransactionFields.TransactionNature,
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.VendorFederalTaxRegistration,
                transaction_1.TransactionFields.EDocumentModel,
                transaction_1.TransactionFields.PostIncomingEDocument
            ], false),
            _a[outboundDelivery_1.OutboundDeliveryCustomTransactionType] = tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), gnreFields, true), carrierShipmentFields, true), [
                transaction_1.TransactionFields.AdditionalInformation,
                transaction_1.TransactionFields.AdditionalInformationPreset,
                transaction_1.TransactionFields.ReferencedElectronicInvoice,
                transaction_1.TransactionFields.TransactionNature,
                transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                transaction_1.TransactionFields.CustomerFederalTaxRegistration
            ], false),
            _a[cancellationJournal_1.CancellationJournalTransactionType] = tslib_1.__spreadArray(tslib_1.__spreadArray([], eDocFields, true), [transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration], false),
            _a[expenseReport_1.ExpenseReportRecordType] = tslib_1.__spreadArray([], purchaseCnabPaymentFields, true),
            _a[vendorPrepayment_1.VendorPrepaymentRecordType] = tslib_1.__spreadArray([], purchaseCnabPaymentFields, true),
            _a[constants_2.SalesDiscountCustomTransactionType] = [transaction_1.TransactionFields.CustomerFederalTaxRegistration, transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration],
            _a);
        (0, exports.hideFieldsForTransactions)(context, transactionFieldsToShowMap);
        if (context.type == context.UserEventType.CREATE) {
            (0, exports.hideEDocumentReturnFields)(context);
        }
    };
    exports.hideFields = hideFields;
    var hideEDocumentReturnFields = function (context) {
        var fieldIds = [
            transaction_1.TransactionFields.RpsSeries,
            transaction_1.TransactionFields.RpsDate,
            transaction_1.TransactionFields.CertificationProtocol,
            transaction_1.TransactionFields.CertifiedEDocumentLink,
            transaction_1.TransactionFields.EDocumentStatus,
            transaction_1.TransactionFields.EDocumentReturnMessage,
            transaction_1.TransactionFields.CancellationDate,
            transaction_1.TransactionFields.EDocumentXmlFile,
            transaction_1.TransactionFields.EDocumentCertificationReturnLink,
            transaction_1.TransactionFields.EDocumentPdfFile
        ];
        if (context.newRecord.type !== goodsReturn_1.GoodsReturnCustomTransactionType &&
            context.newRecord.type !== inboundDelivery_1.InboundDeliveryCustomTransactionType &&
            context.newRecord.type !== inboundDelivery_1.InboundDeliveryCreditCustomTransactionType) {
            fieldIds.push(transaction_1.TransactionFields.CertifiedDocumentSeries, transaction_1.TransactionFields.CertifiedDocumentNumber, transaction_1.TransactionFields.AccessKey, transaction_1.TransactionFields.CertificationDate);
        }
        if (!(0, exports.isTransactionInvoice)(context.newRecord)) {
            fieldIds.push(transaction_1.TransactionFields.RpsNumber);
        }
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, fieldIds);
    };
    exports.hideEDocumentReturnFields = hideEDocumentReturnFields;
    var hideVendorBillInstallmentSublistFields = function (context) {
        var vendorBillFieldsIds = [
            installment_1.InstallmentFields.SubsidiaryBankingInformation,
            installment_1.InstallmentFields.TypeOfPayment,
            installment_1.InstallmentFields.TypeOfService,
            installment_1.InstallmentFields.VendorPaymentPreferences,
            installment_1.InstallmentFields.CentralClearingHouse,
            installment_1.InstallmentFields.DocPurpose,
            installment_1.InstallmentFields.TedPurpose,
            installment_1.InstallmentFields.BarcodeNumber
        ];
        // Ignore purchase order to avoid the SuiteScript error: ReferenceError: Empty invocation target
        if (!(0, exports.isTransactionVendorBill)(context.newRecord) && !(0, exports.isTransactionPurchaseOrder)(context.newRecord)) {
            (0, formUtilsLib_1.hideSublistFieldsIfExist)(context.form, installment_1.InstallmentsSublistId, vendorBillFieldsIds);
        }
        else if (!(0, exports.isTransactionPurchaseOrder)(context.newRecord)) {
            (0, formUtilsLib_1.updateDisplaySublistFieldsIfExist)(context.form, installment_1.InstallmentsSublistId, vendorBillFieldsIds, serverWidget_1.FieldDisplayType.NORMAL);
        }
    };
    exports.hideVendorBillInstallmentSublistFields = hideVendorBillInstallmentSublistFields;
    var hideInvoiceInstallmentSublistFields = function (context) {
        var invoiceFieldsIds = [installment_1.InstallmentFields.PixKey, installment_1.InstallmentFields.PixTransferMethod];
        if (!(0, exports.isTransactionInvoice)(context.newRecord) && !(0, exports.isTransactionPurchaseOrder)(context.newRecord)) {
            (0, formUtilsLib_1.hideSublistFieldsIfExist)(context.form, installment_1.InstallmentsSublistId, invoiceFieldsIds);
        }
    };
    exports.hideInvoiceInstallmentSublistFields = hideInvoiceInstallmentSublistFields;
    var hideInstallmentSublistFields = function (context) {
        // Ignore purchase order to avoid the SuiteScript error: ReferenceError: Empty invocation target
        if (!(0, exports.isTransactionPurchaseOrder)(context.newRecord)) {
            (0, formUtilsLib_1.hideSublistFieldsIfExist)(context.form, installment_1.InstallmentsSublistId, [installment_1.InstallmentFields.Subsidiary, installment_1.InstallmentFields.Vendor]);
        }
    };
    exports.hideInstallmentSublistFields = hideInstallmentSublistFields;
    var positionAdditionalInformationFields = function (context) {
        var additionalInfo = context.form.getField({
            id: transaction_1.TransactionFields.AdditionalInformation
        });
        var additionalInfoPreset = context.form.getField({
            id: transaction_1.TransactionFields.AdditionalInformationPreset
        });
        if (additionalInfo) {
            (0, exports.createAdditionalInformationFieldGroup)(context);
            if (!(0, centerLib_1.isUnsupportedRole)() && (0, exports.isTransactionCertified)(context)) {
                additionalInfo.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.DISABLED });
                if (additionalInfoPreset) {
                    additionalInfoPreset.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.DISABLED });
                }
            }
        }
    };
    exports.positionAdditionalInformationFields = positionAdditionalInformationFields;
    var createAdditionalInformationFieldGroup = function (context) {
        (0, formUtilsLib_1.createFieldGroup)(context.form, transaction_1.TransactionFieldGroups.FIELD_GROUP_ADDITIONAL_INFORMATION, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_FIELDGROUP_ADDITIONAL_INFORMATION), "main");
        var hiddenField = (0, formUtilsLib_1.createHiddenField)(context.form, ADDITIONAL_INFORMATION_HIDDEN_FIELD_ID, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_ADDITIONAL_INFORMATION);
        hiddenField.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.HIDDEN });
        var additionalInfoField = context.form.getField({ id: transaction_1.TransactionFields.AdditionalInformation });
        additionalInfoField.updateLayoutType({
            layoutType: serverWidget_1.FieldLayoutType.OUTSIDEBELOW
        });
        additionalInfoField.updateBreakType({
            breakType: serverWidget_1.FieldBreakType.STARTROW
        });
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, ADDITIONAL_INFORMATION_HIDDEN_FIELD_ID, [
            transaction_1.TransactionFields.AdditionalInformationPreset,
            transaction_1.TransactionFields.AdditionalInformation
        ]);
    };
    exports.createAdditionalInformationFieldGroup = createAdditionalInformationFieldGroup;
    var isTransactionCertified = function (context) {
        var statusContent = context.newRecord.getValue(transaction_1.TransactionFields.EDocumentStatus);
        var statusScriptId = new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionScriptId(statusContent);
        return !!statusScriptId && statusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified;
    };
    exports.isTransactionCertified = isTransactionCertified;
    var positionFederalTaxRegistration = function (context, federalTaxRegistrationField) {
        var entityFederalTaxRegistration = context.form.getField({ id: federalTaxRegistrationField });
        if (entityFederalTaxRegistration) {
            var entityFieldId = (0, transactionDAO_1.getEntityFieldId)(context.newRecord.type);
            context.form.insertField({
                field: entityFederalTaxRegistration,
                nextfield: entityFieldId
            });
            var entity = context.form.getField({
                id: entityFieldId
            });
            context.form.insertField({
                field: entity,
                nextfield: federalTaxRegistrationField
            });
        }
    };
    exports.positionFederalTaxRegistration = positionFederalTaxRegistration;
    function positionSubsidiaryFederalTaxRegistration(context) {
        var subsidiaryFederalTaxRegistration = context.form.getField({ id: transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration });
        if (subsidiaryFederalTaxRegistration) {
            context.form.insertField({
                field: subsidiaryFederalTaxRegistration,
                nextfield: transaction_1.TransactionFields.Subsidiary
            });
            var subsidiary = context.form.getField({
                id: transaction_1.TransactionFields.Subsidiary
            });
            context.form.insertField({
                field: subsidiary,
                nextfield: transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration
            });
        }
    }
    var loadCustomerFederalTaxRegistration = function (context) {
        var fieldContent = context.newRecord.getValue({
            fieldId: transaction_1.TransactionFields.Entity
        });
        if (fieldContent && fieldContent.length > 0) {
            var federalTaxRegistration = (0, customerEntity_1.getFederalTaxRegistrationByCustomerId)(fieldContent);
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.CustomerFederalTaxRegistration,
                value: federalTaxRegistration,
                ignoreFieldChange: true
            });
        }
    };
    exports.loadCustomerFederalTaxRegistration = loadCustomerFederalTaxRegistration;
    var loadSubsidiaryFederalTaxRegistration = function (context) {
        var fieldContent = context.newRecord.getValue({
            fieldId: transaction_1.TransactionFields.Subsidiary
        });
        if (fieldContent && fieldContent.length > 0) {
            var federalTaxRegistration = (0, subsidiaryEntity_1.getFederalTaxRegistrationBySubsidiaryId)(fieldContent);
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                value: federalTaxRegistration,
                ignoreFieldChange: true
            });
        }
    };
    exports.loadSubsidiaryFederalTaxRegistration = loadSubsidiaryFederalTaxRegistration;
    var loadVendorFederalTaxRegistration = function (context) {
        var fieldContent = context.newRecord.getValue({
            fieldId: transaction_1.TransactionFields.Entity
        });
        if (fieldContent && fieldContent.length > 0) {
            var federalTaxRegistration = (0, vendorEntity_1.getVendorFederalTaxRegistration)(fieldContent);
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.VendorFederalTaxRegistration,
                value: federalTaxRegistration,
                ignoreFieldChange: true
            });
        }
    };
    exports.loadVendorFederalTaxRegistration = loadVendorFederalTaxRegistration;
    var correctionLetterFederalTaxRegistrationFieldsBasedOnSourceTransaction = function (context) {
        if (context.newRecord.type !== correctionLetter_1.CorrectionLetterCustomTransactionType)
            return "";
        return (0, transactionClientLib_1.isCorrectionLetterSourceTransactionPurchase)(context.newRecord.id)
            ? transaction_1.TransactionFields.VendorFederalTaxRegistration
            : transaction_1.TransactionFields.CustomerFederalTaxRegistration;
    };
    exports.correctionLetterFederalTaxRegistrationFieldsBasedOnSourceTransaction = correctionLetterFederalTaxRegistrationFieldsBasedOnSourceTransaction;
});
