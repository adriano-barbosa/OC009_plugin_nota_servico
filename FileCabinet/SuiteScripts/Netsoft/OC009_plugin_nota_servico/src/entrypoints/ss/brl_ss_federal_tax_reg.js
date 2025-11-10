/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "../../entity/customerEntity", "../../entity/subsidiaryEntity", "../../entity/vendorEntity", "../../types/entity"], function (require, exports, customerEntity_1, subsidiaryEntity_1, vendorEntity_1, entity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        var params = JSON.parse(context.request.body);
        switch (params.entityType) {
            case entity_1.EntityTypes.Subsidiary:
                context.response.write(JSON.stringify({
                    federalTaxRegistration: (0, subsidiaryEntity_1.getFederalTaxRegistrationBySubsidiaryId)(params.entityId)
                }));
                break;
            case entity_1.EntityTypes.Vendor:
                context.response.write(JSON.stringify({
                    federalTaxRegistration: (0, vendorEntity_1.getVendorFederalTaxRegistration)(params.entityId)
                }));
                break;
            case entity_1.EntityTypes.Customer:
                context.response.write(JSON.stringify({
                    federalTaxRegistration: (0, customerEntity_1.getFederalTaxRegistrationByCustomerId)(params.entityId)
                }));
                break;
            default:
                context.response.write(JSON.stringify({
                    federalTaxRegistration: ""
                }));
        }
    }
    exports.onRequest = onRequest;
});
