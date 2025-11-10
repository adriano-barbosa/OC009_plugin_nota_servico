/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../enum/certifiedEDocumentStatusEnum", "./dao", "../types/numberVoidingRequest", "../types/transaction", "../types/city", "../types/address", "../types/numberVoidingProcess", "../types/subsidiary", "../types/voidingRequestStatus", "./transactionDAO"], function (require, exports, certifiedEDocumentStatusEnum_1, dao_1, numberVoidingRequest_1, transaction_1, city_1, address_1, numberVoidingProcess_1, subsidiary_1, voidingRequestStatus_1, transactionDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setTransactionEDocumentStatusToVoided = exports.queryNumberVoidingProcessCustomDataSourceFields = exports.setDefaultNumberVoidingProcessFields = exports.setVoidedNumberVoidingProcessStatusFields = exports.queryVoidedNumbers = exports.queryHasNumberVoidingProcessByRequestId = void 0;
    function queryHasNumberVoidingProcessByRequestId(requestId) {
        if (!requestId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT\n\t\t\t".concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.Id, "\n        FROM\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, " (NOLOCK)\n        WHERE\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.NumberVoidingRequest, " = ").concat(requestId, "\n    ");
        return queryWrapper.runSuiteQL(suiteQlQuery).length > 0;
    }
    exports.queryHasNumberVoidingProcessByRequestId = queryHasNumberVoidingProcessByRequestId;
    function queryVoidedNumbers(options) {
        var queryWrapper = new dao_1.QueryWrapper();
        var hasNext = true;
        var from = 0;
        var to = 5000;
        var pageSize = 5000;
        var numbers = [];
        // prettier-ignore
        var sql = "\n        WITH\n            voided_transactions AS (\n                SELECT\n                    ROW_NUMBER() OVER(ORDER BY ".concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.Id, " ASC) rownumber,\n                    ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.EDocumentNumber, " AS number\n                FROM \n                    ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, " (NOLOCK)\n                INNER JOIN\n                    ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, " (NOLOCK) ON \n                    ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.Id, " = ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.NumberVoidingRequest, "\n                INNER JOIN\n                    ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, " (NOLOCK) ON \n                    ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusFields.Id, " = ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.Status, "\n                INNER JOIN \n                    ").concat(voidingRequestStatus_1.VoidingRequestStatusList, " (NOLOCK) ON \n                    ").concat(voidingRequestStatus_1.VoidingRequestStatusList, ".").concat(voidingRequestStatus_1.VoidingRequestStatusFields.Id, " = ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.Status, "\n                WHERE\n                    ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.Subsidiary, " = ").concat(options.subsidiary, " AND\n                    ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.EDocumentSeries, " = ").concat(options.eDocumentSeries, " AND\n                    ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.VoidingDate, " >= TO_TIMESTAMP('").concat(options.dateRange.startDate, " 00:00:00', 'YYYY-MM-DD HH24:MI:SS') AND\n                    ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusFields.ScriptId, " IN ('").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Voided, "') AND\n                    ").concat(voidingRequestStatus_1.VoidingRequestStatusList, ".").concat(voidingRequestStatus_1.VoidingRequestStatusFields.ScriptId, " IN ('").concat(voidingRequestStatus_1.VoidingRequestStatusValues.Completed, "', '").concat(voidingRequestStatus_1.VoidingRequestStatusValues.Failed, "')\n            )\n\n            SELECT number FROM voided_transactions WHERE rownumber > {from} and rownumber <= {to}\n    ");
        while (hasNext) {
            var currentSql = sql.replace("{from}", from.toString()).replace("{to}", to.toString());
            var queryResult = queryWrapper.runSuiteQL(currentSql);
            queryResult.forEach(function (result) {
                numbers.push(Number(result["number"]));
            });
            from += pageSize;
            to += pageSize;
            hasNext = queryResult.length === pageSize;
        }
        return numbers;
    }
    exports.queryVoidedNumbers = queryVoidedNumbers;
    function setVoidedNumberVoidingProcessStatusFields(context) {
        var recordWrapperObj = new dao_1.RecordWrapper(numberVoidingProcess_1.NumberVoidingProcessRecordType);
        var fieldValues = [
            {
                id: numberVoidingProcess_1.NumberVoidingProcessFields.Status,
                value: new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(context.status)
            },
            {
                id: numberVoidingProcess_1.NumberVoidingProcessFields.ReturnMessage,
                value: context.returnedInfo.message
            },
            {
                id: numberVoidingProcess_1.NumberVoidingProcessFields.VoidingDate,
                value: context.returnedInfo.certificationDate
            },
            {
                id: numberVoidingProcess_1.NumberVoidingProcessFields.EDocumentCertificationReturn,
                value: context.returnedInfo.ecsReturnRecordUrl
            }
        ];
        recordWrapperObj.submitFields(context.recordId, fieldValues);
    }
    exports.setVoidedNumberVoidingProcessStatusFields = setVoidedNumberVoidingProcessStatusFields;
    function setDefaultNumberVoidingProcessFields(context) {
        var recordWrapperObj = new dao_1.RecordWrapper(numberVoidingProcess_1.NumberVoidingProcessRecordType);
        var fieldValues = [
            {
                id: numberVoidingProcess_1.NumberVoidingProcessFields.Status,
                value: new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(context.status)
            },
            {
                id: numberVoidingProcess_1.NumberVoidingProcessFields.ReturnMessage,
                value: context.returnedInfo.message
            }
        ];
        recordWrapperObj.submitFields(context.recordId, fieldValues);
    }
    exports.setDefaultNumberVoidingProcessFields = setDefaultNumberVoidingProcessFields;
    function queryNumberVoidingProcessCustomDataSourceFields(numberVoidingProcessId) {
        var fields = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT\n            ".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration, " AS federaltaxregistration,\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.EDocumentSeries, " AS series,\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.EDocumentNumber, " AS number,\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.Justification, " AS justification,\n            ").concat(city_1.CityTable, ".").concat(city_1.CityFields.IbgeCode, " AS citycode,\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " AS subsidiaryid,\n            TO_CHAR(").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".CREATED, 'YYYY-MM-DD\"T\"HH24:MI:SS') AS createddate            \n        FROM\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, " (NOLOCK)\n            JOIN ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, " (NOLOCK) ON ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.Id, " = ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.NumberVoidingRequest, "\n            JOIN ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK) ON ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.Subsidiary, "\n            JOIN ").concat(address_1.SubsidiaryMainAddressTable, " (NOLOCK) ON ").concat(address_1.SubsidiaryMainAddressTable, ".").concat(address_1.AddressFields.Id, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.MainAddress, "\n            JOIN ").concat(city_1.CityTable, " (NOLOCK) on ").concat(city_1.CityTable, ".").concat(city_1.CityFields.Id, " = ").concat(address_1.SubsidiaryMainAddressTable, ".").concat(address_1.AddressFields.CityBRL, "\n        WHERE\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.Id, " = ").concat(numberVoidingProcessId, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        if (queryResult.length > 0) {
            fields = {
                federalTaxRegistration: queryResult[0]["federaltaxregistration"],
                series: queryResult[0]["series"],
                number: queryResult[0]["number"],
                justification: queryResult[0]["justification"],
                cityCode: queryResult[0]["citycode"],
                subsidiaryId: queryResult[0]["subsidiaryid"],
                createdDate: queryResult[0]["createddate"]
            };
        }
        return fields;
    }
    exports.queryNumberVoidingProcessCustomDataSourceFields = queryNumberVoidingProcessCustomDataSourceFields;
    function getTransactionDataByNumberVoidingProcessId(numberVoidingProcessId) {
        if (!numberVoidingProcessId) {
            return null;
        }
        var transactionData = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var sqlQuery = "\n        SELECT\n            ".concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.Transaction, ",\n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, "\n        FROM\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, "\n        JOIN \n            ").concat(transaction_1.TransactionTable, " ON ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.Transaction, "\n        WHERE\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.Id, " = ").concat(numberVoidingProcessId, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        if (queryResult && queryResult.length > 0) {
            transactionData = {
                id: queryResult[0][numberVoidingProcess_1.NumberVoidingProcessFields.Transaction],
                recordType: queryResult[0][transaction_1.TransactionStandardFields.RecordType]
            };
        }
        return transactionData;
    }
    function setTransactionEDocumentStatusToVoided(numberVoidingProcessId, ecsReturnRecordUrl) {
        var transactionData = getTransactionDataByNumberVoidingProcessId(numberVoidingProcessId);
        if (transactionData === null || transactionData === void 0 ? void 0 : transactionData.id) {
            (0, transactionDAO_1.setVoidedTransactionEDocumentStatusFields)(transactionData.id, transactionData.recordType, ecsReturnRecordUrl);
        }
    }
    exports.setTransactionEDocumentStatusToVoided = setTransactionEDocumentStatusToVoided;
});
