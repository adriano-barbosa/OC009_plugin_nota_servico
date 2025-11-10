/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/search", "../enum/certifiedEDocumentStatusEnum", "../lib/ecsAPILib", "../lib/logUtilsLib", "../lib/transactionLib", "../types/address", "../types/cest", "../types/cfop", "../types/city", "../types/correctionLetter", "../types/crtCode", "../types/customer", "./dao", "../types/eiTemplate", "../types/estimatedTax", "../types/ipiLegalFramingCode", "../types/itemCode", "../types/item", "../types/shippingServiceType", "../types/subsidiary", "../types/taxMapping", "../types/taxType", "../types/transactionNature", "../types/vendor", "../types/deliveryJournal", "../lib/roundingLib", "../types/modeOfImport", "../types/importBill", "../types/expenseCategory", "../types/internationalTransportationMethod", "../lib/eDocumentNumberVoidingLib", "./numberVoidingRequestDAO", "./numberVoidingProcessDAO", "N/query", "../types/taxCode", "../lib/sleAPILib", "../types/gnreRevenueCode", "../types/gnreRevenueInformation", "../types/brazilState", "../types/gnreRevenueBreakdown", "../entity/customFieldEntity", "../types/lineOfBusiness", "../types/unitsOfMeasure", "../types/countryCodeMapping", "../types/country", "../types/installment", "../types/location", "../entity/locationEntity", "../types/cancellationJournal", "../types/dao", "../types/eDocumentCancellation", "../types/eDocumentCategory", "../types/gnreSubsidiaryPreferences", "../types/goodsReturn", "../types/itemOrigin", "../types/outboundDelivery", "../types/specialTaxRegime", "../types/taxAssessment", "../types/term", "../types/termCustomFields", "./importBillDAO", "../types/inboundDelivery", "../types/transaction", "../const/translationKeys", "../translator/translator", "./entityDAO", "../types/job", "../types/cnae", "../types/paymentFileStatus", "../types/gnreProductCode", "../lib/stringFormatterLib", "../types/employee", "../types/accountBook"], function (require, exports, tslib_1, search, certifiedEDocumentStatusEnum_1, ecsAPILib_1, logUtilsLib_1, transactionLib_1, address_1, cest_1, cfop_1, city_1, correctionLetter_1, crtCode_1, customer_1, dao_1, eiTemplate_1, estimatedTax_1, ipiLegalFramingCode_1, itemCode_1, item_1, shippingServiceType_1, subsidiary_1, taxMapping_1, taxType_1, transactionNature_1, vendor_1, deliveryJournal_1, roundingLib_1, modeOfImport_1, importBill_1, expenseCategory_1, internationalTransportationMethod_1, eDocumentNumberVoidingLib_1, numberVoidingRequestDAO_1, numberVoidingProcessDAO_1, query, taxCode_1, sleAPILib_1, gnreRevenueCode_1, gnreRevenueInformation_1, brazilState_1, gnreRevenueBreakdown_1, customFieldEntity_1, lineOfBusiness_1, unitsOfMeasure_1, countryCodeMapping_1, country_1, installment_1, location_1, locationEntity_1, cancellationJournal_1, dao_2, eDocumentCancellation_1, eDocumentCategory_1, gnreSubsidiaryPreferences_1, goodsReturn_1, itemOrigin_1, outboundDelivery_1, specialTaxRegime_1, taxAssessment_1, term_1, termCustomFields_1, importBillDAO_1, inboundDelivery_1, transaction_1, translationKeys_1, translator_1, entityDAO_1, job_1, cnae_1, paymentFileStatus_1, gnreProductCode_1, stringFormatterLib_1, employee_1, accountBook_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryTransactionsDataForBankingIntegration = exports.queryPaymentFileStatusByTransactionIdAndInstallment = exports.setVoidedTransactionEDocumentStatusFields = exports.queryTransactionTypeById = exports.queryTransactionAccountId = exports.searchTransactionPaymentData = exports.setTransactionInstallmentFields = exports.setCsrfIrrfPjWithheldAmount = exports.queryItemsQuantityFromVendorBillByVendorReturnAuth = exports.queryAcccessKeyFromTransaction = exports.queryBillableByTransactionLine = exports.queryTransactionWithAccessKey = exports.queryEntityIdByTransactionId = exports.setCnabPaymentFields = exports.applyVendorPrepaymentCustomFields = exports.searchTransactionAmountRemaining = exports.queryTransactionRecordType = exports.queryTransactionHasGnreTaxes = exports.setEDocumentNumberEmpty = exports.queryTransactionVoided = exports.queryTransactionEDocNumbersToVoid = exports.assignNewNumberSubmitFields = exports.queryAfrmmExpenseAmount = exports.queryTermByTransactionId = exports.processDeliveryTransformQuery = exports.queryDeliveryTransactionTransformData = exports.queryVendorCreditTransformData = exports.queryImportBillTransformData = exports.queryJournalLinesCreationData = exports.queryCfopSuggestionTransactionData = exports.queryTransactionEDocumentFileIds = exports.setTransactionPdfFileField = exports.queryTransactionEITemplate = exports.queryTransactionEDocumentCategory = exports.queryTransactionEDocumentStatusAndCategory = exports.getEntityFieldId = exports.incrementEDocBulkNumberEcsAPI = exports.incrementSeriesDocumentNumberEcsAPI = exports.listSeriesFromTaxAuthorityEcsAPI = exports.setDocumentNumber = exports.setDefaultGnreEDocumentStatusFields = exports.getDefaultTransactionEDocumentStatusFields = exports.getTransactionStatusFromEDocumentStatus = exports.setCanceledTransactionEDocumentFields = exports.setInvoiceBulkNumber = exports.setCertifiedGnreEDocumentStatusFields = exports.getCertifiedTransactionEDocumentStatusFields = exports.queryTransactionCorrectionLetterFields = exports.queryCorrectionLetterSourceTransactionType = exports.querySourceTransactionData = exports.queryTransactionEDocumentStatus = exports.queryTransactionGnreEDocumentStatus = exports.queryTransactionCustomDataSourceFieldsSuiteQL = exports.isTransactionWithCreditOption = exports.queryGnreCustomDataSourceFields = void 0;
    var queryGnreCustomDataSourceFields = function (transactionId) {
        if (transactionId == null)
            return [];
        var transactionType = (0, exports.queryTransactionTypeById)(transactionId);
        var isIncoming = (0, transactionLib_1.isIncomingTransaction)(transactionType);
        var entityTable = isIncoming ? vendor_1.VendorTable : customer_1.CustomerTable;
        var entityFields = isIncoming ? vendor_1.VendorFields : customer_1.CustomerFields;
        var gnreFavoredState = isIncoming ? "subsidiaryShippingAddress.".concat(address_1.AddressFields.State) : "shippingAddress.".concat(address_1.AddressFields.State);
        var sql = "SELECT ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, ", \n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CustomerFederalTaxRegistration, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CertifiedDocumentNumber, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.AccessKey, ",\n                        TO_CHAR(").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CreatedDate, ", 'YYYY-MM-DD\"T\"HH24:MI:SS') as ").concat(transaction_1.TransactionFields.CreatedDate, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Line, ",\n                        ").concat(cfop_1.CFOPTable, ".").concat(cfop_1.CFOPFields.Code, " AS cfop,\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Subsidiary, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.ItemType, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Rate, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.RateAmount, ",\n                        (").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Quantity, " * -1) AS ").concat(transaction_1.TransactionItemFields.Quantity, ",\n                        COALESCE(").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Memo, ",").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Description, ",").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.ItemName, ") as itemdescription,\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.TransactionDiscountItem, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.RatePercent, ",\n                        ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.ItemName, ",\n                        ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.DisplayName, ",\n                        ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.ItemCode, ",\n                        ").concat(itemCode_1.ItemCodeTable, ".").concat(itemCode_1.ItemCodeFields.Code, ",\n                        ").concat(itemCode_1.ItemCodeTable, ".").concat(itemCode_1.ItemCodeFields.Name, " as itemcodedescription,\n                        COALESCE(").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.OriginCode, ",").concat(itemOrigin_1.ItemOriginTable, ".").concat(item_1.ItemOriginFields.Name, ") as itemorigin,\n                        (").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.NetAmount, " * -1) AS ").concat(transaction_1.TransactionLineStandardFields.NetAmount, ",\n                        (").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.GrossAmount, " * -1) AS ").concat(transaction_1.TransactionLineStandardFields.GrossAmount, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.StateTaxRegistration, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.MunicipalTaxRegistration, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.CulturalSponsor, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.SuiteTaxLatamTaxRegime, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Fax, ",\n                        NVL(").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.LegalName, ", ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Name, ") AS subsidiaryname,\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.ReturnEmailAddress, " AS subsidiaryemail,\n                        ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxRate, ",\n                        ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxType, ",\n                        (").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxAmount, " * -1) AS ").concat(transaction_1.TaxDetailsFields.TaxAmount, ",\n                        ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxCode, ",\n                        ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxBasis, ",\n                        ").concat(taxType_1.TaxTypeTable, ".").concat(taxType_1.TaxTypeFields.TaxInNetAmount, ",\n                        ").concat(taxMapping_1.TaxAliasTable, ".").concat(taxMapping_1.TaxAliasFields.TaxAlias, ",\n                        ").concat(entityTable, ".").concat(entityFields.CompanyName, ",\n                        ").concat(entityTable, ".").concat(entityFields.FirstName, ",\n                        ").concat(entityTable, ".").concat(entityFields.LastName, ",\n                        ").concat(entityTable, ".").concat(entityFields.FederalTaxRegistration, ",\n                        ").concat(entityTable, ".").concat(entityFields.StateTaxRegistration, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.MunicipalTaxRegistration, ",\n                        ").concat(entityTable, ".").concat(entityFields.Type, ",\n                        ").concat(entityTable, ".").concat(entityFields.Email, ",\n                        ").concat(entityTable, ".").concat(entityFields.Phone, ",\n                        ").concat(entityTable, ".").concat(entityFields.SuframaRegistration, ",\n                        shippingAddress.").concat(address_1.AddressFields.State, " AS shippingstate,\n                        ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.Id, " AS transactionnatureid,\n                        billingAddress.").concat(address_1.AddressFields.Id, " AS billingaddressid,\n                        billingAddress.").concat(address_1.AddressFields.Zip, " AS billingzip,\n                        billingAddress.").concat(address_1.AddressFields.Street, " AS billingstreet,\n                        billingAddress.").concat(address_1.AddressFields.District, " AS billingdistrict,\n                        billingAddress.").concat(address_1.AddressFields.Complement, " AS billingcomplement,\n                        billingAddress.").concat(address_1.AddressFields.State, " AS billingstate,\n                        billingAddress.").concat(address_1.AddressFields.Number, " AS billingnumber,\n                        billingAddress.").concat(address_1.AddressFields.Country, " AS billingcountry,\n                        billingAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Code, " AS billingcountrycode,\n                        billingAddressCity.").concat(city_1.CityFields.IbgeCode, " AS billingcitycode,\n                        billingAddressCity.").concat(city_1.CityFields.Name, " AS billingcityname,\n                        billingAddressCity.").concat(city_1.CityFields.SiafiCode, " AS billingSiafiCityCode,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Zip, " AS subsidiaryzip,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Street, " AS subsidiarystreet,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.District, " AS subsidiarydistrict,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Complement, " AS subsidiarycomplement,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.State, " AS subsidiarystate,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Number, " AS subsidiarynumber,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Country, " AS subsidiarycountry,\n                        subsidiaryAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Code, " AS shippingcountrycode,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Phone, " AS subsidiaryphone,\n                        subsidiaryAddressCity.").concat(city_1.CityFields.IbgeCode, " AS subsidiarycitycode,\n                        subsidiaryAddressCity.").concat(city_1.CityFields.Name, " AS subsidiarycityname,\n                        subsidiaryAddressCity.").concat(city_1.CityFields.SiafiCode, " AS subsidiarySiafiCityCode,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Zip, " AS subsidiaryshippingzip,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Street, " AS subsidiaryshippingstreet,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.District, " AS subsidiaryshippingdistrict,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Complement, " AS subsidiaryshippingcomplement,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.State, " AS subsidiaryshippingstate,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Number, " AS subsidiaryshippingnumber,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Country, " AS subsidiaryshippingcountry,\n                        subsidiaryShippingAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Code, " AS subsidiaryshippingcountrycode,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Phone, " AS subsidiaryshippingphone,\n                        subsidiaryShippingAddressCity.").concat(city_1.CityFields.IbgeCode, " AS subsidiaryshippingcitycode,\n                        subsidiaryShippingAddressCity.").concat(city_1.CityFields.Name, " AS subsidiaryshippingcityname,\n                        subsidiaryShippingAddressCity.").concat(city_1.CityFields.SiafiCode, " AS subsidiaryshippingsiaficitycode,\n                        ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.ShippingRate, ",\n                        ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.HandlingRate, ",\n                        ").concat(gnreRevenueCode_1.GnreRevenueCodeTable, ".").concat(gnreRevenueCode_1.GnreRevenueCodeFields.Code, " AS gnrerevenuecode,\n                        ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownTable, ".").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Code, " AS gnrerevenuedetail,\n                        ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.Id, " AS ").concat(transaction_1.TransactionFields.EDocumentCategory, ",\n                        ").concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Code, " AS productcode\n                 FROM   ").concat(transaction_1.TransactionTable, " (NOLOCK) \n                 INNER JOIN ").concat(transactionNature_1.TransactionNatureTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.TransactionNature, " = ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.Id, " )\n                 INNER JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionLineStandardFields.Id, " AND \n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'F'  AND\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.IsCOGS, " = 'F'  AND\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.ItemType, " NOT IN ('TaxItem', 'ShipItem') ) \n                 INNER JOIN ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Subsidiary, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " )\n                 INNER JOIN ").concat(address_1.SubsidiaryMainAddressTable, " as subsidiaryAddressTable (NOLOCK) ON (\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.MainAddress, " = subsidiaryAddressTable.").concat(address_1.AddressFields.Id, " )\n                 LEFT JOIN ").concat(country_1.CountryTable, " AS subsidiaryMainAddressCountry (NOLOCK) ON (\n                        subsidiaryMainAddressCountry.").concat(country_1.CountryFields.Code, " = subsidiaryAddressTable.").concat(address_1.AddressFields.Country, "\n                 )                 \n                 LEFT JOIN ").concat(countryCodeMapping_1.CountryCodeMappingRecordType, " AS subsidiaryAddressCountryCode (NOLOCK) ON (\n                        subsidiaryAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Country, " = subsidiaryMainAddressCountry.").concat(country_1.CountryFields.Id, "\n                 )\n                 LEFT JOIN ").concat(address_1.SubsidiaryShippingAddressTable, " (NOLOCK) subsidiaryShippingAddress ON (\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.ShippingAddress, " = subsidiaryShippingAddress.").concat(address_1.AddressFields.Id, " )\n                 LEFT JOIN ").concat(country_1.CountryTable, " AS subsidiaryShippingCountry (NOLOCK) ON (\n                    subsidiaryShippingCountry.").concat(country_1.CountryFields.Code, " = subsidiaryShippingAddress.").concat(address_1.AddressFields.Country, "\n                 )\n                 LEFT JOIN ").concat(countryCodeMapping_1.CountryCodeMappingRecordType, " AS subsidiaryShippingAddressCountryCode (NOLOCK) ON (\n                    subsidiaryShippingAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Country, " = subsidiaryShippingCountry.").concat(country_1.CountryFields.Id, "\n                 )\n                 INNER JOIN ").concat(entityTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Entity, " = ").concat(entityTable, ".").concat(entityFields.Id, " )\n                 INNER JOIN ").concat(address_1.TransactionBillingAddressTable, " AS billingAddress (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.BillingAddress, " = billingAddress.").concat(address_1.AddressFields.Id, " )\n                 LEFT JOIN ").concat(country_1.CountryTable, " AS billingAddressCountry (NOLOCK) ON (\n                        billingAddressCountry.").concat(country_1.CountryFields.Code, " = billingAddress.").concat(address_1.AddressFields.Country, "\n                 )\n                 LEFT JOIN ").concat(countryCodeMapping_1.CountryCodeMappingRecordType, " AS billingAddressCountryCode (NOLOCK) ON (\n                        billingAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Country, " = billingAddressCountry.").concat(country_1.CountryFields.Id, "\n                 )\n                 LEFT JOIN ").concat(item_1.ItemTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Item, " = ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Id, " )\n                 LEFT JOIN ").concat(address_1.TransactionShippingAddressTable, " AS shippingAddress (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.ShippingAddress, " = shippingAddress.").concat(address_1.AddressFields.Id, " )\n                 LEFT JOIN ").concat(city_1.CityTable, " AS subsidiaryAddressCity (NOLOCK) ON (\n                        subsidiaryAddressCity.").concat(city_1.CityFields.Id, " = subsidiaryAddressTable.").concat(address_1.AddressFields.CityBRL, " )\n                 LEFT JOIN ").concat(city_1.CityTable, " AS subsidiaryShippingAddressCity (NOLOCK) ON (\n                        subsidiaryShippingAddressCity.").concat(city_1.CityFields.Id, " = subsidiaryShippingAddress.").concat(address_1.AddressFields.CityBRL, " )\n                 LEFT JOIN ").concat(city_1.CityTable, " AS billingAddressCity (NOLOCK) ON (\n                        billingAddressCity.").concat(city_1.CityFields.Id, " = billingAddress.").concat(address_1.AddressFields.CityBRL, " )\n                 LEFT JOIN ").concat(cfop_1.CFOPTable, " (NOLOCK) ON (\n                        ").concat(cfop_1.CFOPTable, ".").concat(cfop_1.CFOPFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.CFOP, " )\n                 LEFT JOIN ").concat(transaction_1.TaxDetailsTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.Transaction, " AND\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Id, " = ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.LineItem, " )\n                 LEFT JOIN ").concat(taxType_1.TaxTypeTable, " (NOLOCK) ON (\n                        ").concat(taxType_1.TaxTypeTable, ".").concat(taxType_1.TaxTypeFields.Id, " = ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxType, " AND ").concat(taxType_1.TaxTypeTable, ".").concat(taxType_1.TaxTypeFields.isInactive, " = 'F' )                        \n                 LEFT JOIN ").concat(taxMapping_1.TaxAliasTable, " (NOLOCK) ON (\n                        ").concat(taxMapping_1.TaxAliasTable, ".").concat(taxMapping_1.TaxAliasFields.TaxCode, " = ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxCode, " )\n                 LEFT JOIN ").concat(itemCode_1.ItemCodeTable, " (NOLOCK) ON (\n                        ").concat(itemCode_1.ItemCodeTable, ".").concat(itemCode_1.ItemCodeFields.Id, " = ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.ItemCode, " )\n                 LEFT JOIN ").concat(itemOrigin_1.ItemOriginTable, " (NOLOCK) ON (\n                         ").concat(itemOrigin_1.ItemOriginTable, ".").concat(item_1.ItemOriginFields.Id, " = ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Origin, ")\n                 LEFT JOIN ").concat(transaction_1.TransactionShipmentTable, " (NOLOCK) ON (\n                         ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.TransactionId, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, ")\n                 LEFT JOIN ").concat(eDocumentCategory_1.EDocumentCategoryTable, " (NOLOCK) ON\n                         ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.ExternalId, " = '").concat(eDocumentCategory_1.EDocumentCategoryExternalId.Gnre, "'\n                 INNER JOIN ").concat(query.Type.SALES_TAX_ITEM, " (NOLOCK) ON\n                         (").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxCode, " = ").concat(query.Type.SALES_TAX_ITEM, ".").concat(taxCode_1.TaxCodeRecordFields.Id, ")\n                 LEFT JOIN ").concat(gnreRevenueCode_1.GnreRevenueCodeTable, " (NOLOCK) ON\n                         (").concat(query.Type.SALES_TAX_ITEM, ".").concat(taxCode_1.TaxCodeRecordFields.Name, " = ").concat(gnreRevenueCode_1.GnreRevenueCodeTable, ".").concat(gnreRevenueCode_1.GnreRevenueCodeFields.TaxCode, " OR\n                         ").concat(query.Type.SALES_TAX_ITEM, ".").concat(taxCode_1.TaxCodeRecordFields.InternalName, " = ").concat(gnreRevenueCode_1.GnreRevenueCodeTable, ".").concat(gnreRevenueCode_1.GnreRevenueCodeFields.TaxCode, ")\n                 LEFT JOIN ").concat(brazilState_1.BrazilStateTable, " (NOLOCK) ON\n                         ").concat(gnreFavoredState, " = ").concat(brazilState_1.BrazilStateTable, ".").concat(brazilState_1.BrazilStateFields.Acronym, "\n                 LEFT JOIN ").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesTable, " (NOLOCK) ON\n                         ").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesTable, ".").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Subsidiary, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Subsidiary, "\n                 INNER JOIN ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, " (NOLOCK) ON (\n                         ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.SubsidiaryPreferences, " = ").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesTable, ".").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Id, " AND\n                         ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.State, " = ").concat(brazilState_1.BrazilStateTable, ".").concat(brazilState_1.BrazilStateFields.Id, " AND\n                         ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.CfopCode, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.CFOP, " AND\n                         ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.RevenueCode, " = ").concat(gnreRevenueCode_1.GnreRevenueCodeTable, ".").concat(gnreRevenueCode_1.GnreRevenueCodeFields.Id, ")\n                 LEFT JOIN ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownTable, " (NOLOCK) ON\n                         ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownTable, ".").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Id, " = ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.RevenueBreakdown, "\n                 LEFT JOIN ").concat(gnreProductCode_1.GnreProductCodeRecordType, " ON ").concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Id, " = ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.ProductCode, "\n                 WHERE ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId);
        (0, logUtilsLib_1.logLargeText)(sql, logUtilsLib_1.LogType.Debug, "queryGnreCustomDataSourceFields sql pt");
        return new dao_1.QueryWrapper().runSuiteQL(sql);
    };
    exports.queryGnreCustomDataSourceFields = queryGnreCustomDataSourceFields;
    function isTransactionWithCreditOption(transactionType) {
        return (transactionType == goodsReturn_1.GoodsReturnCustomTransactionType ||
            transactionType == importBill_1.ImportBillTransactionType ||
            transactionType == inboundDelivery_1.InboundDeliveryCreditCustomTransactionType);
    }
    exports.isTransactionWithCreditOption = isTransactionWithCreditOption;
    var queryTransactionCustomDataSourceFieldsSuiteQL = function (transactionId, transactionType) {
        var multiplier = isTransactionWithCreditOption(transactionType) ? "1" : "-1";
        var isIncomingTransaction = (0, transactionLib_1.getTransactionEntityType)(transactionType) === transaction_1.TransactionEntityType.Vendor;
        var entityTable = isIncomingTransaction ? vendor_1.VendorTable : customer_1.CustomerTable;
        var entityFields = isIncomingTransaction ? vendor_1.VendorFields : customer_1.CustomerFields;
        var mainLineLocation = (0, locationEntity_1.getTransactionLocationFromMainLine)(transactionId);
        //TODO - verificar calculo deducoes
        var sql = "SELECT ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, ", \n                        NVL(").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.TransactionNumber, ", ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Number, ") AS transactionnumber,\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CustomerFederalTaxRegistration, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentBulkNumber, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.RpsNumber, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.RpsSeries, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CertifiedDocumentNumber, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CertifiedDocumentSeries, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.AdditionalInformation, ",\n                        ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(dao_2.CustomListFields.ScriptId, " as ").concat(certifiedEDocumentStatusEnum_1.EDocumentStatusScriptIdAlias, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentCategory, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.AccessKey, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CertificationProtocol, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.ReferencedElectronicInvoice, ",\n                        TO_CHAR(").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CertificationDate, ", 'YYYY-MM-DD\"T\"HH24:MI:SS') as ").concat(transaction_1.TransactionFields.CertificationDate, ",\n                        TO_CHAR(").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CreatedDate, ", 'YYYY-MM-DD\"T\"HH24:MI:SS') as ").concat(transaction_1.TransactionFields.CreatedDate, ",\n                        TO_CHAR(").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.TransactionDate, ", 'YYYY-MM-DD\"T\"HH24:MI:SS') as ").concat(transaction_1.TransactionStandardFields.TransactionDate, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCarrierInformationFields.Name, ",\n                        ").concat(shippingServiceType_1.ShippingServiceTypeTable, ".").concat(shippingServiceType_1.ShippingServiceTypeFields.Name, " AS shippingservicetype,\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCarrierInformationFields.ANTTCode, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCarrierInformationFields.LicensePlate, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCarrierInformationFields.LicensePlateState, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCarrierInformationFields.Address, ",\n                        carrierAddressCity.").concat(city_1.CityFields.Name, " AS carriercityname,\n                        carrierAddressCity.").concat(city_1.CityFields.SiafiCode, " AS carrierSiafiCityCode,\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCarrierInformationFields.State, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCarrierInformationFields.StateTaxRegistration, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionShipmentInformationFields.Quantity, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionShipmentInformationFields.Species, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionShipmentInformationFields.Brand, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionShipmentInformationFields.Numbering, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionShipmentInformationFields.GrossWeight, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionShipmentInformationFields.NetWeight, ",\n                        TO_CHAR(").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.RpsDate, ", 'YYYY-MM-DD\"T\"HH24:MI:SS') as ").concat(transaction_1.TransactionFields.RpsDate, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.TransactionNature, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.MarketplacePlatformIntermediary, ",\n                        marketpacePlatformIntermediary.").concat(vendor_1.VendorFields.FederalTaxRegistration, " AS ").concat(transaction_1.IntermediaryFederalTaxRegistration, ",\n                        marketpacePlatformIntermediary.").concat(vendor_1.VendorFields.SubsidiaryIdInMarketplace, ",\n                        ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.Name, ",\n                        ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.ExternalId, ",\n                        ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.Id, " AS transactionnatureid,\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Line, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Line, " AS originallinesequence,\n                        ").concat(unitsOfMeasure_1.UnitsOfMeasureTable, ".").concat(unitsOfMeasure_1.UnitsOfMeasureFields.Abbreviation, " AS units,\n                        ").concat(cfop_1.CFOPTable, ".").concat(cfop_1.CFOPFields.Code, " AS cfop,\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Subsidiary, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.ItemType, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionBillablesFields.UniqueKey, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Rate, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.RateAmount, ",\n                        (").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Quantity, " * ").concat(multiplier, ") AS ").concat(transaction_1.TransactionItemFields.Quantity, ",\n                        COALESCE(").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Memo, ",").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Description, ",").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.ItemName, ") as itemdescription,\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.TransactionDiscountItem, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.RatePercent, ",\n                        ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.ItemName, ",\n                        ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.ItemCode, ",\n                        ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.DisplayName, ",\n                        ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Id, " as iteminternalid,\n                        ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.UpcCode, ",\n                        ").concat(itemCode_1.ItemCodeTable, ".").concat(itemCode_1.ItemCodeFields.Code, ",\n                        ").concat(itemCode_1.ItemCodeTable, ".").concat(itemCode_1.ItemCodeFields.Name, " as itemcodedescription,\n                        COALESCE(").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.OriginCode, ",").concat(itemOrigin_1.ItemOriginTable, ".").concat(item_1.ItemOriginFields.Name, ") as itemorigin,\n                        ").concat(ipiLegalFramingCode_1.IpiLegalFramingCodeTable, ".").concat(ipiLegalFramingCode_1.IpiLegalFramingCodeFields.Code, " as ipilegalframingcode,\n                        (").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.NetAmount, " * ").concat(multiplier, ") AS ").concat(transaction_1.TransactionLineStandardFields.NetAmount, ",\n                        (").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.GrossAmount, " * ").concat(multiplier, ") AS ").concat(transaction_1.TransactionLineStandardFields.GrossAmount, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.StateTaxRegistration, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.MunicipalTaxRegistration, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.CulturalSponsor, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.SuiteTaxLatamTaxRegime, ",\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Fax, ",\n                        ").concat(crtCode_1.CrtCodeTable, ".").concat(crtCode_1.CrtCodeFields.CrtCode, ",\n                        specialTaxRegimeTable.").concat(specialTaxRegime_1.SpecialTaxRegimeFields.Code, " AS subsidiaryspecialtaxregimecode,\n                        taxAssessmentTable.").concat(taxAssessment_1.TaxAssessmentFields.Code, " AS subsidiarytaxassessmentcode,\n                        NVL(").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.LegalName, ", ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Name, ") AS subsidiaryname,\n                        ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxRate, ",\n                        ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxType, ",\n                        (").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxAmount, " * ").concat(multiplier, ") AS ").concat(transaction_1.TaxDetailsFields.TaxAmount, ",\n                        ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxCode, ",\n                        ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxBasis, ",\n                        ").concat(taxType_1.TaxTypeTable, ".").concat(taxType_1.TaxTypeFields.isWithHolding, ",\n                        ").concat(taxType_1.TaxTypeTable, ".").concat(taxType_1.TaxTypeFields.TaxInNetAmount, ",\n                        ").concat(taxMapping_1.TaxAliasTable, ".").concat(taxMapping_1.TaxAliasFields.TaxAlias, ",\n                        ").concat(entityTable, ".").concat(entityFields.CompanyName, ",\n                        ").concat(entityTable, ".").concat(entityFields.FirstName, ",\n                        ").concat(entityTable, ".").concat(entityFields.LastName, ",\n                        ").concat(entityTable, ".").concat(entityFields.FederalTaxRegistration, ",\n                        ").concat(entityTable, ".").concat(entityFields.InternationalTaxRegistration, ",\n                        ").concat(entityTable, ".").concat(entityFields.StateTaxRegistration, ",\n                        ").concat(entityTable, ".").concat(entityFields.MunicipalTaxRegistration, ",\n                        ").concat(entityTable, ".").concat(entityFields.Type, ",\n                        ").concat(entityTable, ".").concat(entityFields.Email, ",\n                        ").concat(entityTable, ".").concat(entityFields.Phone, ",\n                        ").concat(entityTable, ".").concat(entityFields.SuframaRegistration, ",\n                        ").concat(cest_1.CestTable, ".").concat(cest_1.CestFields.Code, ",\n                        shippingAddress.").concat(address_1.AddressFields.Zip, " AS shippingzip,\n                        shippingAddress.").concat(address_1.AddressFields.Street, " AS shippingstreet,\n                        shippingAddress.").concat(address_1.AddressFields.District, " AS shippingdistrict,\n                        shippingAddress.").concat(address_1.AddressFields.Complement, " AS shippingcomplement,\n                        shippingAddress.").concat(address_1.AddressFields.State, " AS shippingstate,\n                        shippingAddress.").concat(address_1.AddressFields.Number, " AS shippingnumber,\n                        shippingAddress.").concat(address_1.AddressFields.Country, " AS shippingcountry,                        \n                        shippingAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Code, " AS shippingcountrycode,\n                        shippingAddressCity.").concat(city_1.CityFields.IbgeCode, " AS shippingcitycode,\n                        shippingAddressCity.").concat(city_1.CityFields.Name, " AS shippingcityname,\n                        shippingAddressCity.").concat(city_1.CityFields.SiafiCode, " AS shippingSiafiCityCode,\n                        billingAddress.").concat(address_1.AddressFields.Id, " AS billingaddressid,\n                        billingAddress.").concat(address_1.AddressFields.Zip, " AS billingzip,\n                        billingAddress.").concat(address_1.AddressFields.Street, " AS billingstreet,\n                        billingAddress.").concat(address_1.AddressFields.District, " AS billingdistrict,\n                        billingAddress.").concat(address_1.AddressFields.Complement, " AS billingcomplement,\n                        billingAddress.").concat(address_1.AddressFields.State, " AS billingstate,\n                        billingAddress.").concat(address_1.AddressFields.Number, " AS billingnumber,\n                        billingAddress.").concat(address_1.AddressFields.Country, " AS billingcountry,                                                \n                        billingAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Code, " AS billingcountrycode,\n                        billingAddressCity.").concat(city_1.CityFields.IbgeCode, " AS billingcitycode,\n                        NVL(billingAddressCity.").concat(city_1.CityFields.Name, ", billingAddress.").concat(address_1.AddressFields.City, ") AS billingcityname,\n                        billingAddressCity.").concat(city_1.CityFields.SiafiCode, " AS billingSiafiCityCode,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Zip, " AS subsidiaryzip,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Street, " AS subsidiarystreet,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.District, " AS subsidiarydistrict,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Complement, " AS subsidiarycomplement,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.State, " AS subsidiarystate,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Number, " AS subsidiarynumber,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Country, " AS subsidiarycountry,\n                        ").concat(cnae_1.CnaeRecordType, ".").concat(cnae_1.CnaeFields.Code, " AS subsidiarycnaecode,\n                        subsidiaryAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Code, " AS subsidiarycountrycode,\n                        subsidiaryAddressTable.").concat(address_1.AddressFields.Phone, " AS subsidiaryphone,                        \n                        subsidiaryAddressCity.").concat(city_1.CityFields.IbgeCode, " AS subsidiarycitycode,\n                        subsidiaryAddressCity.").concat(city_1.CityFields.Name, " AS subsidiarycityname,\n                        subsidiaryAddressCity.").concat(city_1.CityFields.SiafiCode, " AS subsidiarySiafiCityCode,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Zip, " AS subsidiaryshippingzip,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Street, " AS subsidiaryshippingstreet,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.District, " AS subsidiaryshippingdistrict,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Complement, " AS subsidiaryshippingcomplement,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.State, " AS subsidiaryshippingstate,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Number, " AS subsidiaryshippingnumber,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Country, " AS subsidiaryshippingcountry,\n                        subsidiaryShippingAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Code, " AS subsidiaryshippingcountrycode,\n                        subsidiaryShippingAddress.").concat(address_1.AddressFields.Phone, " AS subsidiaryshippingphone,\n                        subsidiaryShippingAddressCity.").concat(city_1.CityFields.IbgeCode, " AS subsidiaryshippingcitycode,\n                        subsidiaryShippingAddressCity.").concat(city_1.CityFields.Name, " AS subsidiaryshippingcityname,\n                        subsidiaryShippingAddressCity.").concat(city_1.CityFields.SiafiCode, " AS subsidiaryshippingSiafiCityCode,\n                        locationAddressCity.").concat(city_1.CityFields.IbgeCode, " AS locationcitycode,\n                        locationAddressCity.").concat(city_1.CityFields.SiafiCode, " AS locationsiaficitycode,\n                        locationAddressCity.").concat(city_1.CityFields.Name, " AS locationcityname,\n                        locationAddressTable.").concat(address_1.AddressFields.State, " AS locationstate,\n                        ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.ShippingRate, ",\n                        ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.HandlingRate, ",\n                        ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.ExternalId, " AS categoryexternalid,\n                        -- Prioritizes the specific item rule over the general item code rule\n                        NVL(estimatedtaxes_item.").concat(estimatedTax_1.EstimatedTaxFields.FederalTaxRateDomesticItem, ", estimatedtaxes_itemcode.").concat(estimatedTax_1.EstimatedTaxFields.FederalTaxRateDomesticItem, ") as ").concat(estimatedTax_1.EstimatedTaxFields.FederalTaxRateDomesticItem, ",\n                        NVL(estimatedtaxes_item.").concat(estimatedTax_1.EstimatedTaxFields.FederalTaxRateImportedItem, ", estimatedtaxes_itemcode.").concat(estimatedTax_1.EstimatedTaxFields.FederalTaxRateImportedItem, ") as ").concat(estimatedTax_1.EstimatedTaxFields.FederalTaxRateImportedItem, ",\n                        NVL(estimatedtaxes_item.").concat(estimatedTax_1.EstimatedTaxFields.StateTaxRate, ", estimatedtaxes_itemcode.").concat(estimatedTax_1.EstimatedTaxFields.StateTaxRate, ") as ").concat(estimatedTax_1.EstimatedTaxFields.StateTaxRate, ",\n                        NVL(estimatedtaxes_item.").concat(estimatedTax_1.EstimatedTaxFields.MunicipalTaxRate, ", estimatedtaxes_itemcode.").concat(estimatedTax_1.EstimatedTaxFields.MunicipalTaxRate, ") as ").concat(estimatedTax_1.EstimatedTaxFields.MunicipalTaxRate, ",\n                        NVL(estimatedtaxes_item.").concat(estimatedTax_1.EstimatedTaxFields.SimplesNacionalTaxRate, ", estimatedtaxes_itemcode.").concat(estimatedTax_1.EstimatedTaxFields.SimplesNacionalTaxRate, ") as ").concat(estimatedTax_1.EstimatedTaxFields.SimplesNacionalTaxRate, ",\n                        -- Import of Bill fields\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.ImportDeclarationNumber, ",\n                        TO_CHAR(").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.ImportRegistrationDate, ", 'YYYY-MM-DD\"T\"HH24:MI:SS') AS ").concat(transaction_1.TransactionFields.ImportRegistrationDate, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.PlaceClearance, ",\n                        TO_CHAR(").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.ClearanceDate, ", 'YYYY-MM-DD\"T\"HH24:MI:SS') AS ").concat(transaction_1.TransactionFields.ClearanceDate, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.InternationalTransportationMethod, ",\n                        ").concat(internationalTransportationMethod_1.InternationalTransportationMethodListId, ".").concat(internationalTransportationMethod_1.InternationalTransportationMethodFields.ScriptId, " AS internationaltransportationmethodexternalid,\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.ModeImport, ",\n                        ").concat(modeOfImport_1.ModeOfImportTable, ".").concat(modeOfImport_1.ModeOfImportFields.ScriptId, " AS modeimportexternalid,\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.ExporterCode, ",\n                        COALESCE(").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.AdditionNumber, ",").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.AdditionNumber, ") AS additionnumber,\n                        COALESCE(").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.AdditionSequentialNumber, ",").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.AdditionSequentialNumber, ") AS additionsequentialnumber,\n                        COALESCE(").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.ForeignManufacturerCode, ",").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.ForeignManufacturerCode, ") AS foreignmanufacturercode,\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.NumberDrawbackConcessionAct, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.FCIControlNumber, ",\n                        placeClearance.").concat(city_1.CityFields.Name, " AS placeclearance,\n                        subsidiarylob.").concat(lineOfBusiness_1.LineOfBusinessFields.ExternalId, " AS subsidiarylob,\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.AcquirerFederalTaxRegistration, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.StateOfTheAcquirer, "\n                 FROM   ").concat(transaction_1.TransactionTable, " (NOLOCK) \n                 LEFT JOIN ").concat(transactionNature_1.TransactionNatureTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.TransactionNature, " = ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.Id, " )\n                 INNER JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionLineStandardFields.Id, " AND \n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'F'  AND\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.IsCOGS, " = 'F'  AND\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.DoNotDisplayLine, " = 'F' AND\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.IsCustomGLLine, " = 'F'  AND (\n                            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.ItemType, " NOT IN ('TaxItem', 'ShipItem', 'Group') OR\n                            -- Filter to include billable expenses on query result (only billable expenses have unique key value)\n                            (").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.ItemType, " IS NULL AND transactionline.").concat(transaction_1.TransactionBillablesFields.UniqueKey, " IS NOT NULL)\n                        )) \n                 INNER JOIN ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Subsidiary, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " )\n                 INNER JOIN ").concat(address_1.SubsidiaryMainAddressTable, " as subsidiaryAddressTable (NOLOCK) ON (\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.MainAddress, " = subsidiaryAddressTable.").concat(address_1.AddressFields.Id, " )\n                 LEFT JOIN ").concat(country_1.CountryTable, " AS subsidiaryMainAddressCountry (NOLOCK) ON (\n                    subsidiaryMainAddressCountry.").concat(country_1.CountryFields.Code, " = subsidiaryAddressTable.").concat(address_1.AddressFields.Country, "\n                 )                 \n                 LEFT JOIN ").concat(countryCodeMapping_1.CountryCodeMappingRecordType, " AS subsidiaryAddressCountryCode (NOLOCK) ON (\n                    subsidiaryAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Country, " = subsidiaryMainAddressCountry.").concat(country_1.CountryFields.Id, "\n                 )\n                 LEFT JOIN ").concat(address_1.SubsidiaryShippingAddressTable, " (NOLOCK) subsidiaryShippingAddress ON (\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.ShippingAddress, " = subsidiaryShippingAddress.").concat(address_1.AddressFields.Id, " )\n                 LEFT JOIN ").concat(country_1.CountryTable, " AS subsidiaryShippingCountry (NOLOCK) ON (\n                    subsidiaryShippingCountry.").concat(country_1.CountryFields.Code, " = subsidiaryShippingAddress.").concat(address_1.AddressFields.Country, "\n                 )\n                 LEFT JOIN ").concat(countryCodeMapping_1.CountryCodeMappingRecordType, " AS subsidiaryShippingAddressCountryCode (NOLOCK) ON (\n                    subsidiaryShippingAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Country, " = subsidiaryShippingCountry.").concat(country_1.CountryFields.Id, "\n                 )\n                 INNER JOIN ").concat(entityTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Entity, " = ").concat(entityTable, ".").concat(entityFields.Id, " )\n                 LEFT JOIN ").concat(address_1.TransactionBillingAddressTable, " AS billingAddress (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.BillingAddress, " = billingAddress.").concat(address_1.AddressFields.Id, " )\n                 LEFT JOIN ").concat(country_1.CountryTable, " AS billingAddressCountry (NOLOCK) ON (\n                    billingAddressCountry.").concat(country_1.CountryFields.Code, " = billingAddress.").concat(address_1.AddressFields.Country, "\n                 )\n                 LEFT JOIN ").concat(countryCodeMapping_1.CountryCodeMappingRecordType, " AS billingAddressCountryCode (NOLOCK) ON (\n                    billingAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Country, " = billingAddressCountry.").concat(country_1.CountryFields.Id, "\n                 )\n                 LEFT JOIN ").concat(item_1.ItemTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Item, " = ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Id, " )\n                 LEFT JOIN ").concat(address_1.TransactionShippingAddressTable, " AS shippingAddress (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.ShippingAddress, " = shippingAddress.").concat(address_1.AddressFields.Id, " )\n                 LEFT JOIN ").concat(country_1.CountryTable, " AS shippingAddressCountry (NOLOCK) ON (\n                    shippingAddressCountry.").concat(country_1.CountryFields.Code, " = shippingAddress.").concat(address_1.AddressFields.Country, "\n                 )\n                 LEFT JOIN ").concat(countryCodeMapping_1.CountryCodeMappingRecordType, " AS shippingAddressCountryCode (NOLOCK) ON (\n                    shippingAddressCountryCode.").concat(countryCodeMapping_1.CountryCodeMappingFields.Country, " = shippingAddressCountry.").concat(country_1.CountryFields.Id, "\n                 )\n                 LEFT JOIN ").concat(city_1.CityTable, " AS subsidiaryAddressCity (NOLOCK) ON (\n                        subsidiaryAddressCity.").concat(city_1.CityFields.Id, " = subsidiaryAddressTable.").concat(address_1.AddressFields.CityBRL, " )\n                 LEFT JOIN ").concat(city_1.CityTable, " AS subsidiaryShippingAddressCity (NOLOCK) ON (\n                        subsidiaryShippingAddressCity.").concat(city_1.CityFields.Id, " = subsidiaryShippingAddress.").concat(address_1.AddressFields.CityBRL, " )\n                 LEFT JOIN ").concat(city_1.CityTable, " AS billingAddressCity (NOLOCK) ON (\n                        billingAddressCity.").concat(city_1.CityFields.Id, " = billingAddress.").concat(address_1.AddressFields.CityBRL, " )\n                 LEFT JOIN ").concat(city_1.CityTable, " AS shippingAddressCity (NOLOCK) ON (\n                        shippingAddressCity.").concat(city_1.CityFields.Id, " = shippingAddress.").concat(address_1.AddressFields.CityBRL, " )\n                 LEFT JOIN ").concat(city_1.CityTable, " AS carrierAddressCity (NOLOCK) ON (\n                    carrierAddressCity.").concat(city_1.CityFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCarrierInformationFields.City, " )\n                 LEFT JOIN ").concat(cfop_1.CFOPTable, " (NOLOCK) ON (\n                        ").concat(cfop_1.CFOPTable, ".").concat(cfop_1.CFOPFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.CFOP, " )\n                 LEFT JOIN ").concat(transaction_1.TaxDetailsTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.Transaction, " AND\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Id, " = ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.LineItem, " )\n                 LEFT JOIN ").concat(taxType_1.TaxTypeTable, " (NOLOCK) ON (\n                        ").concat(taxType_1.TaxTypeTable, ".").concat(taxType_1.TaxTypeFields.Id, " = ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxType, " AND ").concat(taxType_1.TaxTypeTable, ".").concat(taxType_1.TaxTypeFields.isInactive, " = 'F' )                        \n                 LEFT JOIN ").concat(taxMapping_1.TaxAliasTable, " (NOLOCK) ON (\n                        ").concat(taxMapping_1.TaxAliasTable, ".").concat(taxMapping_1.TaxAliasFields.TaxCode, " = ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxCode, " )\n                 LEFT JOIN ").concat(itemCode_1.ItemCodeTable, " (NOLOCK) ON (\n                        ").concat(itemCode_1.ItemCodeTable, ".").concat(itemCode_1.ItemCodeFields.Id, " = ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.ItemCode, " )\n                 LEFT JOIN ").concat(shippingServiceType_1.ShippingServiceTypeTable, " (NOLOCK) ON (\n                        ").concat(shippingServiceType_1.ShippingServiceTypeTable, ".").concat(shippingServiceType_1.ShippingServiceTypeFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCarrierInformationFields.ShippingServiceType, " )\n                 LEFT JOIN ").concat(transaction_1.TransactionLineTable, " as goodsreturntranline (NOLOCK) ON (\n                         goodsreturntranline.").concat(transaction_1.TransactionLineStandardFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Id, " AND goodsreturntranline.").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " AND goodsreturntranline.").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'F' AND goodsreturntranline.").concat(transaction_1.TransactionLineStandardFields.IsCOGS, " = 'F' AND goodsreturntranline.").concat(transaction_1.TransactionLineStandardFields.ItemType, " NOT IN ('TaxItem', 'ShipItem') and goodsreturntranline.").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, " IS NOT NULL)\n                 LEFT JOIN ").concat(itemOrigin_1.ItemOriginTable, " (NOLOCK) ON (\n                         ").concat(itemOrigin_1.ItemOriginTable, ".").concat(item_1.ItemOriginFields.Id, " = ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Origin, ")\n                 LEFT JOIN ").concat(ipiLegalFramingCode_1.IpiLegalFramingCodeTable, " (NOLOCK) ON (\n                         ").concat(ipiLegalFramingCode_1.IpiLegalFramingCodeTable, ".").concat(ipiLegalFramingCode_1.IpiLegalFramingCodeFields.Id, " = ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.IpiLegalFramingCode, ")\n                 LEFT JOIN ").concat(transaction_1.TransactionShipmentTable, " (NOLOCK) ON (\n                         ").concat(transaction_1.TransactionShipmentTable, ".").concat(transaction_1.TransactionShipmentFields.TransactionId, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, ")\n                 LEFT JOIN ").concat(cest_1.CestTable, " (NOLOCK) ON (\n                         ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.CestCode, " = ").concat(cest_1.CestTable, ".").concat(cest_1.CestFields.Id, ")\n                 LEFT JOIN ").concat(crtCode_1.CrtCodeTable, " (NOLOCK) ON (\n                         ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.CrtCode, " = ").concat(crtCode_1.CrtCodeTable, ".").concat(crtCode_1.CrtCodeFields.Id, ")\n                 LEFT JOIN ").concat(eDocumentCategory_1.EDocumentCategoryTable, " (NOLOCK) ON (\n                         ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentCategory, " = ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.Id, ")\n                 LEFT JOIN ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, " (NOLOCK) ON (\n                         ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentStatus, " = ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(dao_2.CustomListFields.Id, ")\n                 -- Estimated taxes configuration for a specific item\n                 LEFT JOIN ").concat(estimatedTax_1.EstimatedTaxRecordType, " as estimatedtaxes_item (NOLOCK) ON (\n                         estimatedtaxes_item.").concat(estimatedTax_1.EstimatedTaxFields.Item, " = ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Id, " AND\n                         estimatedtaxes_item.").concat(estimatedTax_1.EstimatedTaxFields.ItemCode, " = ").concat(itemCode_1.ItemCodeTable, ".").concat(itemCode_1.ItemCodeFields.Id, "\n                    ) AND (\n                         estimatedtaxes_item.").concat(estimatedTax_1.EstimatedTaxFields.EffectiveFrom, " <= ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.TransactionDate, " AND\n                         estimatedtaxes_item.").concat(estimatedTax_1.EstimatedTaxFields.EffetiveUntil, " >= ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.TransactionDate, "\n                    )\n                 -- Estimated taxes configuration for an item code (MCN or Service Code) - general rule\n                 LEFT JOIN ").concat(estimatedTax_1.EstimatedTaxRecordType, " as estimatedtaxes_itemcode (NOLOCK) ON (\n                        estimatedtaxes_itemcode.").concat(estimatedTax_1.EstimatedTaxFields.ItemCode, " = ").concat(itemCode_1.ItemCodeTable, ".").concat(itemCode_1.ItemCodeFields.Id, " AND\n                        estimatedtaxes_itemcode.").concat(estimatedTax_1.EstimatedTaxFields.Item, " IS NULL\n                    ) AND (\n                        estimatedtaxes_itemcode.").concat(estimatedTax_1.EstimatedTaxFields.EffectiveFrom, " <= ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.TransactionDate, " AND\n                        estimatedtaxes_itemcode.").concat(estimatedTax_1.EstimatedTaxFields.EffetiveUntil, " >= ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.TransactionDate, "\n                    )\n                 -- Import of Bill\n                 LEFT JOIN ").concat(internationalTransportationMethod_1.InternationalTransportationMethodListId, " (NOLOCK) ON (\n                        ").concat(internationalTransportationMethod_1.InternationalTransportationMethodListId, ".").concat(internationalTransportationMethod_1.InternationalTransportationMethodFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.InternationalTransportationMethod, "\n                    )\n                 LEFT JOIN ").concat(modeOfImport_1.ModeOfImportTable, " (NOLOCK) ON (\n                        ").concat(modeOfImport_1.ModeOfImportTable, ".").concat(modeOfImport_1.ModeOfImportFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.ModeImport, "\n                    )\n                 LEFT JOIN ").concat(city_1.CityTable, " AS placeClearance (NOLOCK) ON (\n                        placeClearance.").concat(city_1.CityFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.PlaceClearance, " \n                    )\n                 LEFT JOIN ").concat(vendor_1.VendorTable, " AS marketpacePlatformIntermediary (NOLOCK) ON (\n                        marketpacePlatformIntermediary.").concat(vendor_1.VendorFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.MarketplacePlatformIntermediary, "\n                    )\n                 LEFT JOIN ").concat(lineOfBusiness_1.LineOfBusinessRecordType, " AS subsidiarylob (NOLOCK) ON (\n                        subsidiarylob.").concat(lineOfBusiness_1.LineOfBusinessFields.Id, " = subsidiary.").concat(subsidiary_1.SubsidiaryFields.LineOfBusiness, "\n                    )\n                 -- Units of Measure\n                 LEFT JOIN ").concat(unitsOfMeasure_1.UnitsOfMeasureTable, " (NOLOCK) ON (\n                        ").concat(unitsOfMeasure_1.UnitsOfMeasureTable, ".").concat(unitsOfMeasure_1.UnitsOfMeasureFields.InternalId, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.UnitOfMeasure, "\n                    )\n                 -- Location Address\n                 LEFT JOIN ").concat(location_1.LocationTable, " (NOLOCK) ON (\n                        ").concat(location_1.LocationTable, ".").concat(location_1.LocationFields.Id, " = ").concat(mainLineLocation, "\n                    )\n                 LEFT JOIN ").concat(location_1.LocationMainAddressTable, " AS locationAddressTable (NOLOCK) ON (\n                        ").concat(location_1.LocationTable, ".").concat(location_1.LocationFields.MainAddress, " = locationAddressTable.").concat(address_1.AddressFields.Id, "\n                    )\n                 LEFT JOIN ").concat(city_1.CityTable, " AS locationAddressCity (NOLOCK) ON (\n                        locationAddressCity.").concat(city_1.CityFields.Id, " = locationAddressTable.").concat(address_1.AddressFields.CityBRL, "\n                    )\n                 -- Special Tax Regime\n                 LEFT JOIN ").concat(specialTaxRegime_1.SpecialTaxRegimeRecordType, " AS specialTaxRegimeTable (NOLOCK) ON (\n                        specialTaxRegimeTable.").concat(specialTaxRegime_1.SpecialTaxRegimeFields.Id, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.SpecialTaxRegime, "\n                    )\n                 -- Tax Assesssment on Simples Nacional\n                 LEFT JOIN ").concat(taxAssessment_1.TaxAssessmentRecordType, " AS taxAssessmentTable (NOLOCK) ON (\n                        taxAssessmentTable.").concat(taxAssessment_1.TaxAssessmentFields.Id, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.TaxAssessmentOnSimplesNacional, "\n                    )\n                 LEFT JOIN ").concat(cnae_1.CnaeRecordType, " ON (\n                        ").concat(cnae_1.CnaeRecordType, ".").concat(cnae_1.CnaeFields.Id, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.PrimaryCNAE, "\n                    )\n                 WHERE ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId);
        (0, logUtilsLib_1.logLargeText)(sql, logUtilsLib_1.LogType.Debug, "queryTransactionCustomDataSourceFieldsSuiteQL sql pt");
        return new dao_1.QueryWrapper().runSuiteQL(sql);
    };
    exports.queryTransactionCustomDataSourceFieldsSuiteQL = queryTransactionCustomDataSourceFieldsSuiteQL;
    var queryTransactionGnreEDocumentStatus = function (transactionId) {
        if (!transactionId)
            return null;
        var result = null;
        var sql = "SELECT ".concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(dao_2.CustomListFields.ScriptId, " as ").concat(certifiedEDocumentStatusEnum_1.EDocumentStatusScriptIdAlias, ", \n                 FROM   ").concat(transaction_1.TransactionTable, " (NOLOCK)\n                 LEFT JOIN ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, " (NOLOCK) ON (\n                         ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.GnreEDocumentStatus, " = ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(dao_2.CustomListFields.Id, ")\n                 WHERE  ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId);
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        results.forEach(function (row) {
            result = row[certifiedEDocumentStatusEnum_1.EDocumentStatusScriptIdAlias];
        });
        return result;
    };
    exports.queryTransactionGnreEDocumentStatus = queryTransactionGnreEDocumentStatus;
    var queryTransactionEDocumentStatus = function (transactionId) {
        if (!transactionId)
            return null;
        var result = null;
        var sql = "SELECT ".concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(dao_2.CustomListFields.ScriptId, " as ").concat(certifiedEDocumentStatusEnum_1.EDocumentStatusScriptIdAlias, ", \n                 FROM   ").concat(transaction_1.TransactionTable, " (NOLOCK)\n                 LEFT JOIN ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, " (NOLOCK) ON (\n                         ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentStatus, " = ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(dao_2.CustomListFields.Id, ")\n                 WHERE  ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId);
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        results.forEach(function (row) {
            result = row[certifiedEDocumentStatusEnum_1.EDocumentStatusScriptIdAlias];
        });
        return result;
    };
    exports.queryTransactionEDocumentStatus = queryTransactionEDocumentStatus;
    var querySourceTransactionData = function (transactionId) {
        if (!transactionId)
            return null;
        var result = {
            transactionId: null,
            recordType: null
        };
        var sourceTransaction = "sourceTransaction";
        var cancelTransaction = "cancelTransaction";
        var sql = "SELECT TOP 1 NVL(".concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, ",\n                                  ").concat(cancelTransaction, ".").concat(transaction_1.TransactionFields.CreatedFrom, ") as ").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, ",\n                              ").concat(sourceTransaction, ".").concat(transaction_1.TransactionFields.RecordType, "\n                FROM ").concat(transaction_1.TransactionLineTable, "\n                JOIN ").concat(transaction_1.TransactionTable, " as ").concat(cancelTransaction, " (NOLOCK) ON\n                     ").concat(cancelTransaction, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, "\n                JOIN ").concat(transaction_1.TransactionTable, " as ").concat(sourceTransaction, " (NOLOCK) ON\n                     (").concat(sourceTransaction, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, " OR\n                      ").concat(sourceTransaction, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(cancelTransaction, ".").concat(transaction_1.TransactionFields.CreatedFrom, ")\n                WHERE  ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transactionId, " AND \n                       (").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, " IS NOT NULL OR\n                       ").concat(cancelTransaction, ".").concat(transaction_1.TransactionFields.CreatedFrom, " IS NOT NULL)");
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        results.forEach(function (row) {
            result.transactionId = row[transaction_1.TransactionLineStandardFields.CreatedFrom];
            result.recordType = row[transaction_1.TransactionFields.RecordType];
        });
        return result;
    };
    exports.querySourceTransactionData = querySourceTransactionData;
    var queryCorrectionLetterSourceTransactionType = function (transactionId) {
        if (!transactionId)
            return null;
        var result = null;
        var sql = "SELECT TOP 1 sourcetransaction.".concat(transaction_1.TransactionFields.RecordType, "\n                FROM ").concat(transaction_1.TransactionTable, " \n                INNER JOIN ").concat(transaction_1.TransactionTable, " as sourcetransaction ON sourcetransaction.").concat(transaction_1.TransactionFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CreatedFrom, "\n                WHERE  ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId, " AND \n                       ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CreatedFrom, " IS NOT NULL");
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        results.forEach(function (row) {
            result = row[transaction_1.TransactionFields.RecordType];
        });
        return result;
    };
    exports.queryCorrectionLetterSourceTransactionType = queryCorrectionLetterSourceTransactionType;
    var queryTransactionCorrectionLetterFields = function (transactionId) {
        if (!transactionId)
            return null;
        var result = null;
        var sql = "SELECT ".concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Subsidiary, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Entity, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CustomerFederalTaxRegistration, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.VendorFederalTaxRegistration, ",\n                        NVL(").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.EDocumentPackageId, ", ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.EDocumentPackageId, ") as edocpackageid,\n                        ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.ExternalId, " as edoccategoryextid\n                 FROM   ").concat(transaction_1.TransactionTable, " (NOLOCK)\n                 INNER JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON\n                 ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionLineStandardFields.Id, " AND \n                 ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'T'\n                 LEFT JOIN ").concat(customer_1.CustomerTable, " (NOLOCK) ON ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Entity, "\n                 LEFT JOIN ").concat(vendor_1.VendorTable, " (NOLOCK) ON ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Entity, "\n                 LEFT JOIN ").concat(eDocumentCategory_1.EDocumentCategoryTable, " (NOLOCK) ON ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentCategory, "\n                 WHERE  ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId);
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (results.length > 0) {
            result = {
                subsidiary: results[0][transaction_1.TransactionItemFields.Subsidiary],
                subsidiaryFederalTaxRegistration: results[0][transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration],
                entity: results[0][transaction_1.TransactionFields.Entity],
                customerFederalTaxRegistration: results[0][transaction_1.TransactionFields.CustomerFederalTaxRegistration],
                vendorFederalTaxRegistration: results[0][transaction_1.TransactionFields.VendorFederalTaxRegistration],
                eDocumentPackage: results[0]["edocpackageid"],
                eDocumentCategoryExternalId: results[0]["edoccategoryextid"]
            };
        }
        return result;
    };
    exports.queryTransactionCorrectionLetterFields = queryTransactionCorrectionLetterFields;
    var getCertifiedTransactionEDocumentStatusFields = function (context) {
        var fieldValues = getDefaultFieldValues(context);
        fieldValues.push({
            id: transaction_1.TransactionFields.CertificationDate,
            value: context.returnedInfo.certificationDate
        }, {
            id: transaction_1.TransactionFields.CertificationProtocol,
            value: context.returnedInfo.certificationProtocol
        }, {
            id: transaction_1.TransactionFields.AccessKey,
            value: context.returnedInfo.accessKey
        }, {
            id: transaction_1.TransactionFields.EDocumentXmlFile,
            value: context.returnedInfo.certificationReturnFileId
        }, {
            id: transaction_1.TransactionFields.CertifiedEDocumentLink,
            value: context.returnedInfo.certifiedDocumentViewUrl
        }, {
            id: transaction_1.TransactionFields.EDocumentCertificationReturnLink,
            value: context.returnedInfo.ecsReturnRecordUrl
        });
        if (context.returnedInfo.certifiedDocumentSeries) {
            fieldValues.push({
                id: transaction_1.TransactionFields.CertifiedDocumentSeries,
                value: context.returnedInfo.certifiedDocumentSeries
            });
        }
        if (context.returnedInfo.certifiedDocumentNumber != "") {
            fieldValues.push({
                id: transaction_1.TransactionFields.CertifiedDocumentNumber,
                value: context.returnedInfo.certifiedDocumentNumber
            });
        }
        var certifiedEDocumentStatus = getCertifiedEDocumentStatus(context.recordType, context.recordId);
        var transactionCertifiedStatus = (0, exports.getTransactionStatusFromEDocumentStatus)(context.recordType, certifiedEDocumentStatus);
        if (transactionCertifiedStatus) {
            fieldValues.push({
                id: transaction_1.TransactionFields.TransactionStatus,
                value: transactionCertifiedStatus
            }, {
                id: transaction_1.TransactionFields.CertificationDate,
                value: context.returnedInfo.certificationDate
            });
        }
        return fieldValues;
    };
    exports.getCertifiedTransactionEDocumentStatusFields = getCertifiedTransactionEDocumentStatusFields;
    var getCertifiedEDocumentStatus = function (recordType, recordId) {
        if ((0, importBillDAO_1.isImportBillCreatedFromPurchaseOrder)(recordType, recordId)) {
            return certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.CertifiedWithoutPosting;
        }
        return certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified;
    };
    var setCertifiedGnreEDocumentStatusFields = function (context) {
        var recordWrapperObj = new dao_1.RecordWrapper(context.recordType);
        var fieldValues = getGnreStatusFieldValues(context);
        fieldValues.push({
            id: transaction_1.TransactionFields.GnreXmlFile,
            value: context.returnedInfo.certificationReturnFileId
        }, {
            id: transaction_1.TransactionFields.GnrePdfFile,
            value: context.returnedInfo.pdfFileId
        }, {
            id: transaction_1.TransactionFields.GnreReturnRecord,
            value: context.returnedInfo.ecsReturnRecordUrl
        });
        recordWrapperObj.submitFields(context.recordId, fieldValues);
    };
    exports.setCertifiedGnreEDocumentStatusFields = setCertifiedGnreEDocumentStatusFields;
    var setInvoiceBulkNumber = function (recordId, bulkNumber) {
        var recordWrapperObj = new dao_1.RecordWrapper(transaction_1.InvoiceRecordType);
        var fieldValue = [
            {
                id: transaction_1.TransactionFields.EDocumentBulkNumber,
                value: bulkNumber
            }
        ];
        recordWrapperObj.submitFields(recordId, fieldValue);
    };
    exports.setInvoiceBulkNumber = setInvoiceBulkNumber;
    var setCanceledTransactionEDocumentFields = function (recordType, recordId, cancellationDate, pdfFileId) {
        var recordWrapperObj = new dao_1.RecordWrapper(recordType);
        var fieldValues = [];
        fieldValues.push({
            id: transaction_1.TransactionFields.EDocumentStatus,
            value: new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Canceled)
        }, {
            id: transaction_1.TransactionFields.CancellationDate,
            value: cancellationDate
        });
        var transactionCanceledStatus = (0, exports.getTransactionStatusFromEDocumentStatus)(recordType, certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Canceled);
        if (transactionCanceledStatus !== null) {
            fieldValues.push({
                id: transaction_1.TransactionFields.TransactionStatus,
                value: transactionCanceledStatus
            });
        }
        if (pdfFileId) {
            fieldValues.push({
                id: transaction_1.TransactionFields.EDocumentPdfFile,
                value: pdfFileId
            });
        }
        recordWrapperObj.submitFields(recordId, fieldValues);
    };
    exports.setCanceledTransactionEDocumentFields = setCanceledTransactionEDocumentFields;
    var getTransactionStatusFromEDocumentStatus = function (recordType, eDocumentStatus) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        var _k;
        var transactionStatusMap = (_a = {},
            _a[cancellationJournal_1.CancellationJournalTransactionType] = (_b = {},
                _b[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification] = cancellationJournal_1.CancellationJournalStatusEnum.SentForCertification,
                _b[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified] = cancellationJournal_1.CancellationJournalStatusEnum.Certified,
                _b[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected] = cancellationJournal_1.CancellationJournalStatusEnum.Rejected,
                _b),
            _a[eDocumentCancellation_1.EDocumentCancellationCustomTransactionType] = (_c = {},
                _c[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification] = eDocumentCancellation_1.EDocumentCancellationStatusEnum.SentForCertification,
                _c[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified] = eDocumentCancellation_1.EDocumentCancellationStatusEnum.Certified,
                _c[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected] = eDocumentCancellation_1.EDocumentCancellationStatusEnum.Rejected,
                _c),
            _a[outboundDelivery_1.OutboundDeliveryCustomTransactionType] = (_d = {},
                _d[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted] = outboundDelivery_1.OutboundDeliveryStatusEnum.NotStarted,
                _d[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification] = outboundDelivery_1.OutboundDeliveryStatusEnum.SentForCertification,
                _d[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified] = outboundDelivery_1.OutboundDeliveryStatusEnum.Certified,
                _d[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected] = outboundDelivery_1.OutboundDeliveryStatusEnum.Rejected,
                _d[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Canceled] = outboundDelivery_1.OutboundDeliveryStatusEnum.Canceled,
                _d),
            _a[inboundDelivery_1.InboundDeliveryCustomTransactionType] = (_e = {},
                _e[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted] = inboundDelivery_1.InboundDeliveryStatusEnum.NotStarted,
                _e[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification] = inboundDelivery_1.InboundDeliveryStatusEnum.SentForCertification,
                _e[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified] = inboundDelivery_1.InboundDeliveryStatusEnum.Certified,
                _e[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected] = inboundDelivery_1.InboundDeliveryStatusEnum.Rejected,
                _e[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Canceled] = inboundDelivery_1.InboundDeliveryStatusEnum.Canceled,
                _e),
            _a[inboundDelivery_1.InboundDeliveryCreditCustomTransactionType] = (_f = {},
                _f[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted] = inboundDelivery_1.InboundDeliveryStatusEnum.NotStarted,
                _f[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification] = inboundDelivery_1.InboundDeliveryStatusEnum.SentForCertification,
                _f[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified] = inboundDelivery_1.InboundDeliveryStatusEnum.Certified,
                _f[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected] = inboundDelivery_1.InboundDeliveryStatusEnum.Rejected,
                _f[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Canceled] = inboundDelivery_1.InboundDeliveryStatusEnum.Canceled,
                _f),
            _a[goodsReturn_1.GoodsReturnCustomTransactionType] = (_g = {},
                _g[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted] = goodsReturn_1.GoodsReturnStatusEnum.NotStarted,
                _g[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification] = goodsReturn_1.GoodsReturnStatusEnum.SentForCertification,
                _g[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified] = goodsReturn_1.GoodsReturnStatusEnum.Certified,
                _g[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected] = goodsReturn_1.GoodsReturnStatusEnum.Rejected,
                _g[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Canceled] = goodsReturn_1.GoodsReturnStatusEnum.Canceled,
                _g),
            _a[importBill_1.ImportBillTransactionType] = (_h = {},
                _h[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted] = importBill_1.ImportBillTStatusEnum.NotStarted,
                _h[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification] = importBill_1.ImportBillTStatusEnum.SentForCertification,
                _h[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified] = importBill_1.ImportBillTStatusEnum.Certified,
                _h[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.CertifiedWithoutPosting] = importBill_1.ImportBillTStatusEnum.CertifiedWithoutPosting,
                _h[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected] = importBill_1.ImportBillTStatusEnum.Rejected,
                _h[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Canceled] = importBill_1.ImportBillTStatusEnum.Canceled,
                _h),
            _a[correctionLetter_1.CorrectionLetterCustomTransactionType] = (_j = {},
                _j[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification] = correctionLetter_1.CorrectionLetterStatusEnum.SentForCertification,
                _j[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified] = correctionLetter_1.CorrectionLetterStatusEnum.Certified,
                _j[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected] = correctionLetter_1.CorrectionLetterStatusEnum.Rejected,
                _j),
            _a);
        if (!transactionStatusMap[recordType])
            return null;
        return (_k = transactionStatusMap[recordType][eDocumentStatus]) !== null && _k !== void 0 ? _k : null;
    };
    exports.getTransactionStatusFromEDocumentStatus = getTransactionStatusFromEDocumentStatus;
    var getDefaultTransactionEDocumentStatusFields = function (context, updateTranStatus) {
        var fieldValues = getDefaultFieldValues(context);
        if (updateTranStatus) {
            fieldValues.push({
                id: transaction_1.TransactionFields.TransactionStatus,
                value: (0, exports.getTransactionStatusFromEDocumentStatus)(context.recordType, context.status)
            });
        }
        return fieldValues;
    };
    exports.getDefaultTransactionEDocumentStatusFields = getDefaultTransactionEDocumentStatusFields;
    var setDefaultGnreEDocumentStatusFields = function (context) {
        var recordWrapperObj = new dao_1.RecordWrapper(context.recordType);
        var fieldValues = getGnreStatusFieldValues(context);
        recordWrapperObj.submitFields(context.recordId, fieldValues);
    };
    exports.setDefaultGnreEDocumentStatusFields = setDefaultGnreEDocumentStatusFields;
    function getDefaultFieldValues(context) {
        return [
            {
                id: transaction_1.TransactionFields.EDocumentStatus,
                value: new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(context.status)
            },
            {
                id: transaction_1.TransactionFields.EDocumentReturnMessage,
                value: context.returnedInfo.message
            }
        ];
    }
    function getGnreStatusFieldValues(context) {
        return [
            {
                id: transaction_1.TransactionFields.GnreEDocumentStatus,
                value: new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(context.status)
            },
            {
                id: transaction_1.TransactionFields.GnreEDocumentReturnMessage,
                value: context.returnedInfo.message
            }
        ];
    }
    var setDocumentNumber = function (recordId, documentNumber, fieldId, transactionType) {
        var recordWrapperObj = new dao_1.RecordWrapper(transactionType);
        var fieldValue = [
            {
                id: fieldId,
                value: documentNumber.toFixed()
            }
        ];
        recordWrapperObj.submitFields(recordId, fieldValue);
    };
    exports.setDocumentNumber = setDocumentNumber;
    var listSeriesFromTaxAuthorityEcsAPI = function (context) {
        if (context == null)
            return null;
        var apiParams = {
            functionName: "listSeriesFromTaxAuthority",
            apiContext: context
        };
        var result = (0, ecsAPILib_1.callEcsApiSuitelet)(apiParams);
        if (result.success) {
            return result.seriesList;
        }
    };
    exports.listSeriesFromTaxAuthorityEcsAPI = listSeriesFromTaxAuthorityEcsAPI;
    var incrementSeriesDocumentNumberEcsAPI = function (context) {
        if (context == null)
            return null;
        var result = (0, ecsAPILib_1.incrementSeriesDocumentNumber)(context);
        if (result.success) {
            return Number(result.documentNumber);
        }
    };
    exports.incrementSeriesDocumentNumberEcsAPI = incrementSeriesDocumentNumberEcsAPI;
    var incrementEDocBulkNumberEcsAPI = function (context) {
        if (context == null)
            return null;
        var result = (0, ecsAPILib_1.incrementEDocBulkNumber)(context);
        if (result.success) {
            return result.bulkNumber;
        }
    };
    exports.incrementEDocBulkNumberEcsAPI = incrementEDocBulkNumberEcsAPI;
    var getEntityFieldId = function (transactionType) {
        return transactionType.toString() === correctionLetter_1.CorrectionLetterCustomTransactionType ? correctionLetter_1.CorrectionLetterFields.Entity : transaction_1.TransactionFields.Entity;
    };
    exports.getEntityFieldId = getEntityFieldId;
    var queryTransactionEDocumentStatusAndCategory = function (transactionId) {
        if (!transactionId)
            return null;
        var result = null;
        var sql = "SELECT ".concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(dao_2.CustomListFields.ScriptId, " as ").concat(certifiedEDocumentStatusEnum_1.EDocumentStatusScriptIdAlias, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentCategory, ",\n                        ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.ExternalId, "\n                 FROM   ").concat(transaction_1.TransactionTable, " (NOLOCK)\n                 INNER JOIN ").concat(eDocumentCategory_1.EDocumentCategoryTable, " (NOLOCK) ON ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentCategory, "\n                 LEFT JOIN ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, " (NOLOCK) ON (\n                         ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(dao_2.CustomListFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentStatus, ")\n                 WHERE  ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId);
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        results.forEach(function (row) {
            result = {
                status: row[certifiedEDocumentStatusEnum_1.EDocumentStatusScriptIdAlias],
                categoryId: row[transaction_1.TransactionFields.EDocumentCategory],
                categoryExternalId: row[eDocumentCategory_1.EDocumentCategoryFields.ExternalId]
            };
        });
        return result;
    };
    exports.queryTransactionEDocumentStatusAndCategory = queryTransactionEDocumentStatusAndCategory;
    var queryTransactionEDocumentCategory = function (transactionId) {
        if (!transactionId)
            return null;
        var result = null;
        var sql = "SELECT ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, " as transactionrecordtype,\n                        sourcetransaction.").concat(transaction_1.TransactionStandardFields.RecordType, " as sourcetransactionrecordtype,\n                        transactioncategory.").concat(eDocumentCategory_1.EDocumentCategoryFields.Id, " as transactioncategoryid,\n                        transactioncategory.").concat(eDocumentCategory_1.EDocumentCategoryFields.ExternalId, " as transactioncategoryextid,\n                        sourcetransactioncategory.").concat(eDocumentCategory_1.EDocumentCategoryFields.Id, " as sourcetransactioncategoryid,\n                        sourcetransactioncategory.").concat(eDocumentCategory_1.EDocumentCategoryFields.ExternalId, " as sourcetransactioncategoryextid\n                 FROM   ").concat(transaction_1.TransactionTable, " (NOLOCK)\n                 INNER JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON (\n                    ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionLineStandardFields.Id, " AND \n                    ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'T')\n                 LEFT JOIN ").concat(transaction_1.TransactionTable, " as sourcetransaction (NOLOCK) ON\n                    (sourcetransaction.").concat(transaction_1.TransactionFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, " OR\n                    sourcetransaction.").concat(transaction_1.TransactionFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CreatedFrom, ")\n                 LEFT JOIN ").concat(eDocumentCategory_1.EDocumentCategoryTable, " as transactioncategory (NOLOCK) ON\n                    transactioncategory.").concat(eDocumentCategory_1.EDocumentCategoryFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentCategory, "\n                 LEFT JOIN ").concat(eDocumentCategory_1.EDocumentCategoryTable, " as sourcetransactioncategory (NOLOCK) ON\n                    sourcetransactioncategory.").concat(eDocumentCategory_1.EDocumentCategoryFields.Id, " = sourcetransaction.").concat(transaction_1.TransactionFields.EDocumentCategory, "                 \n                 WHERE  ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId);
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        results.forEach(function (row) {
            result = {
                id: row[transaction_1.TransactionFields.Id],
                transactionType: (row["transactionrecordtype"] === eDocumentCancellation_1.EDocumentCancellationCustomTransactionType ||
                    row["transactionrecordtype"] === cancellationJournal_1.CancellationJournalTransactionType
                    ? row["sourcetransactionrecordtype"]
                    : row["transactionrecordtype"]),
                categoryId: (row["transactioncategoryid"] || row["sourcetransactioncategoryid"]),
                categoryExternalId: (row["transactioncategoryextid"] || row["sourcetransactioncategoryextid"])
            };
        });
        return result;
    };
    exports.queryTransactionEDocumentCategory = queryTransactionEDocumentCategory;
    var queryTransactionEITemplate = function (transactionId) {
        if (!transactionId)
            return null;
        var sql = "SELECT ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionEIFields.Template, ",\n                        ").concat(eiTemplate_1.EiTemplateTable, ".").concat(eiTemplate_1.EiTemplateFields.Name, "\n                 FROM   ").concat(transaction_1.TransactionTable, " (NOLOCK)\n                 INNER JOIN ").concat(eiTemplate_1.EiTemplateTable, " (NOLOCK) ON ").concat(eiTemplate_1.EiTemplateTable, ".").concat(eiTemplate_1.EiTemplateFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionEIFields.Template, "\n                 WHERE  ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId);
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (results && results.length > 0) {
            return {
                id: results[0][transaction_1.TransactionEIFields.Template],
                name: results[0][eiTemplate_1.EiTemplateFields.Name]
            };
        }
        return null;
    };
    exports.queryTransactionEITemplate = queryTransactionEITemplate;
    var setTransactionPdfFileField = function (transactionId, transactionType, fileId) {
        var recordWrapperObj = new dao_1.RecordWrapper(transactionType);
        var fieldValue = [
            {
                id: transaction_1.TransactionFields.EDocumentPdfFile,
                value: fileId
            }
        ];
        recordWrapperObj.submitFields(transactionId, fieldValue);
    };
    exports.setTransactionPdfFileField = setTransactionPdfFileField;
    var queryTransactionEDocumentFileIds = function (transactionId) {
        if (transactionId == null)
            return null;
        var fileIds = [];
        // TODO: Fields of type DOCUMENT are not exposed in N/query - NSCorp issue 652591 raised
        var search = new dao_1.SearchWrapper("invoice");
        var result = search.lookupFields(transactionId, [transaction_1.TransactionFields.EDocumentXmlFile, transaction_1.TransactionFields.EDocumentPdfFile]);
        if (result) {
            fileIds.push(result[transaction_1.TransactionFields.EDocumentXmlFile].value);
            fileIds.push(result[transaction_1.TransactionFields.EDocumentPdfFile].value);
        }
        return fileIds;
    };
    exports.queryTransactionEDocumentFileIds = queryTransactionEDocumentFileIds;
    var queryCfopSuggestionTransactionData = function (subsidiaryId, entityId, transactionNatureId, transactionType) {
        var entityTable = (0, entityDAO_1.queryTableNameByEntityId)(entityId);
        if (!entityTable) {
            return {
                stateTaxRegistration: "",
                transactionAddress: null
            };
        }
        var entityFields = getEntityFieldsByTableName(entityTable);
        var sql = "SELECT subsidiaryAddress.".concat(address_1.AddressFields.State, " as subsidiaryState,\n                        subCity.").concat(city_1.CityFields.Name, " as subsidiaryCity,\n                        entityAddress.").concat(address_1.AddressFields.State, " as entityState,\n                        entityCity.").concat(city_1.CityFields.Name, " as entityCity,\n                        ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.OutgoingIntrastateCfop, " as outgoingIntrastateCfop,\n                        ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.OutgoingInterstateCfop, " as outgoingInterstateCfop,\n                        ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.OutgoingInternationalCfop, " as outgoingInternationalCfop,\n                        ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.IncomingIntrastateCfop, " as incomingIntrastateCfop,\n                        ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.IncomingInterstateCfop, " as incomingInterstateCfop,\n                        ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.IncomingInternationalCfop, " as incomingInternationalCfop,\n                        ").concat(entityTable, ".").concat(entityFields.StateTaxRegistration, " as statetaxregistration\n\n                    FROM ").concat(transactionNature_1.TransactionNatureTable, " (NOLOCK)\n                        INNER JOIN ").concat(entityTable, " (NOLOCK) ON ").concat(entityTable, ".").concat(entityFields.Id, " = ").concat(entityId, "\n                        LEFT JOIN ").concat(address_1.EntityAddressTable, " (NOLOCK) entityAddress ON ").concat(entityTable, ".").concat(entityFields.DefaultShippingAddress, " = entityAddress.").concat(address_1.AddressFields.Id, "\n                        INNER JOIN ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK) ON ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(subsidiaryId, "\n                        LEFT JOIN ").concat(address_1.SubsidiaryShippingAddressTable, " (NOLOCK) subsidiaryAddress ON ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.ShippingAddress, " = subsidiaryAddress.").concat(address_1.AddressFields.Id, "\n                        LEFT JOIN ").concat(city_1.CityTable, " (NOLOCK) subCity ON subsidiaryAddress.").concat(address_1.AddressFields.CityBRL, " = subCity.").concat(city_1.CityFields.Id, "\n                        LEFT JOIN ").concat(city_1.CityTable, " (NOLOCK) entityCity ON entityAddress.").concat(address_1.AddressFields.CityBRL, " = entityCity.").concat(city_1.CityFields.Id, "\n                    WHERE ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.Id, " = ").concat(transactionNatureId);
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (result && result.length > 0) {
            return {
                transactionAddress: {
                    subsidiaryCity: result[0]["subsidiarycity"],
                    subsidiaryState: result[0]["subsidiarystate"],
                    entityCity: result[0]["entitycity"],
                    entityState: result[0]["entitystate"],
                    incomingIntrastateCfop: result[0]["incomingintrastatecfop"],
                    incomingInterstateCfop: result[0]["incominginterstatecfop"],
                    incomingInternationalCfop: result[0]["incominginternationalcfop"],
                    outgoingIntrastateCfop: result[0]["outgoingintrastatecfop"],
                    outgoingInterstateCfop: result[0]["outgoinginterstatecfop"],
                    outgoingInternationalCfop: result[0]["outgoinginternationalcfop"],
                    transactionDirection: (0, transactionLib_1.getTransactionDirection)(transactionType)
                },
                stateTaxRegistration: result[0]["statetaxregistration"]
            };
        }
        return {
            stateTaxRegistration: "",
            transactionAddress: null
        };
    };
    exports.queryCfopSuggestionTransactionData = queryCfopSuggestionTransactionData;
    var getEntityFieldsByTableName = function (tableName) {
        var _a;
        var _b;
        var entityFieldsMap = (_a = {},
            _a[vendor_1.VendorTable] = vendor_1.VendorFields,
            _a[customer_1.CustomerTable] = customer_1.CustomerFields,
            _a[job_1.JobTable] = job_1.JobFields,
            _a);
        return (_b = entityFieldsMap[tableName]) !== null && _b !== void 0 ? _b : null;
    };
    var queryJournalLinesCreationData = function (transactionId) {
        if (transactionId == null)
            return [];
        var sql = "SELECT ".concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.Debit, ",\n                        ").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.Credit, ",\n                        ").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.Account, ",\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Memo, ",\n                        ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.IncomeAccount, ",\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.TranId, "\n                 FROM ").concat(transaction_1.TransactionTable, "\n                      LEFT JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON\n                           ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, "\n                           AND ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.IsCOGS, " = 'F'\n                      LEFT JOIN ").concat(transaction_1.TransactionAccountingLineTable, " (NOLOCK) ON\n                           (").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.Transaction, "\n                           AND ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Id, " = ").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.TransactionLine, ")\n                      LEFT JOIN ").concat(item_1.ItemTable, " (NOLOCK) ON\n                           ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Item, " = ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Id, "\n                      LEFT JOIN ").concat(accountBook_1.AccountingBookTable, " (NOLOCK) ON\n                           ").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.AccountingBook, " = ").concat(accountBook_1.AccountingBookTable, ".").concat(accountBook_1.AccountingBookFields.Id, "\n                 WHERE ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " = '").concat(transactionId, "'\n                       AND (").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.Debit, " > 0\n                           OR ").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.Credit, " > 0)\n                       AND ").concat(accountBook_1.AccountingBookTable, ".").concat(accountBook_1.AccountingBookFields.IsPrimary, " = 'T'");
        var glLines = new dao_1.QueryWrapper().runSuiteQL(sql);
        var journalLines = [];
        if (glLines && glLines.length > 0) {
            glLines.forEach(function (line) {
                var _a, _b;
                journalLines.push({
                    debit: (_a = line[transaction_1.TransactionAccountingLineFields.Debit]) !== null && _a !== void 0 ? _a : 0.0,
                    credit: (_b = line[transaction_1.TransactionAccountingLineFields.Credit]) !== null && _b !== void 0 ? _b : 0.0,
                    account: line[transaction_1.TransactionAccountingLineFields.Account],
                    memo: line[transaction_1.TransactionLineStandardFields.Memo],
                    incomeAccount: line[item_1.ItemFields.IncomeAccount],
                    docNum: line[transaction_1.TransactionFields.TranId]
                });
            });
        }
        return journalLines;
    };
    exports.queryJournalLinesCreationData = queryJournalLinesCreationData;
    var queryImportBillTransformData = function (transactionId) {
        if (transactionId == null)
            return [];
        var ImportBillTransactionAlias = "importbilldeliverytransaction";
        var TransactionLineAlias = "transactionline";
        var sql = "SELECT ".concat(TransactionLineAlias, ".").concat(transaction_1.TransactionFields.Subsidiary, ",\n                     ").concat(ImportBillTransactionAlias, ".").concat(transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, ",\n                     ").concat(ImportBillTransactionAlias, ".").concat(transaction_1.TransactionStandardFields.TransactionNumber, ",\n                     ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.CreditForeignAmount, ",\n                     ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.DebitForeignAmount, ",\n                     ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.ExpenseAccount, ",\n                     ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.Memo, "\n                 FROM ").concat(transaction_1.TransactionTable, " as ").concat(ImportBillTransactionAlias, "\n                 LEFT JOIN ").concat(transaction_1.TransactionLineTable, " as ").concat(TransactionLineAlias, " (NOLOCK) ON\n                     ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(ImportBillTransactionAlias, ".").concat(transaction_1.TransactionFields.Id, "\n                 WHERE ").concat(ImportBillTransactionAlias, ".").concat(transaction_1.TransactionFields.Id, " = '").concat(transactionId, "'\n                     AND (").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.CreditForeignAmount, " IS NOT NULL\n                     OR ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.DebitForeignAmount, " IS NOT NULL)");
        return (0, exports.processDeliveryTransformQuery)(sql);
    };
    exports.queryImportBillTransformData = queryImportBillTransformData;
    var queryVendorCreditTransformData = function (transactionId) {
        if (transactionId == null)
            return [];
        var vendorCreditTransactionAlias = "vendorcreditdeliverytransaction";
        var TransactionLineAlias = "transactionline";
        var sql = "SELECT ".concat(TransactionLineAlias, ".").concat(transaction_1.TransactionFields.Subsidiary, ",\n                     ").concat(vendorCreditTransactionAlias, ".").concat(transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, ",\n                     ").concat(vendorCreditTransactionAlias, ".").concat(transaction_1.TransactionStandardFields.TransactionNumber, ",\n                     ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.CreditForeignAmount, ",\n                     ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.DebitForeignAmount, ",\n                     ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.ExpenseAccount, ",\n                     ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.Memo, "\n                 FROM ").concat(transaction_1.TransactionTable, " as ").concat(vendorCreditTransactionAlias, "\n                 LEFT JOIN ").concat(transaction_1.TransactionLineTable, " as ").concat(TransactionLineAlias, " (NOLOCK) ON\n                     ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(vendorCreditTransactionAlias, ".").concat(transaction_1.TransactionFields.Id, "\n                 WHERE ").concat(vendorCreditTransactionAlias, ".").concat(transaction_1.TransactionFields.Id, " = '").concat(transactionId, "'\n                     AND (").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.CreditForeignAmount, " IS NOT NULL\n                     OR ").concat(TransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.DebitForeignAmount, " IS NOT NULL)");
        return (0, exports.processDeliveryTransformQuery)(sql);
    };
    exports.queryVendorCreditTransformData = queryVendorCreditTransformData;
    var queryDeliveryTransactionTransformData = function (transactionId) {
        if (transactionId == null)
            return [];
        var DeliveryTransactionAlias = "deliverytransaction";
        var DeliveryLineAlias = "deliverylinetransaction";
        var JournalTransactionAlias = "journaltransaction";
        var JournalTransactionLineAlias = "journaltransactionline";
        var sql = "SELECT ".concat(DeliveryLineAlias, ".").concat(transaction_1.TransactionFields.Subsidiary, ",\n                     ").concat(DeliveryTransactionAlias, ".").concat(transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, ",\n                     ").concat(DeliveryTransactionAlias, ".").concat(transaction_1.TransactionStandardFields.TransactionNumber, ",\n                     ").concat(DeliveryLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.ExpenseAccount, " as deliveryaccount,\n                     ").concat(JournalTransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.CreditForeignAmount, ",\n                     ").concat(JournalTransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.DebitForeignAmount, ",\n                     ").concat(JournalTransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.ExpenseAccount, ",\n                     ").concat(JournalTransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.Memo, "\n                 FROM ").concat(transaction_1.TransactionTable, " as ").concat(DeliveryTransactionAlias, "\n                 INNER JOIN ").concat(transaction_1.TransactionLineTable, " as ").concat(DeliveryLineAlias, " (NOLOCK) ON\n                     ").concat(DeliveryLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(DeliveryTransactionAlias, ".").concat(transaction_1.TransactionFields.Id, "\n                     AND ").concat(DeliveryLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.LineItem, " = 0\n                 LEFT JOIN ").concat(transaction_1.TransactionTable, " as ").concat(JournalTransactionAlias, " (NOLOCK) ON\n                     ").concat(JournalTransactionAlias, ".").concat(deliveryJournal_1.DeliveryJournalFields.CreatedFrom, " = ").concat(DeliveryTransactionAlias, ".").concat(transaction_1.TransactionFields.Id, " AND\n                     ").concat(JournalTransactionAlias, ".").concat(transaction_1.TransactionFields.RecordType, " = '").concat(deliveryJournal_1.DeliveryJournalTransactionType, "'\n                 LEFT JOIN ").concat(transaction_1.TransactionLineTable, " as ").concat(JournalTransactionLineAlias, " (NOLOCK) ON\n                     ").concat(JournalTransactionLineAlias, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(JournalTransactionAlias, ".").concat(transaction_1.TransactionFields.Id, "\n                 WHERE ").concat(DeliveryTransactionAlias, ".").concat(transaction_1.TransactionFields.Id, " = '").concat(transactionId, "'");
        return (0, exports.processDeliveryTransformQuery)(sql);
    };
    exports.queryDeliveryTransactionTransformData = queryDeliveryTransactionTransformData;
    var processDeliveryTransformQuery = function (sqlQuery) {
        var deliveryLines = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        var cancellationLines = [];
        if (deliveryLines && deliveryLines.length > 0) {
            deliveryLines.forEach(function (line) {
                var _a, _b;
                cancellationLines.push({
                    debit: (_a = line[transaction_1.TransactionLineStandardFields.DebitForeignAmount]) !== null && _a !== void 0 ? _a : 0.0,
                    credit: (_b = line[transaction_1.TransactionLineStandardFields.CreditForeignAmount]) !== null && _b !== void 0 ? _b : 0.0,
                    account: line[transaction_1.TransactionLineStandardFields.ExpenseAccount],
                    memo: line[transaction_1.TransactionLineStandardFields.Memo],
                    docNum: line[transaction_1.TransactionStandardFields.TransactionNumber],
                    subsidiary: line[transaction_1.TransactionLineStandardFields.Subsidiary],
                    subsidiaryFederalTaxRegistration: line[transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration],
                    deliveryTransactionAccount: line["deliveryaccount"]
                });
            });
        }
        return cancellationLines;
    };
    exports.processDeliveryTransformQuery = processDeliveryTransformQuery;
    var queryTermByTransactionId = function (transactionId) {
        var termCustomField = null;
        var sql = "SELECT\n                    ".concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Terms, ", \n                    ").concat(termCustomFields_1.TermCustomFieldsRecordType, ".").concat(termCustomFields_1.TermCustomFields.Id, ", \n                    ").concat(termCustomFields_1.TermCustomFieldsRecordType, ".").concat(termCustomFields_1.TermCustomFields.Fine, ", \n                    ").concat(termCustomFields_1.TermCustomFieldsRecordType, ".").concat(termCustomFields_1.TermCustomFields.DailyInterest, ",\n                    ").concat(query.Type.TERM, ".").concat(term_1.TermFields.Installment, "                    \n                 FROM ").concat(transaction_1.TransactionRecordType, " (NOLOCK)\n                 LEFT JOIN ").concat(termCustomFields_1.TermCustomFieldsRecordType, " (NOLOCK) ON \n                           ").concat(termCustomFields_1.TermCustomFieldsRecordType, ".").concat(termCustomFields_1.TermCustomFields.Term, " = ").concat(transaction_1.TransactionFields.Terms, "\n                 LEFT JOIN ").concat(query.Type.TERM, " (NOLOCK) ON \n                           ").concat(query.Type.TERM, ".").concat(term_1.TermFields.Id, " = ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Terms, "\n                 WHERE ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Id, " = '").concat(transactionId, "'");
        var transactions = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (transactions && transactions.length > 0) {
            termCustomField = {
                id: transactions[0][termCustomFields_1.TermCustomFields.Id],
                term: transactions[0][transaction_1.TransactionFields.Terms],
                fine: (0, roundingLib_1.multiply)(transactions[0][termCustomFields_1.TermCustomFields.Fine], 100),
                dailyinterest: (0, roundingLib_1.multiply)(transactions[0][termCustomFields_1.TermCustomFields.DailyInterest], 100),
                installment: transactions[0][term_1.TermFields.Installment] === "T"
            };
        }
        return termCustomField;
    };
    exports.queryTermByTransactionId = queryTermByTransactionId;
    var queryAfrmmExpenseAmount = function (transactionId) {
        var afrmmAmount = 0;
        var sql = "\n        SELECT\n            ".concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.NetAmount, "\n        FROM \n            ").concat(transaction_1.TransactionTable, " (NOLOCK)\n        INNER JOIN\n            ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON \n            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " AND\n            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Category, " IS NOT NULL\n        INNER JOIN\n            ").concat(expenseCategory_1.ExpenseCategoryTable, " (NOLOCK) ON\n            ").concat(expenseCategory_1.ExpenseCategoryTable, ".").concat(expenseCategory_1.ExpenseCategoryFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Category, " AND\n            UPPER(").concat(expenseCategory_1.ExpenseCategoryTable, ".").concat(expenseCategory_1.ExpenseCategoryFields.ExternalId, ") = '").concat(expenseCategory_1.ExpenseCategoryValues.AFRMM.toUpperCase(), "'\n        WHERE\n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId, "\n    ");
        var expenses = new dao_1.QueryWrapper().runSuiteQL(sql);
        expenses.forEach(function (expense) {
            afrmmAmount = (0, roundingLib_1.sum)(afrmmAmount, Number(expense[transaction_1.TransactionLineStandardFields.NetAmount]));
        });
        return afrmmAmount;
    };
    exports.queryAfrmmExpenseAmount = queryAfrmmExpenseAmount;
    var assignNewNumberSubmitFields = function (fieldValue, transactionId, transactionType) {
        var recordWrapperObj = new dao_1.RecordWrapper(transactionType);
        recordWrapperObj.submitFields(transactionId, fieldValue);
    };
    exports.assignNewNumberSubmitFields = assignNewNumberSubmitFields;
    function queryTransactionEDocNumbersToVoid(options) {
        var numbersVoidedAndVoiding = tslib_1.__spreadArray(tslib_1.__spreadArray([], (0, numberVoidingRequestDAO_1.queryNumbersInProcessToVoid)(options), true), (0, numberVoidingProcessDAO_1.queryVoidedNumbers)(options), true);
        var allNumbers = queryTransactionsToVoid(options);
        var rejectedNumbers = (0, eDocumentNumberVoidingLib_1.filterRejectedTransactions)(allNumbers);
        var numbersGap = (0, eDocumentNumberVoidingLib_1.getEDocumentNumbersGap)(allNumbers);
        var eDocNumbersToVoid = removeDuplicateEDocumentNumbers((0, eDocumentNumberVoidingLib_1.removeVoidedAndVoidingNumbers)(tslib_1.__spreadArray(tslib_1.__spreadArray([], rejectedNumbers, true), numbersGap, true), numbersVoidedAndVoiding));
        return { total: eDocNumbersToVoid.length, numbers: (0, eDocumentNumberVoidingLib_1.sortEDocNumbers)(eDocNumbersToVoid) };
    }
    exports.queryTransactionEDocNumbersToVoid = queryTransactionEDocNumbersToVoid;
    function queryTransactionsToVoid(options) {
        var queryWrapper = new dao_1.QueryWrapper();
        var hasNext = true;
        var from = 0;
        var to = 5000;
        var pageSize = 5000;
        var numbers = [];
        // prettier-ignore
        var sql = "\n        WITH\n            transactions_to_void_result AS (\n                SELECT\n                    ROW_NUMBER() OVER(ORDER BY ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " ASC) rownumber,\n                    ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " AS transaction,\n                    ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CertifiedDocumentNumber, " AS number,\n                    ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusFields.ScriptId, " AS status\n                FROM\n                    ").concat(transaction_1.TransactionTable, " (NOLOCK)\n                    INNER JOIN ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, " (NOLOCK) ON ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentStatus, "\n                    INNER JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " AND \n                                                                   ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'T'                    \n                    INNER JOIN ").concat(eDocumentCategory_1.EDocumentCategoryTable, " (NOLOCK) ON ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentCategory, " AND \n                                                               UPPER(").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.ExternalId, ") = '").concat(eDocumentCategory_1.EDocumentCategoryExternalId.Goods.toUpperCase(), "'\n                    \n                WHERE\n                    ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CertifiedDocumentNumber, " IS NOT NULL\n                    AND UPPER(").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.RecordType, ") IN (\n                        '").concat(transaction_1.TransactionTypes.Invoice.toUpperCase(), "',\n                        '").concat(transaction_1.TransactionTypes.BrlGoodsReturn.toUpperCase(), "',\n                        '").concat(transaction_1.TransactionTypes.BrlImportBill.toUpperCase(), "',\n                        '").concat(transaction_1.TransactionTypes.BrlInboundDelivery.toUpperCase(), "',\n                        '").concat(transaction_1.TransactionTypes.BrlInboundDeliveryCredit.toUpperCase(), "',\n                        '").concat(transaction_1.TransactionTypes.BrlOutboundDelivery.toUpperCase(), "'\n                    )\n                    AND ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CertifiedDocumentSeries, " = '").concat(options.eDocumentSeries, "'\n                    AND ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.TransactionDate, " BETWEEN TO_DATE('").concat(options.dateRange.startDate, "', 'YYYY-MM-DD') AND TO_DATE('").concat(options.dateRange.endDate, "', 'YYYY-MM-DD')\n                    AND (").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.PostIncomingEDocument, " = 'F' OR ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.PostIncomingEDocument, " IS NULL)\n                    AND ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Subsidiary, " = ").concat(options.subsidiary, "\n            )\n\n            SELECT number, status, transaction FROM transactions_to_void_result WHERE rownumber > {from} and rownumber <= {to}\n    ");
        while (hasNext) {
            var currentSql = sql.replace("{from}", from.toString()).replace("{to}", to.toString());
            var queryResult = queryWrapper.runSuiteQL(currentSql);
            queryResult.forEach(function (result) {
                numbers.push({
                    eDocumentNumber: Number(result["number"]),
                    status: result["status"],
                    series: options.eDocumentSeries,
                    transaction: result["transaction"]
                });
            });
            from += pageSize;
            to += pageSize;
            hasNext = queryResult.length === pageSize;
        }
        return (0, eDocumentNumberVoidingLib_1.sortEDocNumbers)(numbers);
    }
    function queryTransactionVoided(transactionId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var isVoided = false;
        var sql = "\n        SELECT\n            ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Voided, "\n        FROM\n            ").concat(transaction_1.TransactionTable, " (NOLOCK)\n        WHERE \n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        if (queryResult.length > 0) {
            isVoided = queryResult[0][transaction_1.TransactionStandardFields.Voided] === "T";
        }
        return isVoided;
    }
    exports.queryTransactionVoided = queryTransactionVoided;
    function setEDocumentNumberEmpty(transactionId, transactionType) {
        var recordWrapperObj = new dao_1.RecordWrapper(transactionType);
        var fieldValue = [
            {
                id: transaction_1.TransactionFields.CertifiedDocumentNumber,
                value: ""
            }
        ];
        recordWrapperObj.submitFields(transactionId, fieldValue);
    }
    exports.setEDocumentNumberEmpty = setEDocumentNumberEmpty;
    var queryTransactionHasGnreTaxes = function (transactionId) {
        if (transactionId == null)
            return false;
        var sql = "\n        SELECT\n            ".concat(query.Type.SALES_TAX_ITEM, ".").concat(taxCode_1.TaxCodeRecordFields.Id, "\n        FROM \n            ").concat(transaction_1.TransactionTable, " (NOLOCK)\n        INNER JOIN\n            ").concat(transaction_1.TaxDetailsTable, " (NOLOCK) ON\n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.Transaction, "\n        INNER JOIN\n            ").concat(query.Type.SALES_TAX_ITEM, " (NOLOCK) ON\n            ").concat(transaction_1.TaxDetailsTable, ".").concat(transaction_1.TaxDetailsFields.TaxCode, " = ").concat(query.Type.SALES_TAX_ITEM, ".").concat(taxCode_1.TaxCodeRecordFields.Id, "\n        WHERE\n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId, " AND\n            (").concat(query.Type.SALES_TAX_ITEM, ".").concat(taxCode_1.TaxCodeRecordFields.Name, " IN ('").concat(sleAPILib_1.TAX_CODES.ICMS_ST_BR, "', '").concat(sleAPILib_1.TAX_CODES.ICMS_DIFAL_BR, "', '").concat(sleAPILib_1.TAX_CODES.FCP_ST_BR, "') OR \n            ").concat(query.Type.SALES_TAX_ITEM, ".").concat(taxCode_1.TaxCodeRecordFields.InternalName, " IN ('").concat(sleAPILib_1.TAX_CODES.ICMS_ST_BR, "', '").concat(sleAPILib_1.TAX_CODES.ICMS_DIFAL_BR, "', '").concat(sleAPILib_1.TAX_CODES.FCP_ST_BR, "'))\n    ");
        var gnreTaxes = new dao_1.QueryWrapper().runSuiteQL(sql);
        return gnreTaxes && gnreTaxes.length > 0;
    };
    exports.queryTransactionHasGnreTaxes = queryTransactionHasGnreTaxes;
    var queryTransactionRecordType = function (transactionId) {
        if (!transactionId)
            return null;
        var sql = "\n        SELECT\n            ".concat(transaction_1.TransactionFields.RecordType, "\n        FROM\n            ").concat(transaction_1.TransactionRecordType, "\n        WHERE \n            ").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId, "\n    ");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (result.length > 0) {
            return result[0][transaction_1.TransactionFields.RecordType];
        }
        return "";
    };
    exports.queryTransactionRecordType = queryTransactionRecordType;
    var searchTransactionAmountRemaining = function (transactionId) {
        if (!transactionId)
            return null;
        var installmentsSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var columns = [
            {
                name: "formulacurrencyamount",
                formula: "COALESCE({".concat(transaction_1.TransactionStandardFields.AmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.CreditAmount, "}, {").concat(transaction_1.TransactionStandardFields.Total, "})")
            }
        ];
        var filters = [
            search.createFilter({
                name: transaction_1.TransactionFields.InternalId,
                operator: search.Operator.ANYOF,
                values: [transactionId]
            }),
            search.createFilter({
                name: transaction_1.TransactionStandardFields.MainLine,
                operator: search.Operator.IS,
                values: true
            })
        ];
        var searchResult = installmentsSearch.runSearch(filters, columns);
        if (searchResult && searchResult.length > 0) {
            return Number(searchResult[0].getValue({ name: "formulacurrencyamount" }));
        }
        return 0;
    };
    exports.searchTransactionAmountRemaining = searchTransactionAmountRemaining;
    var removeDuplicateEDocumentNumbers = function (eDocNumbersList) {
        var eDocNumbersMap = {};
        var eDocNumbersIndex = [];
        eDocNumbersList.forEach(function (eDocNumberItem, indexItem) {
            if (eDocNumbersMap[eDocNumberItem.eDocumentNumber]) {
                eDocNumbersIndex.push(indexItem);
            }
            else {
                eDocNumbersMap[eDocNumberItem.eDocumentNumber] = true;
            }
        });
        eDocNumbersIndex.reverse();
        eDocNumbersIndex.forEach(function (index) { return eDocNumbersList.splice(index, 1); });
        return eDocNumbersList;
    };
    var applyVendorPrepaymentCustomFields = function (cnab240Fields) {
        var cnab240FieldsIdMapping = (0, customFieldEntity_1.getCustomFieldsIdMapping)(cnab240Fields);
        cnab240Fields.forEach(function (cnab240Field) {
            var fieldInternalId = cnab240FieldsIdMapping[cnab240Field];
            if (fieldInternalId) {
                var bodyCustomFieldWrapperObj = new dao_1.RecordWrapper(transaction_1.TransactionBodyCustomFieldRecordType);
                bodyCustomFieldWrapperObj.load(fieldInternalId, false);
                if (bodyCustomFieldWrapperObj.getRecordObj()) {
                    bodyCustomFieldWrapperObj.updateFields([
                        {
                            id: transaction_1.TransactionBodyCustomFieldFields.VendorPrepayment,
                            value: true
                        }
                    ]);
                    bodyCustomFieldWrapperObj.save();
                }
            }
        });
    };
    exports.applyVendorPrepaymentCustomFields = applyVendorPrepaymentCustomFields;
    var setCnabPaymentFields = function (recordId, cnabPaymentFields) {
        var recordType = (0, exports.queryTransactionRecordType)(recordId);
        var transactionWrapperObj = new dao_1.RecordWrapper(recordType);
        transactionWrapperObj.submitFields(recordId, cnabPaymentFields);
    };
    exports.setCnabPaymentFields = setCnabPaymentFields;
    var queryEntityIdByTransactionId = function (transactionId) {
        if (!transactionId)
            return null;
        var entityId = null;
        var sql = "\n        SELECT\n            ".concat(transaction_1.TransactionFields.Entity, "\n        FROM\n            ").concat(transaction_1.TransactionRecordType, " (NOLOCK)\n        WHERE \n            ").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId, "\n    ");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (result.length > 0) {
            entityId = result[0][transaction_1.TransactionFields.Entity];
        }
        return entityId;
    };
    exports.queryEntityIdByTransactionId = queryEntityIdByTransactionId;
    var queryTransactionWithAccessKey = function (transactionId, accessKey, ignoreOutboundDelivery, ignoreCancellation) {
        var _a;
        if (ignoreOutboundDelivery === void 0) { ignoreOutboundDelivery = false; }
        if (ignoreCancellation === void 0) { ignoreCancellation = false; }
        if (!accessKey)
            return null;
        var sqlQuery = "\n        SELECT\n            ".concat(transaction_1.TransactionFields.Id, "\n        FROM\n            ").concat(transaction_1.TransactionRecordType, " (NOLOCK) \n        WHERE\n            ").concat(transaction_1.TransactionFields.AccessKey, " = '").concat(accessKey, "'\n    ");
        if (transactionId) {
            sqlQuery += "\n            AND ".concat(transaction_1.TransactionFields.Id, " <> ").concat(transactionId, "\n        ");
        }
        if (ignoreOutboundDelivery) {
            sqlQuery += "\n            AND ".concat(transaction_1.TransactionFields.RecordType, " <> '").concat(outboundDelivery_1.OutboundDeliveryCustomTransactionType, "'\n        ");
        }
        if (ignoreCancellation) {
            sqlQuery += "\n            AND ".concat(transaction_1.TransactionFields.RecordType, " <> '").concat(cancellationJournal_1.CancellationJournalTransactionType, "'\n        ");
        }
        return (_a = new dao_1.QueryWrapper().runSuiteQL(sqlQuery)) === null || _a === void 0 ? void 0 : _a.length;
    };
    exports.queryTransactionWithAccessKey = queryTransactionWithAccessKey;
    var queryBillableByTransactionLine = function (transactionId) {
        if (!transactionId)
            return null;
        var sql = "\n        SELECT\n            ".concat(transaction_1.TransactionBillablesFields.UniqueKey, ",\n            ").concat(transaction_1.TransactionItemFields.CFOP, ",\n        FROM\n            ").concat(transaction_1.TransactionLineTable, "\n        WHERE \n            ").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transactionId, "\n    ");
        var queryResult = new dao_1.QueryWrapper().runSuiteQL(sql);
        var billableItemsCFOPByLine = {};
        queryResult.forEach(function (result) {
            if (result[transaction_1.TransactionBillablesFields.UniqueKey]) {
                billableItemsCFOPByLine[result[transaction_1.TransactionBillablesFields.UniqueKey]] = result[transaction_1.TransactionItemFields.CFOP];
            }
        });
        return billableItemsCFOPByLine;
    };
    exports.queryBillableByTransactionLine = queryBillableByTransactionLine;
    var queryAcccessKeyFromTransaction = function (transactionId) {
        if (!transactionId)
            return null;
        var accessKey = null;
        var sqlQuery = "\n        SELECT\n            ".concat(transaction_1.TransactionFields.AccessKey, "\n        FROM\n            ").concat(transaction_1.TransactionRecordType, " (NOLOCK) \n        WHERE\n            ").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId, "\n    ");
        var result = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        if (result.length > 0) {
            accessKey = result[0][transaction_1.TransactionFields.AccessKey];
        }
        return accessKey;
    };
    exports.queryAcccessKeyFromTransaction = queryAcccessKeyFromTransaction;
    var queryItemsQuantityFromVendorBillByVendorReturnAuth = function (vendorReturnAuthId) {
        if (!vendorReturnAuthId)
            return {};
        var sqlQuery = "\n        SELECT\n            ABS(".concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Quantity, ") as quantity,\n            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Item, ",\n        FROM\n            ").concat(transaction_1.TransactionRecordType, " (NOLOCK)\n        JOIN\n            ").concat(transaction_1.TransactionLineTable, " ON ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionItemFields.Transaction, " = ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Id, "\n        WHERE\n            ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Id, " = (\n                SELECT\n                    vendorretauthline.").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, "\n                FROM\n                    ").concat(transaction_1.TransactionRecordType, " (NOLOCK) AS vendorretaut\n                    JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) AS vendorretauthline ON vendorretauthline.").concat(transaction_1.TransactionItemFields.Transaction, " = vendorretaut.").concat(transaction_1.TransactionFields.Id, " AND \n                                                                                  vendorretauthline.").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'T'\n                WHERE\n                    vendorretaut.").concat(transaction_1.TransactionFields.Id, " = ").concat(vendorReturnAuthId, "\n                ) \n            AND ").concat(transaction_1.TransactionItemFields.ItemType, " NOT IN ('TaxItem', 'ShipItem')\n    ");
        var result = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        return result.reduce(function (previous, current) {
            var _a;
            return tslib_1.__assign(tslib_1.__assign({}, previous), (_a = {}, _a[current[transaction_1.TransactionItemFields.Item]] = current["quantity"], _a));
        }, {});
    };
    exports.queryItemsQuantityFromVendorBillByVendorReturnAuth = queryItemsQuantityFromVendorBillByVendorReturnAuth;
    var setCsrfIrrfPjWithheldAmount = function (transactionId, transactionType, withheldIrrfPJAmount, withheldCsrfAmount) {
        if (!transactionId || !transactionType) {
            return null;
        }
        var transactionWrapperObj = new dao_1.RecordWrapper(transactionType);
        transactionWrapperObj.submitFields(transactionId, [
            { id: transaction_1.TransactionFields.WithheldIrrfPjAmount, value: withheldIrrfPJAmount },
            { id: transaction_1.TransactionFields.WithheldCsrfAmount, value: withheldCsrfAmount }
        ]);
    };
    exports.setCsrfIrrfPjWithheldAmount = setCsrfIrrfPjWithheldAmount;
    function setTransactionInstallmentFields(transactionId, recordType, installmentFields) {
        var recordWrapper = new dao_1.RecordWrapper(recordType);
        recordWrapper.load(transactionId, false);
        recordWrapper.updateSublistFields(installmentFields, installment_1.InstallmentRecordType);
        recordWrapper.save();
    }
    exports.setTransactionInstallmentFields = setTransactionInstallmentFields;
    var searchTransactionPaymentData = function (transactionId, installmentNumber) {
        var transactionPaymentData = {
            cnabDeliveryFile: null,
            subsidiaryId: null,
            subsidiaryName: ""
        };
        if (!transactionId)
            return transactionPaymentData;
        var transactionSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var filters = [
            search.createFilter({
                name: transaction_1.TransactionFields.InternalId,
                operator: search.Operator.ANYOF,
                values: [transactionId]
            }),
            search.createFilter({
                name: transaction_1.TransactionStandardFields.MainLine,
                operator: search.Operator.IS,
                values: true
            })
        ];
        var columns = [
            { name: transaction_1.TransactionFields.Subsidiary },
            { name: subsidiary_1.SubsidiaryFields.NameNoHierarchy, join: subsidiary_1.SubsidiaryTable },
            {
                name: transaction_1.SearchInstallmentsFormulas.Installment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber, "}, ").concat(installment_1.DefaultInstallmentNumber, ")")
            },
            {
                name: transaction_1.SearchInstallmentsFormulas.DeliveryFile,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.CnabDeliveryFile, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.DeliveryFile, ".id})")
            }
        ];
        var searchResult = transactionSearch.runSearch(filters, columns);
        searchResult.forEach(function (result) {
            var transactionInstallmentNumber = Number(result.getValue(transaction_1.SearchInstallmentsFormulas.Installment));
            if (transactionInstallmentNumber == installmentNumber) {
                transactionPaymentData = {
                    subsidiaryId: Number(result.getValue(transaction_1.TransactionFields.Subsidiary)),
                    subsidiaryName: result.getValue({ name: subsidiary_1.SubsidiaryFields.NameNoHierarchy, join: subsidiary_1.SubsidiaryTable }),
                    cnabDeliveryFile: Number(result.getValue(transaction_1.SearchInstallmentsFormulas.DeliveryFile))
                };
            }
        });
        return transactionPaymentData;
    };
    exports.searchTransactionPaymentData = searchTransactionPaymentData;
    var queryTransactionAccountId = function (transactionId) {
        if (!transactionId)
            return null;
        var accountId = null;
        var sql = "\n        SELECT\n            ".concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.Account, "\n        FROM\n            ").concat(transaction_1.TransactionAccountingLineTable, "\n        JOIN ").concat(transaction_1.TransactionLineTable, " ON \n             ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.Transaction, " AND\n             ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'T'\n        WHERE\n            ").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.Transaction, " = ").concat(transactionId, " AND \n            ").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.TransactionLine, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.LineItem, "    \n    ");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (result && result.length > 0) {
            accountId = Number(result[0][transaction_1.TransactionAccountingLineFields.Account]);
        }
        return accountId;
    };
    exports.queryTransactionAccountId = queryTransactionAccountId;
    var queryTransactionTypeById = function (transactionId) {
        if (!transactionId)
            return null;
        var transactionType = null;
        var sql = "\n        SELECT\n            ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, "\n        FROM\n            ").concat(transaction_1.TransactionTable, " (NOLOCK)\n        WHERE\n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId, "\n    ");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (result && result.length > 0) {
            transactionType = result[0][transaction_1.TransactionStandardFields.RecordType];
        }
        return transactionType;
    };
    exports.queryTransactionTypeById = queryTransactionTypeById;
    var setVoidedTransactionEDocumentStatusFields = function (transactionId, transactionType, ecsReturnRecordUrl) {
        var recordWrapperObj = new dao_1.RecordWrapper(transactionType);
        recordWrapperObj.submitFields(transactionId, [
            {
                id: transaction_1.TransactionFields.EDocumentStatus,
                value: new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Voided)
            },
            { id: transaction_1.TransactionFields.EDocumentReturnMessage, value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_VOIDED_RETURN_MSG) },
            { id: transaction_1.TransactionFields.EDocumentCertificationReturnLink, value: ecsReturnRecordUrl }
        ]);
    };
    exports.setVoidedTransactionEDocumentStatusFields = setVoidedTransactionEDocumentStatusFields;
    function queryPaymentFileStatusByTransactionIdAndInstallment(transactionId, installment) {
        if (!transactionId || !installment)
            return null;
        var paymentFileStatus = null;
        var sql = "\n        SELECT\n            ".concat(paymentFileStatus_1.PaymentFileStatusList, ".").concat(paymentFileStatus_1.PaymentFileStatusFields.ScriptId, " AS paymentfilestatus\n        FROM\n            ").concat(transaction_1.TransactionRecordType, "\n            LEFT JOIN ").concat(installment_1.InvoiceInstallmentTable, " ON ").concat(installment_1.InvoiceInstallmentTable, ".").concat(installment_1.QueryInstallmentFields.Invoice, " = ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Id, " \n            JOIN ").concat(paymentFileStatus_1.PaymentFileStatusList, " ON ").concat(paymentFileStatus_1.PaymentFileStatusList, ".").concat(paymentFileStatus_1.PaymentFileStatusFields.Id, " = COALESCE(\n                ").concat(installment_1.InvoiceInstallmentTable, ".").concat(installment_1.InstallmentFields.PaymentFileStatus, ",\n                ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionCnabPaymentFields.PaymentFileStatus, "\n            )\n        WHERE \n            ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId, " AND\n            COALESCE(").concat(installment_1.InvoiceInstallmentTable, ".").concat(installment_1.QueryInstallmentFields.InstallmentNumber, ", ").concat(installment_1.DefaultInstallmentNumber, ") = ").concat(installment, "\n    ");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (result && result.length > 0) {
            paymentFileStatus = result[0]["paymentfilestatus"];
        }
        return paymentFileStatus;
    }
    exports.queryPaymentFileStatusByTransactionIdAndInstallment = queryPaymentFileStatusByTransactionIdAndInstallment;
    function queryTransactionsDataForBankingIntegration(transactionIds) {
        if (!transactionIds || transactionIds.length === 0)
            return [];
        var transactionsData = [];
        var sql = "\n        SELECT\n            ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, ",\n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CertifiedDocumentNumber, ",\n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.RecordType, ",\n            COALESCE(\n                ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FederalTaxRegistration, ", \n                ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.FederalTaxRegistration, ",\n                ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.FederalTaxRegistration, "\n            ) as entityfederaltaxregistration,\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration, ",\n            ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusFields.ScriptId, " AS status\n        FROM\n            ").concat(transaction_1.TransactionTable, " (NOLOCK)\n        LEFT JOIN ").concat(customer_1.CustomerTable, " ON\n            ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Entity, "\n        LEFT JOIN ").concat(vendor_1.VendorTable, " ON\n            ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Entity, "\n        LEFT JOIN ").concat(employee_1.EmployeeTable, " ON\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Entity, "\n        JOIN ").concat(transaction_1.TransactionLineTable, " ON\n            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " AND\n            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'T'\n        JOIN ").concat(subsidiary_1.SubsidiaryTable, " ON\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Subsidiary, "\n        LEFT JOIN ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, " (NOLOCK) ON\n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentStatus, " = ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(dao_2.CustomListFields.Id, "\n        WHERE\n            ").concat(buildTransactionIdInCommand(transactionIds), "\n    ");
        var results = new dao_1.QueryWrapper().runSuiteQLPaged(sql);
        results.forEach(function (result) {
            transactionsData.push({
                entityData: { federalTaxRegistration: (0, stringFormatterLib_1.removeFormatting)(result["entityfederaltaxregistration"]) },
                subsidiaryData: { federalTaxRegistration: (0, stringFormatterLib_1.removeFormatting)(result[subsidiary_1.SubsidiaryFields.FederalTaxRegistration]) },
                transactionData: {
                    transactionId: result[transaction_1.TransactionStandardFields.Id],
                    eDocumentNumber: result["status"] === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified || result[transaction_1.TransactionFields.RecordType] === transaction_1.TransactionTypes.VendorBill
                        ? result[transaction_1.TransactionFields.CertifiedDocumentNumber]
                        : null
                }
            });
        });
        return transactionsData;
    }
    exports.queryTransactionsDataForBankingIntegration = queryTransactionsDataForBankingIntegration;
    function buildTransactionIdInCommand(transactionIds) {
        var SQL_IN_MAX = 1000;
        var commandsBatch = [];
        while (transactionIds.length > 0) {
            commandsBatch.push(transactionIds.splice(0, SQL_IN_MAX));
        }
        var conditions = commandsBatch.map(function (command) { return "(".concat(command.join(", "), ")"); });
        var sqlIn = conditions.map(function (condition) { return "".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " IN ").concat(condition); }).join(" OR ");
        return sqlIn;
    }
});
