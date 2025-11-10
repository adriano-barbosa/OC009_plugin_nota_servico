/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript     
*/
 define(['N/log'], function(log) {
        function beforeLoad(context) {}
        
        function beforeSubmit(context) {
            try {
                const type = context.type;

                let newRecord = context.newRecord;

                if (type == 'create' || type == 'edit') {
                    let nameItem = newRecord.getValue({fieldId: "itemid"});
                    let verification = newRecord.getValue({fieldId: "custitem_nfs_item_emite_nfs"});
                    log.audit('beforeSubmit', {verification, nameItem});
    
                    if(!!verification) {
                        var strCheck = nameItem.indexOf("NF |");
                        if (strCheck == -1) newRecord.setValue({fieldId: "itemid", value: "NF | " + nameItem});
                    }
                }
            } catch (e) {
                log.error("beforeSubmit", e);
            }
        }

        function afterSubmit(context) {}
        

        return {
            beforeLoad: beforeLoad,
            beforeSubmit: beforeSubmit,
            afterSubmit: afterSubmit
        }
   }
)