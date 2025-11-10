/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../runtime/runtime", "../../lib/formUtilsLib", "../../translator/translator", "../../const/translationKeys", "../../entity/ownershipCustodyInventoryEntity", "../../types/location", "../../types/ownershipCustodyInventory"], function (require, exports, runtime_1, runtime_2, formUtilsLib_1, translator_1, translationKeys_1, ownershipCustodyInventoryEntity_1, location_1, ownershipCustodyInventory_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateInventoryOwnership = exports.beforeSubmit = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            var fieldIds = [location_1.LocationFields.InventoryOwnershipAndCustody, location_1.LocationFields.CustomerOrVendor, location_1.LocationFields.CustomerOrVendorFederalTaxRegistration];
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, location_1.LocationFields.Subsidiary, fieldIds, true);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            (0, exports.validateInventoryOwnership)(context.newRecord);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    var validateInventoryOwnership = function (record) {
        var inventoryOwnershipId = record.getValue({ fieldId: location_1.LocationFields.InventoryOwnershipAndCustody });
        if (inventoryOwnershipId) {
            var InventoryOwnershipAndCustodyScriptId = (0, ownershipCustodyInventoryEntity_1.getOwnershipCustodyInventoryScriptIdById)(inventoryOwnershipId);
            if (InventoryOwnershipAndCustodyScriptId === ownershipCustodyInventory_1.OwnershipCustodyInventoryValues.SubsidiaryInventory) {
                var entity = record.getValue({ fieldId: location_1.LocationFields.CustomerOrVendor });
                if (entity) {
                    throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_LOCATION_NOT_POSSIBLE_SELECT_ENTITY_ERROR_MSG);
                }
            }
        }
    };
    exports.validateInventoryOwnership = validateInventoryOwnership;
});
