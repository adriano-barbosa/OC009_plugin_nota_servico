/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "N/url", "../types/customer", "./dao", "../types/job", "../types/vendor", "../types/entity", "../types/employee"], function (require, exports, query, url, customer_1, dao_1, job_1, vendor_1, entity_1, employee_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryTableNameByEntityId = exports.queryActiveEntitiesBySubsidiaryIdAndName = exports.queryCheckTemplatesAndSendingMethodsFromEntity = void 0;
    var queryCheckTemplatesAndSendingMethodsFromEntity = function (entityId, templateId, sendingMethodId, isPurchase) {
        if (entityId == null)
            return null;
        if (templateId == null)
            return null;
        if (sendingMethodId == null)
            return null;
        var checkTemplatesAndSendingMethods = {
            sendingMethodId: null,
            templateId: null
        };
        var entityTable = isPurchase ? vendor_1.VendorTable : customer_1.CustomerTable;
        var entityFields = isPurchase ? vendor_1.VendorFields : customer_1.CustomerFields;
        var sql = "\n        SELECT TOP 1\n            ".concat(customer_1.EDocumentTemplateTable, ".").concat(customer_1.EDocumentTemplateFields.TemplateId, " as templateid,\n            ").concat(customer_1.EDocumentSendingMethodTable, ".").concat(customer_1.EDocumentSendingMethodFields.SendingMethodId, " as sendingmethodid\n        FROM\n            ").concat(entityTable, " (NOLOCK) \n        LEFT JOIN ").concat(customer_1.EDocumentSendingMethodTable, " (NOLOCK) ON (\n            ").concat(customer_1.EDocumentSendingMethodTable, ".").concat(customer_1.EDocumentSendingMethodFields.EDocumentPackageId, " = ").concat(entityTable, ".").concat(entityFields.EDocumentPackageId, " AND \n            ").concat(customer_1.EDocumentSendingMethodTable, ".").concat(customer_1.EDocumentSendingMethodFields.SendingMethodId, " = ").concat(sendingMethodId, "\n        )\n        LEFT JOIN ").concat(customer_1.EDocumentTemplateTable, " (NOLOCK) ON (\n            ").concat(customer_1.EDocumentTemplateTable, ".").concat(customer_1.EDocumentTemplateFields.EDocumentPackageId, " = ").concat(entityTable, ".").concat(entityFields.EDocumentPackageId, " AND \n            ").concat(customer_1.EDocumentTemplateTable, ".").concat(customer_1.EDocumentTemplateFields.TemplateId, " = ").concat(templateId, "\n        ) \n        WHERE  \n            ").concat(entityTable, ".").concat(entityFields.Id, " = ").concat(entityId, " \n    ");
        var searchRes = new dao_1.QueryWrapper().runSuiteQL(sql);
        searchRes.forEach(function (value) {
            checkTemplatesAndSendingMethods.sendingMethodId = value["sendingmethodid"] || null;
            checkTemplatesAndSendingMethods.templateId = value["templateid"] || null;
        });
        return checkTemplatesAndSendingMethods;
    };
    exports.queryCheckTemplatesAndSendingMethodsFromEntity = queryCheckTemplatesAndSendingMethodsFromEntity;
    var queryActiveEntitiesBySubsidiaryIdAndName = function (subsidiaries, name, entityTypes) {
        var _a;
        if (!subsidiaries || subsidiaries.length === 0 || !entityTypes || entityTypes.length === 0) {
            return null;
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var nameFieldExpression = "\n        COALESCE(\n            ".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.CompanyName, ", \n            ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FirstName, " || ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.MiddleName, " || ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.LastName, ",\n            ").concat(query.Type.ENTITY, ".").concat(entity_1.EntityFields.EntityId, "\n        )\n    ");
        // Gets top 100 plus 1 to check if there are more than 100 records
        // prettier-ignore
        var sql = "\n        SELECT\n            TOP 101 \n            ".concat(query.Type.ENTITY, ".").concat(entity_1.EntityFields.Id, " AS id,\n            ").concat(nameFieldExpression, " AS name,\n            ").concat(query.Type.ENTITY, ".").concat(entity_1.EntityFields.Type, " AS type\n        FROM\n            entity\n            LEFT JOIN ").concat(vendor_1.VendorSubsidiaryRelationshipTable, " ON ").concat(vendor_1.VendorSubsidiaryRelationshipTable, ".").concat(entity_1.VendorSubsidiaryRelationshipFields.Entity, " = ").concat(query.Type.ENTITY, ".").concat(entity_1.EntityFields.Id, "\n            LEFT JOIN ").concat(entity_1.EmployeeSubsidiaryRelationshipTable, " ON ").concat(entity_1.EmployeeSubsidiaryRelationshipTable, ".").concat(entity_1.EmployeeSubsidiaryRelationshipFields.Entity, " = ").concat(query.Type.ENTITY, ".").concat(entity_1.EntityFields.Id, "\n            LEFT JOIN ").concat(customer_1.CustomerSubsidiaryRelationshipTable, " ON ").concat(customer_1.CustomerSubsidiaryRelationshipTable, ".").concat(customer_1.CustomerSubsidiaryRelationshipFields.Entity, " = ").concat(query.Type.ENTITY, ".").concat(entity_1.EntityFields.Id, "\n            LEFT JOIN ").concat(customer_1.CustomerTable, " ON ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Id, " =  ").concat(query.Type.ENTITY, ".").concat(entity_1.EntityFields.Id, "\n        WHERE\n            ").concat(query.Type.ENTITY, ".").concat(entity_1.EntityFields.IsInactive, " = 'F'\n            AND UPPER(").concat(nameFieldExpression, ") LIKE '").concat(name.trim().toUpperCase(), "%'\n            AND BUILTIN.MNFILTER( ").concat(query.Type.ENTITY, ".type, 'MN_INCLUDE', '', 'TRUE', ").concat(entityTypes.map(function (e) { return "'".concat(e, "'"); }).toString(), ") = 'T'\n            AND COALESCE(\n                ").concat(vendor_1.VendorSubsidiaryRelationshipTable, ".").concat(entity_1.VendorSubsidiaryRelationshipFields.Subsidiary, ", \n                ").concat(entity_1.EmployeeSubsidiaryRelationshipTable, ".").concat(entity_1.EmployeeSubsidiaryRelationshipFields.Subsidiary, ", \n                ").concat(customer_1.CustomerSubsidiaryRelationshipTable, ".").concat(customer_1.CustomerSubsidiaryRelationshipFields.Subsidiary, "\n            ) IN (").concat(subsidiaries.toString(), ")\n        ORDER BY\n            name\n    ");
        var entities = queryWrapper.runSuiteQL(sql);
        var entityTypeMap = (_a = {},
            _a[entity_1.EntityTypesScriptId.Customer] = customer_1.CustomerTable,
            _a[entity_1.EntityTypesScriptId.Vendor] = vendor_1.VendorTable,
            _a[entity_1.EntityTypesScriptId.Employee] = employee_1.EmployeeTable,
            _a);
        return entities.map(function (entity) {
            return {
                id: entity.id,
                name: entity.name,
                url: url.resolveRecord({
                    recordType: entityTypeMap[entity.type],
                    recordId: entity.id
                })
            };
        });
    };
    exports.queryActiveEntitiesBySubsidiaryIdAndName = queryActiveEntitiesBySubsidiaryIdAndName;
    var queryTableNameByEntityId = function (entityId) {
        var _a;
        var _b;
        var entityTypeMap = (_a = {},
            _a[entity_1.EntityTypesScriptId.Customer] = customer_1.CustomerTable,
            _a[entity_1.EntityTypesScriptId.Vendor] = vendor_1.VendorTable,
            _a[entity_1.EntityTypesScriptId.Job] = job_1.JobTable,
            _a);
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(entity_1.EntityTable, ".").concat(entity_1.EntityFields.Type, "\n        FROM\n            ").concat(entity_1.EntityTable, "\n        WHERE\n            ").concat(entity_1.EntityTable, ".").concat(entity_1.EntityFields.Id, " = ").concat(entityId, "\n        ");
        var entityResult = queryWrapper.runSuiteQL(sql);
        if (entityResult && entityResult.length > 0) {
            return (_b = entityTypeMap[entityResult[0].type]) !== null && _b !== void 0 ? _b : null;
        }
        return null;
    };
    exports.queryTableNameByEntityId = queryTableNameByEntityId;
});
