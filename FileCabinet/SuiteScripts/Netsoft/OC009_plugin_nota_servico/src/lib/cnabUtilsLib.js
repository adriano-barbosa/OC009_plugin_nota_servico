/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/search", "../entity/cnabTypeOfPaymentEntity", "./roundingLib", "./stringFormatterLib", "./dateTimeClientLib", "./formatLib", "./installmentsLib", "../types/cnabGenerationPurpose", "../types/installment", "../types/paymentMethod", "../types/transaction"], function (require, exports, search, cnabTypeOfPaymentEntity_1, roundingLib_1, stringFormatterLib_1, dateTimeClientLib_1, formatLib_1, installmentsLib_1, cnabGenerationPurpose_1, installment_1, paymentMethod_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setHasEmployee = exports.setHasVendor = exports.getCnab400SavedSearchExtraColumns = exports.customizeCnab400SavedSearch = exports.getStartEndDateFilterExpression = exports.buildFilterFormulasFromInstallmentAndTransactionIds = exports.getInstallmentKeyFilterExpression = exports.addSalesDiscountToAmount = exports.parsePaymentDataForCnab400 = exports.getDeadlineForGrantingDiscountDate = exports.getInterestDate = exports.getFineDate = exports.getDueDate = exports.getRemittanceOccurrenceCodeByGenerationPurpose = exports.getInterestAmountWhenIsSegmentJ = exports.getFineAmountWhenIsSegmentJ = exports.formatCnabDeliveryFileName = exports.getPayeePaymentPreferenceIds = exports.replaceLfLineBreakToCrLf = exports.getPaymentDate = exports.getHeaderJFormula = exports.formatAmount = exports.removeStateFromCityName = exports.generateNumberDigitConferenceBradesco = exports.installmentsArrayToObject = exports.convertTaxOrUtilityBillNumericIdentificationToBarcode = exports.convertBankslipNumericIdentificationToBarcode = exports.getExpirationFactor = exports.module11Santander = exports.module11Bradesco = exports.module11 = exports.module10 = exports.Cnab240SavedSearchFields = exports.RemittanceOccurrenceCode = exports.FormulaFieldsEnum = void 0;
    var FormulaFieldsEnum;
    (function (FormulaFieldsEnum) {
        FormulaFieldsEnum["DUE_DATE"] = "formulatext";
        FormulaFieldsEnum["DEADLINE_FOR_GRANTING_DISCOUNT"] = "formulatext_12";
        FormulaFieldsEnum["INTEREST_DATE"] = "formulatext_13";
        FormulaFieldsEnum["FINE_DATE"] = "formulatext_14";
        FormulaFieldsEnum["DAYS_UNITL_FINE"] = "formulatext_15";
        FormulaFieldsEnum["DAYS_FOR_GRANTING_DISCOUNT"] = "formulatext_16";
    })(FormulaFieldsEnum = exports.FormulaFieldsEnum || (exports.FormulaFieldsEnum = {}));
    var RemittanceOccurrenceCode;
    (function (RemittanceOccurrenceCode) {
        RemittanceOccurrenceCode["GenerateBankSlip"] = "01";
        RemittanceOccurrenceCode["WriteOff"] = "02";
        RemittanceOccurrenceCode["ChangeDueDate"] = "06";
    })(RemittanceOccurrenceCode = exports.RemittanceOccurrenceCode || (exports.RemittanceOccurrenceCode = {}));
    var Cnab240SavedSearchFields;
    (function (Cnab240SavedSearchFields) {
        Cnab240SavedSearchFields["VendorId"] = "vendor.internalid_value";
        Cnab240SavedSearchFields["VendorIsPerson"] = "vendor.isperson";
        Cnab240SavedSearchFields["VendorCompanyName"] = "vendor.companyname";
        Cnab240SavedSearchFields["VendorFirstName"] = "vendor.firstname";
        Cnab240SavedSearchFields["VendorLastName"] = "vendor.lastname";
        Cnab240SavedSearchFields["VendorFederalTaxRegistration"] = "vendor.custentity_brl_entity_t_fed_tax_reg";
        Cnab240SavedSearchFields["VendorEmail"] = "vendor.email";
        Cnab240SavedSearchFields["TransactionId"] = "id";
        Cnab240SavedSearchFields["InstallmentNumber"] = "installment.installmentnumber";
        Cnab240SavedSearchFields["InstallmentAmount"] = "installment.amountremaining";
        Cnab240SavedSearchFields["EmployeeId"] = "employee.internalid_value";
        Cnab240SavedSearchFields["EmployeeFederalTaxRegistration"] = "employee.custentity_brl_entity_t_fed_tax_reg";
        Cnab240SavedSearchFields["EmployeeFirstName"] = "employee.firstname";
        Cnab240SavedSearchFields["EmployeeLastName"] = "employee.lastname";
        Cnab240SavedSearchFields["EmployeeEmail"] = "employee.email";
    })(Cnab240SavedSearchFields = exports.Cnab240SavedSearchFields || (exports.Cnab240SavedSearchFields = {}));
    var DAYS_IN_MILISECONDS = 1000 * 3600 * 24;
    var INTEREST_DAYS = "1";
    /**
     * Calculates Module 10
     * @param {string} value Value to calculate digit
     */
    function module10(value) {
        var index;
        var mult = 2;
        var sum = 0;
        var resultString = "";
        for (index = value.length - 1; index >= 0; index--) {
            resultString = mult * parseInt(value.charAt(index), 10) + resultString;
            if (--mult < 1) {
                mult = 2;
            }
        }
        for (index = 0; index < resultString.length; index++) {
            sum = sum + parseInt(resultString.charAt(index), 10);
        }
        sum = sum % 10;
        if (sum != 0) {
            sum = 10 - sum;
        }
        return sum.toString();
    }
    exports.module10 = module10;
    /**
     * Calculates Module 11 for Itaú
     * @param {string} value Value to be checked
     * @param {number} digitQty Digit quantity to be calculated
     * @param {number} base BASE is generaly 7 or 9, which depends on the bank
     * @returns {number} 1 if result is 1, 0 or more than 9
     */
    function module11(value, digitQty, base) {
        var mult, sum, i, n, dig;
        for (n = 1; n <= digitQty; n++) {
            sum = 0;
            mult = 2;
            for (i = value.length - 1; i >= 0; i--) {
                sum += mult * parseInt(value.charAt(i), 10);
                if (++mult > base)
                    mult = 2;
            }
            dig = sum % 11;
            dig = 11 - dig;
            if (dig == 0 || dig == 1 || dig > 9)
                return 1;
        }
        return dig;
    }
    exports.module11 = module11;
    /**
     * Calculates Module 11 for Bradesco
     * @param {string} value Value to be checked
     * @param {number} digitQty Digit quantity to be calculated
     * @param {number} base BASE is generaly 7 or 9, which depends on the bank
     * @returns {number} 0 if result is 11, 'P' if result is 10 or the calculated result
     */
    function module11Bradesco(value, digitQty, base) {
        var mult, sum, i, n, dig;
        for (n = 1; n <= digitQty; n++) {
            sum = 0;
            mult = 2;
            for (i = value.length - 1; i >= 0; i--) {
                sum += mult * parseInt(value.charAt(i), 10);
                if (++mult > base)
                    mult = 2;
            }
            dig = sum % 11;
            dig = 11 - dig;
            if (dig === 11)
                return 0;
            if (dig === 10)
                return "P";
        }
        return dig;
    }
    exports.module11Bradesco = module11Bradesco;
    /**
     * Calculates Module 11 for Bradesco
     * @param {string} value Value to be checked
     * @param {number} digitQty Digit quantity to be calculated
     * @param {number} base BASE is generaly 7 or 9, which depends on the bank
     * @returns {number} 0 if the result is less than or equal to 1, 1 if result is 10 or the calculated result
     */
    function module11Santander(value, digitQty, base) {
        var mult, sum, i, n, dig;
        for (n = 1; n <= digitQty; n++) {
            sum = 0;
            mult = 2;
            for (i = value.length - 1; i >= 0; i--) {
                sum += mult * parseInt(value.charAt(i), 10);
                if (++mult > base)
                    mult = 2;
            }
            dig = sum % 11;
            if (dig == 10) {
                return 1;
            }
            if (dig <= 1) {
                return 0;
            }
            dig = 11 - dig;
        }
        return dig;
    }
    exports.module11Santander = module11Santander;
    function getExpirationFactor(date) {
        var startDate = Date.UTC(1997, 9, 7, 0, 0, 0, 0);
        var newStartDate = Date.UTC(2025, 1, 22, 0, 0, 0, 0);
        var year = date.split("/")[2];
        var month = Number(date.split("/")[1]) - 1;
        var day = date.split("/")[0];
        var dueDate = Date.UTC(year, month, day, 0, 0, 0, 0);
        if (dueDate >= newStartDate) {
            var timeDiff_1 = Math.abs(dueDate - newStartDate);
            return Math.floor(1000 + timeDiff_1 / DAYS_IN_MILISECONDS);
        }
        var timeDiff = Math.abs(dueDate - startDate);
        return Math.floor(timeDiff / DAYS_IN_MILISECONDS);
    }
    exports.getExpirationFactor = getExpirationFactor;
    /**
     * Converts the bankslip numeric identification (linha digitável) with 47 digits to a barcode 44 digits
     * @param {string} numericIdentification The bank slip numeric identification with 47 digits
     * @returns {string} The barcode with 44 digits. Returns null when the input numeric identification is not 47 chars long
     */
    function convertBankslipNumericIdentificationToBarcode(numericIdentification) {
        if (numericIdentification && numericIdentification.length === 47) {
            return (numericIdentification.substring(0, 4) +
                numericIdentification.substring(32, 47) +
                numericIdentification.substring(4, 9) +
                numericIdentification.substring(10, 20) +
                numericIdentification.substring(21, 31));
        }
        else {
            return null;
        }
    }
    exports.convertBankslipNumericIdentificationToBarcode = convertBankslipNumericIdentificationToBarcode;
    /**
     * Converts the tax or utility bill numeric identification (linha digitável) with 48 digits to a barcode 44 digits
     * @param {string} numericIdentification The tax or utility bill numeric identification with 48 digits
     * @returns {string} The barcode with 44 digits. Returns null when the input numeric identification is not 48 chars long
     */
    function convertTaxOrUtilityBillNumericIdentificationToBarcode(numericIdentification) {
        if (numericIdentification && numericIdentification.length === 48) {
            return (numericIdentification.substring(0, 11) +
                numericIdentification.substring(12, 23) +
                numericIdentification.substring(24, 35) +
                numericIdentification.substring(36, 47));
        }
        else {
            return null;
        }
    }
    exports.convertTaxOrUtilityBillNumericIdentificationToBarcode = convertTaxOrUtilityBillNumericIdentificationToBarcode;
    function installmentsArrayToObject(installmentsAndTransactionIds) {
        var installmentsObject = {};
        if (installmentsAndTransactionIds) {
            installmentsAndTransactionIds.forEach(function (installmentReference) {
                var installmentReferenceSplit = installmentReference.split("|");
                var invoiceId = installmentReferenceSplit[0];
                var installmentNumber = Number(installmentReferenceSplit[1]);
                if (!installmentsObject[invoiceId]) {
                    installmentsObject[invoiceId] = [];
                }
                installmentsObject[invoiceId].push(installmentNumber);
            });
        }
        return installmentsObject;
    }
    exports.installmentsArrayToObject = installmentsArrayToObject;
    function generateNumberDigitConferenceBradesco(ournumber, billingPortfolioCode) {
        var nossoNumero = (0, stringFormatterLib_1.padStart)(ournumber, "0", 11);
        var billingPorfolioCode = billingPortfolioCode ? (0, stringFormatterLib_1.padStart)(billingPortfolioCode.substring(0, 3), "0", 3) : "000";
        var calculationValue = "".concat(billingPorfolioCode).concat(nossoNumero);
        return String(module11Bradesco(calculationValue, 1, 7));
    }
    exports.generateNumberDigitConferenceBradesco = generateNumberDigitConferenceBradesco;
    function removeStateFromCityName(city) {
        if (!city)
            return "";
        var dashIndex = city.lastIndexOf(" -");
        return dashIndex > -1 ? city.substring(0, dashIndex) : city;
    }
    exports.removeStateFromCityName = removeStateFromCityName;
    /**
     * Format a string amount without dots or commas to a value with 2 decimals
     * @param {string} amount String amount value
     * @returns {number} A value with 2 decimals points
     */
    var formatAmount = function (amount) {
        var integerPart = amount.substring(0, amount.length - 2);
        var decimalPart = amount.substring(amount.length - 2);
        return Number("".concat(integerPart, ".").concat(decimalPart));
    };
    exports.formatAmount = formatAmount;
    /**
     * Creates a formula to filter installments for CNAB 240 segment J
     * @param {PaymentMethodsIdMap} paymentMethodsMap Key/valu object with payment methods
     * @param {string} pixQrCodeExternalId PIX QR Code type of payment external ID
     * @returns {string} An oracle formula to be applied on search
     */
    var getHeaderJFormula = function (paymentMethodsMap, pixQrCodeExternalId) {
        var pixQrCodeCnabTypeOfPaymentId = (0, cnabTypeOfPaymentEntity_1.getCnabTypeOfPaymentByExternalId)(pixQrCodeExternalId);
        // (PaymentMethod = Bank Slip) OR (PaymentMethod = BankTransfer AND TypeOfPayment = PIX QR-Code)
        var paymentMethodField = "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, ".id})");
        var typeOfPaymentField = "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.TypeOfPayment, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.TypeOfPayment, ".id})");
        var bankSlip = paymentMethodsMap[paymentMethod_1.PaymentMethodEnum.BankSlip];
        var bankTransfer = paymentMethodsMap[paymentMethod_1.PaymentMethodEnum.BankTransfer];
        return "case when (".concat(paymentMethodField, " = ").concat(bankSlip, " or (").concat(paymentMethodField, " = ").concat(bankTransfer, " and ").concat(typeOfPaymentField, " = ").concat(pixQrCodeCnabTypeOfPaymentId, ")) then 'yes' else 'no' end");
    };
    exports.getHeaderJFormula = getHeaderJFormula;
    var getPaymentDate = function (row, paymentData) {
        if (paymentData[row["installmentKey"]]) {
            var isoDate = paymentData[row["installmentKey"]]["paymentDate"];
            return "".concat(isoDate.split("-")[2]).concat(isoDate.split("-")[1]).concat(isoDate.split("-")[0]);
        }
        return row[FormulaFieldsEnum.DUE_DATE];
    };
    exports.getPaymentDate = getPaymentDate;
    var replaceLfLineBreakToCrLf = function (content) {
        if (!content || typeof content !== "string") {
            return content;
        }
        return content.replace(/\n/g, "\r\n");
    };
    exports.replaceLfLineBreakToCrLf = replaceLfLineBreakToCrLf;
    var getPayeePaymentPreferenceIds = function (ids, type) {
        var vendorPaymentPreferenceIds = [];
        Object.keys(ids).forEach(function (index) {
            if (ids[index].type === type) {
                vendorPaymentPreferenceIds.push(ids[index].id);
            }
        });
        return vendorPaymentPreferenceIds;
    };
    exports.getPayeePaymentPreferenceIds = getPayeePaymentPreferenceIds;
    var formatCnabDeliveryFileName = function (fileName) {
        var fileProcessingRequestId = fileName ? fileName.split("_")[0].slice(-7) : "";
        if (!hasOnlyNumbers(fileProcessingRequestId)) {
            fileProcessingRequestId = getDateAsHoursMinutesSeconds();
        }
        return "R".concat(fileProcessingRequestId, ".txt");
    };
    exports.formatCnabDeliveryFileName = formatCnabDeliveryFileName;
    function hasOnlyNumbers(value) {
        return /^\d+$/.test(value);
    }
    function getDateAsHoursMinutesSeconds() {
        var date = new Date();
        return "".concat(date.getHours()).concat(date.getMinutes()).concat(date.getSeconds());
    }
    function getFineAmountWhenIsSegmentJ(isSourceHeaderJ, installment) {
        return isSourceHeaderJ ? Number(installment.fineAmount || 0) : 0;
    }
    exports.getFineAmountWhenIsSegmentJ = getFineAmountWhenIsSegmentJ;
    function getInterestAmountWhenIsSegmentJ(isSourceHeaderJ, installment) {
        return isSourceHeaderJ ? Number(installment.interestAmount || 0) : 0;
    }
    exports.getInterestAmountWhenIsSegmentJ = getInterestAmountWhenIsSegmentJ;
    function getRemittanceOccurrenceCodeByGenerationPurpose(generationPurpose) {
        var _a;
        var remittanceOccurrenceCodeMap = (_a = {},
            _a[cnabGenerationPurpose_1.CnabGenerationPurposeValues.GenerateBankSlip] = RemittanceOccurrenceCode.GenerateBankSlip,
            _a[cnabGenerationPurpose_1.CnabGenerationPurposeValues.WriteOff] = RemittanceOccurrenceCode.WriteOff,
            _a[cnabGenerationPurpose_1.CnabGenerationPurposeValues.ChangeDueDate] = RemittanceOccurrenceCode.ChangeDueDate,
            _a);
        return remittanceOccurrenceCodeMap[generationPurpose] || RemittanceOccurrenceCode.GenerateBankSlip;
    }
    exports.getRemittanceOccurrenceCodeByGenerationPurpose = getRemittanceOccurrenceCodeByGenerationPurpose;
    function getDueDate(row, cnabDeliveryFile) {
        var _a;
        var paymentData = (0, exports.parsePaymentDataForCnab400)(cnabDeliveryFile.paymentData);
        if (cnabDeliveryFile.generationPurpose === cnabGenerationPurpose_1.CnabGenerationPurposeValues.ChangeDueDate) {
            var dueDate = (_a = paymentData === null || paymentData === void 0 ? void 0 : paymentData[row["installmentKey"]]) === null || _a === void 0 ? void 0 : _a.dueDate;
            if (dueDate) {
                return formatIsoDateToDDMMYY(dueDate);
            }
        }
        return row[FormulaFieldsEnum.DUE_DATE];
    }
    exports.getDueDate = getDueDate;
    function getFineDate(row, cnabDeliveryFile) {
        var _a;
        var paymentData = (0, exports.parsePaymentDataForCnab400)(cnabDeliveryFile.paymentData);
        if (cnabDeliveryFile.generationPurpose === cnabGenerationPurpose_1.CnabGenerationPurposeValues.ChangeDueDate) {
            var dueDate = (_a = paymentData === null || paymentData === void 0 ? void 0 : paymentData[row["installmentKey"]]) === null || _a === void 0 ? void 0 : _a.dueDate;
            if (dueDate) {
                var dueDateWithDaysUntilFine = addDaysToIsoDueDate(dueDate, row[FormulaFieldsEnum.DAYS_UNITL_FINE]);
                return formatDateToDDMMYYYY(dueDateWithDaysUntilFine);
            }
        }
        return row[FormulaFieldsEnum.FINE_DATE];
    }
    exports.getFineDate = getFineDate;
    function getInterestDate(row, cnabDeliveryFile) {
        var _a;
        var paymentData = (0, exports.parsePaymentDataForCnab400)(cnabDeliveryFile.paymentData);
        if (cnabDeliveryFile.generationPurpose === cnabGenerationPurpose_1.CnabGenerationPurposeValues.ChangeDueDate) {
            var dueDate = (_a = paymentData === null || paymentData === void 0 ? void 0 : paymentData[row["installmentKey"]]) === null || _a === void 0 ? void 0 : _a.dueDate;
            if (dueDate) {
                var dueDateWithInterest = addDaysToIsoDueDate(dueDate, INTEREST_DAYS);
                return formatDateToDDMMYY(dueDateWithInterest);
            }
        }
        return row[FormulaFieldsEnum.INTEREST_DATE];
    }
    exports.getInterestDate = getInterestDate;
    function getDeadlineForGrantingDiscountDate(row, cnabDeliveryFile) {
        var _a;
        var paymentData = (0, exports.parsePaymentDataForCnab400)(cnabDeliveryFile.paymentData);
        if (cnabDeliveryFile.generationPurpose === cnabGenerationPurpose_1.CnabGenerationPurposeValues.ChangeDueDate) {
            var dueDate = (_a = paymentData === null || paymentData === void 0 ? void 0 : paymentData[row["installmentKey"]]) === null || _a === void 0 ? void 0 : _a.dueDate;
            if (dueDate) {
                var dueDateWithInterest = decreaseDaysFromIsoDueDate(dueDate, row[FormulaFieldsEnum.DAYS_FOR_GRANTING_DISCOUNT]);
                return formatDateToDDMMYY(dueDateWithInterest);
            }
        }
        return row[FormulaFieldsEnum.DEADLINE_FOR_GRANTING_DISCOUNT];
    }
    exports.getDeadlineForGrantingDiscountDate = getDeadlineForGrantingDiscountDate;
    var parsePaymentDataForCnab400 = function (paymentData) {
        try {
            return JSON.parse(paymentData);
        }
        catch (_e) {
            return {};
        }
    };
    exports.parsePaymentDataForCnab400 = parsePaymentDataForCnab400;
    function addDaysToIsoDueDate(isoDueDate, days) {
        var _a = isoDueDate.split("-"), year = _a[0], month = _a[1], day = _a[2];
        var dueDate = new Date(Number(year), Number(month) - 1, Number(day));
        dueDate.setDate(dueDate.getDate() + Number(days));
        return dueDate;
    }
    function decreaseDaysFromIsoDueDate(isoDueDate, days) {
        var _a = isoDueDate.split("-"), year = _a[0], month = _a[1], day = _a[2];
        var dueDate = new Date(Number(year), Number(month) - 1, Number(day));
        dueDate.setDate(dueDate.getDate() - Number(days));
        return dueDate;
    }
    function formatDateToDDMMYYYY(date) {
        var day = "0".concat(date.getDate()).slice(-2);
        var month = "0".concat(date.getMonth() + 1).slice(-2);
        var year = date.getFullYear().toString();
        return "".concat(day).concat(month).concat(year);
    }
    function formatDateToDDMMYY(date) {
        var day = "0".concat(date.getDate()).slice(-2);
        var month = "0".concat(date.getMonth() + 1).slice(-2);
        var year = date.getFullYear().toString();
        return "".concat(day).concat(month).concat(year.substring(year.length - 2));
    }
    function formatIsoDateToDDMMYY(isoDate) {
        var _a = isoDate.split("-"), year = _a[0], month = _a[1], day = _a[2];
        return "".concat(day).concat(month).concat(year.substring(year.length - 2));
    }
    function addSalesDiscountToAmount(amount, salesDiscount) {
        var amountWithSalesDiscount = (0, roundingLib_1.sum)(amount, salesDiscount);
        return amountWithSalesDiscount.toFixed(2);
    }
    exports.addSalesDiscountToAmount = addSalesDiscountToAmount;
    function getInstallmentKeyFilterFormulas(installmentsAndTransactionIds) {
        var formulas = [];
        var FORMULA_MAX_LENGTH = 3800;
        var formulaKeysLength = 0;
        var formulaKeys = "";
        installmentsAndTransactionIds.forEach(function (installmentKey) {
            var installmentKeyLength = installmentKey.length;
            if (formulaKeysLength + installmentKeyLength + 3 > FORMULA_MAX_LENGTH) {
                //prettier-ignore
                formulas.push("case when CONCAT(CONCAT({internalid},'|'),COALESCE({installment.installmentnumber}, ".concat(installment_1.DefaultInstallmentNumber, ")) IN (").concat(formulaKeys.slice(0, -1), ") then 'yes' else 'no' end"));
                formulaKeys = "";
                formulaKeysLength = 0;
            }
            formulaKeys += "'".concat(installmentKey, "',");
            formulaKeysLength += installmentKeyLength + 3;
        });
        if (formulaKeys !== "") {
            formulas.push("case when CONCAT(CONCAT({internalid},'|'),COALESCE({installment.installmentnumber}, ".concat(installment_1.DefaultInstallmentNumber, ")) IN (").concat(formulaKeys.slice(0, -1), ") then 'yes' else 'no' end"));
        }
        return formulas;
    }
    function convertToArrayInstallmentAndTransactionIds(installmentAndTransactionObject) {
        var installmentTransactionArray = [];
        Object.keys(installmentAndTransactionObject).forEach(function (transactionId) {
            installmentAndTransactionObject[transactionId].forEach(function (installmentNumber) {
                installmentTransactionArray.push("".concat(transactionId, "|").concat(installmentNumber));
            });
        });
        return installmentTransactionArray;
    }
    function getInstallmentKeyFilterExpression(transactionIdsAndInstallmentNumbers, existingFilters) {
        var installmentsAndTransactionIds = convertToArrayInstallmentAndTransactionIds(transactionIdsAndInstallmentNumbers);
        return buildFilterFormulasFromInstallmentAndTransactionIds(installmentsAndTransactionIds, existingFilters);
    }
    exports.getInstallmentKeyFilterExpression = getInstallmentKeyFilterExpression;
    function buildFilterFormulasFromInstallmentAndTransactionIds(installmentsAndTransactionIds, existingFilters, excludeInstallments) {
        if (excludeInstallments === void 0) { excludeInstallments = false; }
        var formulasOperator = excludeInstallments ? "AND" : "OR";
        var searchValue = excludeInstallments ? "no" : "yes";
        if (installmentsAndTransactionIds && installmentsAndTransactionIds.length > 0) {
            var counter_1 = 0;
            var filterFormulas = getInstallmentKeyFilterFormulas(installmentsAndTransactionIds);
            var formulasQty_1 = filterFormulas.length;
            var filters_1 = [];
            if (formulasQty_1 > 0) {
                filterFormulas.forEach(function (formula) {
                    counter_1++;
                    filters_1.push(["formulatext: ".concat(formula), search.Operator.IS, searchValue]);
                    if (counter_1 < formulasQty_1) {
                        filters_1.push(formulasOperator);
                    }
                });
            }
            if (existingFilters) {
                return [existingFilters, "AND", filters_1];
            }
            else {
                return [filters_1];
            }
        }
        return null;
    }
    exports.buildFilterFormulasFromInstallmentAndTransactionIds = buildFilterFormulasFromInstallmentAndTransactionIds;
    function getStartEndDateFilterExpression(existingFilters, startDate, endDate) {
        var filters = existingFilters;
        if (startDate && endDate) {
            filters = [
                filters,
                "AND",
                [
                    "formuladate: COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})"),
                    search.Operator.WITHIN,
                    [(0, dateTimeClientLib_1.getUserFormattedDateFromDate)(startDate), (0, dateTimeClientLib_1.getUserFormattedDateFromDate)(endDate)]
                ]
            ];
        }
        return filters;
    }
    exports.getStartEndDateFilterExpression = getStartEndDateFilterExpression;
    function customizeCnab400SavedSearch(request, sourceSearch) {
        var installmentsAndTransactionIds = request.requestParams["installmentsAndTransactionIds"];
        if (installmentsAndTransactionIds && installmentsAndTransactionIds.length > 0) {
            var filters = getStartEndDateFilterExpression([
                [transaction_1.TransactionStandardFields.Type, search.Operator.ANYOF, installment_1.SearchTransactionType.Invoice],
                "AND",
                [transaction_1.TransactionStandardFields.MainLine, search.Operator.IS, "T"]
            ], (0, formatLib_1.parseDateValue)(request.startDate), (0, formatLib_1.parseDateValue)(request.endDate));
            sourceSearch.filterExpression = getInstallmentKeyFilterExpression(installmentsArrayToObject(installmentsAndTransactionIds), filters);
        }
        addCnab400SavedSearchExtraColumns(sourceSearch);
    }
    exports.customizeCnab400SavedSearch = customizeCnab400SavedSearch;
    function getCnab400SavedSearchExtraColumns(row, salesDiscountMap, installmentKey) {
        var installment = {
            fine: (0, roundingLib_1.multiply)(row[installment_1.SearchInstallmentsFormulas.Fine] || 0, 100),
            dailyInterest: (0, roundingLib_1.multiply)(row[installment_1.SearchInstallmentsFormulas.DailyInterest] || 0, 100),
            amount: row[installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining],
            nossoNumero: row[installment_1.SearchInstallmentsFormulas.NossoNumero],
            nossoNumeroDV: row[installment_1.SearchInstallmentsFormulas.NossoNumeroDV],
            salesDiscount: salesDiscountMap[installmentKey] || 0
        };
        return installment;
    }
    exports.getCnab400SavedSearchExtraColumns = getCnab400SavedSearchExtraColumns;
    function addCnab400SavedSearchExtraColumns(sourceSearch) {
        var columns = [
            {
                name: installment_1.SearchInstallmentsFormulas.Fine,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.Fine, "}, {").concat(transaction_1.TransactionCnabPaymentFields.Fine, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DailyInterest,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DailyInterest, "}, {").concat(transaction_1.TransactionCnabPaymentFields.DailyInterest, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.NossoNumero,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.NossoNumero, "}, {").concat(transaction_1.TransactionFields.NossoNumero, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.NossoNumeroDV,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.NossoNumeroDv, "}, {").concat(transaction_1.TransactionFields.NossoNumeroCheckDigit, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormula)()
            }
        ];
        sourceSearch.columns = sourceSearch.columns.concat(columns);
    }
    function setHasVendor(hasVendor, row) {
        if (row[Cnab240SavedSearchFields.VendorId]) {
            hasVendor = true;
        }
        return hasVendor;
    }
    exports.setHasVendor = setHasVendor;
    function setHasEmployee(hasEmployee, row) {
        if (row[Cnab240SavedSearchFields.EmployeeId]) {
            hasEmployee = true;
        }
        return hasEmployee;
    }
    exports.setHasEmployee = setHasEmployee;
});
