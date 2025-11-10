/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "../../entity/installmentEntity", "../../entity/customerEntity", "../../entity/subsidiaryEntity", "../../translator/translator", "../../entity/vendorEntity", "../spa/constants", "../../entity/entityEntity"], function (require, exports, installmentEntity_1, customerEntity_1, subsidiaryEntity_1, translator_1, vendorEntity_1, constants_1, entityEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        var body = JSON.parse(context.request.body);
        context.response.addHeader({
            name: "Content-Type",
            value: "application/json"
        });
        if (body.endpoint === constants_1.SPA_ENDPOINTS.SUBSIDIARIES) {
            var subsidiaries = (0, subsidiaryEntity_1.getActiveSubsidiaries)();
            context.response.write(JSON.stringify(subsidiaries));
        }
        if (body.endpoint === constants_1.SPA_ENDPOINTS.VENDORS) {
            var _a = body.params, subsidiary = _a.subsidiary, name_1 = _a.name;
            var vendors = (0, vendorEntity_1.getActiveVendorsBySubsidiaryIdAndName)(subsidiary, name_1);
            context.response.write(JSON.stringify(vendors));
        }
        if (body.endpoint === constants_1.SPA_ENDPOINTS.CUSTOMERS) {
            var _b = body.params, subsidiary = _b.subsidiary, name_2 = _b.name;
            var customers = (0, customerEntity_1.getActiveCustomersBySubsidiaryIdAndName)(subsidiary, name_2);
            context.response.write(JSON.stringify(customers));
        }
        if (body.endpoint === constants_1.SPA_ENDPOINTS.INSTALLMENTS) {
            var params = body.params;
            var installments = (0, installmentEntity_1.getSpaInstallments)(params);
            context.response.write(JSON.stringify(installments));
        }
        if (body.endpoint === constants_1.SPA_ENDPOINTS.TRANSLATIONS) {
            var keys = body.params;
            var translationsMap_1 = {};
            keys.forEach(function (key) {
                translationsMap_1[key] = (0, translator_1.translate)(key);
            });
            context.response.write(JSON.stringify(translationsMap_1));
        }
        if (body.endpoint === constants_1.SPA_ENDPOINTS.ENTITIES) {
            var _c = body.params, subsidiaries = _c.subsidiaries, name_3 = _c.name, entityTypes = _c.entityTypes;
            var entities = (0, entityEntity_1.getActiveEntitiesBySubsidiaryIdAndName)(subsidiaries, name_3, entityTypes);
            context.response.write(JSON.stringify(entities));
        }
        return null;
    }
    exports.onRequest = onRequest;
});
