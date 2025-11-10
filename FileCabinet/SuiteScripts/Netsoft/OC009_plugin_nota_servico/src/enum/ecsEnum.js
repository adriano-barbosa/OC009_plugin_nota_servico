/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PersonTypeEnum = exports.PaymentTypeEnum = exports.IntermediaryIndicatorEnum = exports.GnreFormTypeEnum = exports.GnreItemTaxAmountTypeEnum = exports.GnreCalculationPeriodReferenceIndicatorEnum = exports.DocumentTypeEnum = exports.ReferencedDocumentTypeEnum = exports.ImportModeEnum = exports.TransportationMethodEnum = exports.IssEnforceabilityIndicatorEnum = void 0;
    var IssEnforceabilityIndicatorEnum;
    (function (IssEnforceabilityIndicatorEnum) {
        IssEnforceabilityIndicatorEnum["Chargeable"] = "1";
        IssEnforceabilityIndicatorEnum["NoIncidence"] = "2";
        IssEnforceabilityIndicatorEnum["Exemption"] = "3";
        IssEnforceabilityIndicatorEnum["Export"] = "4";
        IssEnforceabilityIndicatorEnum["Immune"] = "5";
        IssEnforceabilityIndicatorEnum["EnforceabilitySuspendedByCourtDecision"] = "6";
        IssEnforceabilityIndicatorEnum["EnforceabilitySuspendedByAdminProcess"] = "7";
        IssEnforceabilityIndicatorEnum["TaxableOutsideTheCity"] = "8";
    })(IssEnforceabilityIndicatorEnum = exports.IssEnforceabilityIndicatorEnum || (exports.IssEnforceabilityIndicatorEnum = {}));
    var TransportationMethodEnum;
    (function (TransportationMethodEnum) {
        TransportationMethodEnum["Maritime"] = "1";
        TransportationMethodEnum["Fluvial"] = "2";
        TransportationMethodEnum["Lake"] = "3";
        TransportationMethodEnum["Air"] = "4";
        TransportationMethodEnum["Postal"] = "5";
        TransportationMethodEnum["Railroad"] = "6";
        TransportationMethodEnum["Road"] = "7";
    })(TransportationMethodEnum = exports.TransportationMethodEnum || (exports.TransportationMethodEnum = {}));
    var ImportModeEnum;
    (function (ImportModeEnum) {
        ImportModeEnum["YourOwn"] = "1";
        ImportModeEnum["Command"] = "2";
        ImportModeEnum["Order"] = "3";
    })(ImportModeEnum = exports.ImportModeEnum || (exports.ImportModeEnum = {}));
    var ReferencedDocumentTypeEnum;
    (function (ReferencedDocumentTypeEnum) {
        ReferencedDocumentTypeEnum["NFeOrNFCe"] = "0";
        ReferencedDocumentTypeEnum["NF"] = "1";
        ReferencedDocumentTypeEnum["CTe"] = "2";
        ReferencedDocumentTypeEnum["ECF"] = "3";
    })(ReferencedDocumentTypeEnum = exports.ReferencedDocumentTypeEnum || (exports.ReferencedDocumentTypeEnum = {}));
    var DocumentTypeEnum;
    (function (DocumentTypeEnum) {
        DocumentTypeEnum["Incoming"] = "0";
        DocumentTypeEnum["Outgoing"] = "1";
    })(DocumentTypeEnum = exports.DocumentTypeEnum || (exports.DocumentTypeEnum = {}));
    var GnreCalculationPeriodReferenceIndicatorEnum;
    (function (GnreCalculationPeriodReferenceIndicatorEnum) {
        GnreCalculationPeriodReferenceIndicatorEnum["Monthly"] = "0";
        GnreCalculationPeriodReferenceIndicatorEnum["FirstHalfOfMonth"] = "1";
        GnreCalculationPeriodReferenceIndicatorEnum["SecondHalfOfMonth"] = "2";
        GnreCalculationPeriodReferenceIndicatorEnum["FirstTenDaysOfMonth"] = "3";
        GnreCalculationPeriodReferenceIndicatorEnum["SecondTenDaysOfMonth"] = "4";
        GnreCalculationPeriodReferenceIndicatorEnum["ThirdTenDaysOfMonth"] = "5";
    })(GnreCalculationPeriodReferenceIndicatorEnum = exports.GnreCalculationPeriodReferenceIndicatorEnum || (exports.GnreCalculationPeriodReferenceIndicatorEnum = {}));
    var GnreItemTaxAmountTypeEnum;
    (function (GnreItemTaxAmountTypeEnum) {
        GnreItemTaxAmountTypeEnum["ICMSMain"] = "11";
        GnreItemTaxAmountTypeEnum["FCPMain"] = "12";
        GnreItemTaxAmountTypeEnum["ICMSTotal"] = "21";
        GnreItemTaxAmountTypeEnum["FCPTotal"] = "22";
        GnreItemTaxAmountTypeEnum["ICMSFine"] = "31";
        GnreItemTaxAmountTypeEnum["FCPFine"] = "32";
        GnreItemTaxAmountTypeEnum["ICMSInterest"] = "41";
        GnreItemTaxAmountTypeEnum["FCPInterest"] = "42";
        GnreItemTaxAmountTypeEnum["ICMSRestatement"] = "51";
        GnreItemTaxAmountTypeEnum["FCPRestatement"] = "52";
    })(GnreItemTaxAmountTypeEnum = exports.GnreItemTaxAmountTypeEnum || (exports.GnreItemTaxAmountTypeEnum = {}));
    var GnreFormTypeEnum;
    (function (GnreFormTypeEnum) {
        GnreFormTypeEnum["Simple"] = "0";
        GnreFormTypeEnum["MultipleSourceDocument"] = "1";
        GnreFormTypeEnum["MultipleRevenue"] = "2";
    })(GnreFormTypeEnum = exports.GnreFormTypeEnum || (exports.GnreFormTypeEnum = {}));
    var IntermediaryIndicatorEnum;
    (function (IntermediaryIndicatorEnum) {
        IntermediaryIndicatorEnum["NoIntermediaryOperation"] = "0";
        IntermediaryIndicatorEnum["WebsiteOrThirdPartyOperation"] = "1";
    })(IntermediaryIndicatorEnum = exports.IntermediaryIndicatorEnum || (exports.IntermediaryIndicatorEnum = {}));
    var PaymentTypeEnum;
    (function (PaymentTypeEnum) {
        PaymentTypeEnum["Money"] = "01";
        PaymentTypeEnum["Check"] = "02";
        PaymentTypeEnum["CreditCard"] = "03";
        PaymentTypeEnum["DebitCard"] = "04";
        PaymentTypeEnum["StoreCredit"] = "05";
        PaymentTypeEnum["FoodVoucher"] = "10";
        PaymentTypeEnum["MealVoucher"] = "11";
        PaymentTypeEnum["GiftVoucher"] = "12";
        PaymentTypeEnum["FuelVoucher"] = "13";
        PaymentTypeEnum["CommercialDuplicate"] = "14";
        PaymentTypeEnum["BankSlip"] = "15";
        PaymentTypeEnum["BankDeposit"] = "16";
        PaymentTypeEnum["Pix"] = "17";
        PaymentTypeEnum["BankTransferDigitalWallet"] = "18";
        PaymentTypeEnum["LoyaltyProgramCashbaskVirtualCredit"] = "19";
        PaymentTypeEnum["NoPayment"] = "90";
        PaymentTypeEnum["Others"] = "99";
    })(PaymentTypeEnum = exports.PaymentTypeEnum || (exports.PaymentTypeEnum = {}));
    var PersonTypeEnum;
    (function (PersonTypeEnum) {
        PersonTypeEnum["Vendor"] = "vendor";
        PersonTypeEnum["Customer"] = "customer";
    })(PersonTypeEnum = exports.PersonTypeEnum || (exports.PersonTypeEnum = {}));
});
