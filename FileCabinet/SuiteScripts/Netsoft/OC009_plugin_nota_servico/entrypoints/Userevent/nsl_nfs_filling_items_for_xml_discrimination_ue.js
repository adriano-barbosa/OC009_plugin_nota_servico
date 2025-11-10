/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 * @author Matheus Barbosa      
*/
define(["N/record"],

    function (record) {

        function beforeLoad(context) { }

        function beforeSubmit(context) { }

        function afterSubmit(context) {
            try {
                const nr = context.newRecord;
                const type = context.type;

                if (type !== context.UserEventType.CREATE) return;
                let nfsData = [];
                const itemCount = nr.getLineCount({ sublistId: 'item' });
                for (let i = 0; i < itemCount; i++) {
                    const emiteNfs = nr.getSublistValue({ sublistId: 'item', fieldId: 'custcol_nts_emite_nfs', line: i });

                    if (!emiteNfs) continue;

                    nfsData.push(nr.getSublistText({ sublistId: 'item', fieldId: 'item', line: i }));
                }
                let nfsString = nfsData.join(' | ');
                log.audit("nfsString", nfsString);
                log.audit("nfsData", nfsData);
                if (nfsString) {
                    record.submitFields({
                        type: nr.type,
                        id: nr.id,
                        values: {
                            custbody_nsl_nfs_items_for_nfs: nfsString
                        },
                        options: {
                            enableSourcing: false,
                            ignoreMandatoryFields: true
                        }
                    });
                }

            } catch (e) {
                log.error("Erro in afterSubmit", e)
            }
        }

        return {
            beforeLoad: beforeLoad,
            beforeSubmit: beforeSubmit,
            afterSubmit: afterSubmit
        }
    }
)