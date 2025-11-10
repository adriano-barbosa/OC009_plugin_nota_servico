/**
 * @NApiVersion 2.x
 * @NScriptType plugintypeimpl
 * @NModuleScope Public
 */

define(["N/render", "N/query"], function (nsrender, query) {
    /**
     * inject - This function will provide the custom data source during the generation process
     * @param {Object} params
     * @param {String} params.transactionId
     * @param {Object} params.transactionRecord
     * @param {Number} params.userId
     *
     * @returns {Object} result
     * @returns {‌render.DataSource} result.alias
     * @returns {string} result.format
     * @returns {Object | Document | string} result.data
     * @returns {Object} result
     * @returns {Boolean} result.success
     * @returns {string} result.eiAuditTrailMsg
     */

    function inject(params) {
        var values = runQuery(params.transactionId)
        var customObj = createObj(values)

        log.debug("Custom Object", customObj);
        return {
            customDataSources: [
                {
                    format: nsrender.DataSource.OBJECT,
                    alias: "eDocCDS",
                    data: customObj
                }
            ],
            result: { //Optional
                success: true, // Mandatory. Datatype: Boolean (true/false)
                eiAuditTrailMsg: "Custom Data Source executed successfully." //Optional. Datatype: String
            }
        };
    }

    function runQuery(transactionId) {

        var queryStr = 'SELECT \n' +
            '  transaction.id, \n' +
            '  NVL(\n' +
            '    transaction.transactionnumber, transaction.number\n' +
            '  ) AS transactionnumber, \n' +
            '  transaction.recordtype, \n' +
            '  transaction.custbody_brl_tran_t_subsd_fed_tx_reg, \n' +
            '  transaction.custbody_brl_tran_t_cust_fed_tx_reg, \n' +
            '  transaction.custbody_brl_tran_i_edoc_bulk_number, \n' +
            '  transaction.custbody_brl_tran_t_rps_num, \n' +
            '  transaction.custbody_brl_tran_t_rps_series, \n' +
            '  transaction.custbody_brl_tran_t_edoc_number, \n' +
            '  transaction.custbody_brl_tran_t_edoc_series, \n' +
            '  transaction.custbody_brl_tran_lt_additional_info, \n' +
            '  customlist_brl_tran_edoc_status.scriptid as edocstatusscriptid, \n' +
            '  transaction.custbody_brl_tran_l_def_edoc_category, \n' +
            '  transaction.custbody_brl_tran_t_access_key, \n' +
            '  transaction.custbody_brl_tran_t_cert_proto, \n' +
            '  transaction.custbody_brl_tran_t_ref_einvoice, \n' +
            '  TO_CHAR(\n' +
            '    transaction.custbody_brl_tran_dt_cert_date, \n' +
            '    \'YYYY-MM-DD"T"HH24:MI:SS\'\n' +
            '  ) as custbody_brl_tran_dt_cert_date, \n' +
            '  TO_CHAR(\n' +
            '    transaction.createddate, \'YYYY-MM-DD"T"HH24:MI:SS\'\n' +
            '  ) as createddate, \n' +
            '  transaction.custbody_brl_tran_t_carr_info_name, \n' +
            '  customlist_brl_shipping_service_type.name AS shippingservicetype, \n' +
            '  transaction.custbody_brl_tran_t_antt_code, \n' +
            '  transaction.custbody_brl_tran_t_license_plate, \n' +
            '  transaction.custbody_brl_tran_t_state_lic_plate, \n' +
            '  transaction.custbody_brl_tran_t_carr_fed_tax_reg, \n' +
            '  transaction.custbody_brl_tran_t_carr_info_address, \n' +
            '  carrierAddressCity.name AS carriercityname, \n' +
            '  carrierAddressCity.custrecord_ftebr_city_i_siafi_code AS carrierSiafiCityCode, \n' +
            '  transaction.custbody_brl_tran_t_carr_info_state, \n' +
            '  transaction.custbody_brl_tran_t_carr_state_tax_reg, \n' +
            '  transaction.custbody_brl_tran_n_ship_info_qty, \n' +
            '  transaction.custbody_brl_tran_t_ship_info_species, \n' +
            '  transaction.custbody_brl_tran_t_ship_info_brand, \n' +
            '  transaction.custbody_brl_tran_t_ship_info_number, \n' +
            '  transaction.custbody_brl_tran_n_ship_info_gross_wt, \n' +
            '  transaction.custbody_brl_tran_n_ship_info_net_wt, \n' +
            '  TO_CHAR(\n' +
            '    transaction.custbody_brl_tran_dt_rps_date, \n' +
            '    \'YYYY-MM-DD"T"HH24:MI:SS\'\n' +
            '  ) as custbody_brl_tran_dt_rps_date, \n' +
            '  transaction.custbody_brl_tran_l_transaction_nature, \n' +
            '  transaction.custbody_brl_tran_l_mktplc_plform_int, \n' +
            '  marketpacePlatformIntermediary.custentity_brl_entity_t_fed_tax_reg AS intermediaryfederaltaxregistration, \n' +
            '  marketpacePlatformIntermediary.custentity_brl_vendor_t_sub_id_mktplc, \n' +
            '  customrecord_brl_tran_nature.name, \n' +
            '  customrecord_brl_tran_nature.externalid, \n' +
            '  transactionline.linesequencenumber, \n' +
            '  unitstypeuom.abbreviation AS units, \n' +
            '  customrecord_ftebr_cfop.name AS cfop, \n' +
            '  transactionline.subsidiary, \n' +
            '  transactionline.itemtype, \n' +
            '  transactionline.custcol_brl_t_billable_unique_key, \n' +
            '  transactionline.rate, \n' +
            '  transactionline.rateamount, \n' +
            '  (transactionline.quantity * -1) AS quantity, \n' +
            '  COALESCE(\n' +
            '    transactionline.memo, item.description, \n' +
            '    item.itemid\n' +
            '  ) as itemdescription, \n' +
            '  transactionline.transactiondiscount, \n' +
            '  transactionline.ratepercent, \n' +
            '  transactionline.custcol_nts_emite_nfs, \n' +
            '  item.itemid, \n' +
            '  item.custitem_fte_item_l_itemcode, \n' +
            '  item.displayname, \n' +
            '  item.id as iteminternalid, \n' +
            '  customrecord_fte_itemcode.custrecord_fte_itemcode_t_code, \n' +
            '  customrecord_fte_itemcode.name as itemcodedescription, \n' +
            '  customlist_brl_item_origin.name as itemorigin, \n' +
            '  customrecord_brl_ipi_legal_framing_code.custrecord_brl_ipilgfrmcd_t_code as ipilegalframingcode, \n' +
            '  (transactionline.netamount * -1) AS netamount, \n' +
            '  (transactionline.grossamt * -1) AS grossamt, \n' +
            '  transactionline.createdfrom, \n' +
            '  subsidiary.custrecord_brl_subsd_t_fed_tx_reg, \n' +
            '  subsidiary.custrecord_brl_subsd_t_state_tx_reg, \n' +
            '  subsidiary.custrecord_brl_subsd_t_municip_tx_reg, \n' +
            '  subsidiary.custrecord_ftebr_subsidiary_f_cultspons, \n' +
            '  subsidiary.custrecord_fte_subsidiary_l_taxregime, \n' +
            '  subsidiary.fax, \n' +
            '  customrecord_ftebr_crt.custrecord_ftebr_crt_t_code, \n' +
            '  NVL(\n' +
            '    subsidiary.legalname, subsidiary.name\n' +
            '  ) AS subsidiaryname, \n' +
            '  transactionTaxDetail.taxrate, \n' +
            '  transactionTaxDetail.taxtype, \n' +
            '  (\n' +
            '    transactionTaxDetail.taxamount * -1\n' +
            '  ) AS taxamount, \n' +
            '  transactionTaxDetail.taxcode, \n' +
            '  transactionTaxDetail.taxbasis, \n' +
            '  taxtype.doesnotaddtototal, \n' +
            '  taxtype.taxinnetamount, \n' +
            '  customrecord_brl_tax_alias_map.custrecord_brl_t_tax_alias, \n' +
            '  customer.companyname, \n' +
            '  customer.firstname, \n' +
            '  customer.lastname, \n' +
            '  customer.custentity_brl_entity_t_fed_tax_reg, \n' +
            '  customer.custentity_brl_entity_t_state_tx_reg, \n' +
            '  customer.custentity_brl_entity_t_municip_tx_reg, \n' +
            '  customer.isperson, \n' +
            '  customer.email, \n' +
            '  customer.phone, \n' +
            '  customer.custentity_brl_entity_t_suframa_reg, \n' +
            '  customrecord_brl_cest.custrecord_brl_cest_t_code, \n' +
            '  shippingAddress.zip AS shippingzip, \n' +
            '  shippingAddress.addr1 AS shippingstreet, \n' +
            '  shippingAddress.addr2 AS shippingdistrict, \n' +
            '  shippingAddress.dropdownstate AS shippingstate, \n' +
            '  shippingAddress.addr3 AS shippingnumber, \n' +
            '  shippingAddress.country AS shippingcountry, \n' +
            '  shippingAddressCountryCode.custrecord_brl_ccm_t_code AS shippingcountrycode, \n' +
            '  shippingAddressCity.custrecord_ftebr_city_i_ibge_code AS shippingcitycode, \n' +
            '  shippingAddressCity.name AS shippingcityname, \n' +
            '  shippingAddressCity.custrecord_ftebr_city_i_siafi_code AS shippingSiafiCityCode, \n' +
            '  billingAddress.zip AS billingzip, \n' +
            '  billingAddress.addr1 AS billingstreet, \n' +
            '  billingAddress.addr2 AS billingdistrict, \n' +
            '  billingAddress.dropdownstate AS billingstate, \n' +
            '  billingAddress.addr3 AS billingnumber, \n' +
            '  billingAddress.country AS billingcountry, \n' +
            '  billingAddressCountryCode.custrecord_brl_ccm_t_code AS billingcountrycode, \n' +
            '  billingAddressCity.custrecord_ftebr_city_i_ibge_code AS billingcitycode, \n' +
            '  NVL(\n' +
            '    billingAddressCity.name, billingAddress.city\n' +
            '  ) AS billingcityname, \n' +
            '  billingAddressCity.custrecord_ftebr_city_i_siafi_code AS billingSiafiCityCode, \n' +
            '  subsidiaryAddressTable.zip AS subsidiaryzip, \n' +
            '  subsidiaryAddressTable.addr1 AS subsidiarystreet, \n' +
            '  subsidiaryAddressTable.addr2 AS subsidiarydistrict, \n' +
            '  subsidiaryAddressTable.dropdownstate AS subsidiarystate, \n' +
            '  subsidiaryAddressTable.addr3 AS subsidiarynumber, \n' +
            '  subsidiaryAddressTable.country AS subsidiarycountry, \n' +
            '  subsidiaryAddressCountryCode.custrecord_brl_ccm_t_code AS subsidiarycountrycode, \n' +
            '  subsidiaryAddressTable.addrphone AS subsidiaryphone, \n' +
            '  subsidiaryAddressCity.custrecord_ftebr_city_i_ibge_code AS subsidiarycitycode, \n' +
            '  subsidiaryAddressCity.name AS subsidiarycityname, \n' +
            '  subsidiaryAddressCity.custrecord_ftebr_city_i_siafi_code AS subsidiarySiafiCityCode, \n' +
            '  subsidiaryShippingAddress.zip AS subsidiaryshippingzip, \n' +
            '  subsidiaryShippingAddress.addr1 AS subsidiaryshippingstreet, \n' +
            '  subsidiaryShippingAddress.addr2 AS subsidiaryshippingdistrict, \n' +
            '  subsidiaryShippingAddress.dropdownstate AS subsidiaryshippingstate, \n' +
            '  subsidiaryShippingAddress.addr3 AS subsidiaryshippingnumber, \n' +
            '  subsidiaryShippingAddress.country AS subsidiaryshippingcountry, \n' +
            '  subsidiaryShippingAddressCountryCode.custrecord_brl_ccm_t_code AS subsidiaryshippingcountrycode, \n' +
            '  subsidiaryShippingAddress.addrphone AS subsidiaryshippingphone, \n' +
            '  subsidiaryShippingAddressCity.custrecord_ftebr_city_i_ibge_code AS subsidiaryshippingcitycode, \n' +
            '  subsidiaryShippingAddressCity.name AS subsidiaryshippingcityname, \n' +
            '  subsidiaryShippingAddressCity.custrecord_ftebr_city_i_siafi_code AS subsidiaryshippingSiafiCityCode, \n' +
            '  transactionshipment.shippingrate, \n' +
            '  transactionshipment.handlingrate, \n' +
            '  customrecord_ecs_edoc_category.externalid AS categoryexternalid, \n' +
            '  -- Prioritizes the specific item rule over the general item code rule \n' +
            '  NVL(estimatedtaxes_item.custrecord_brl_esttx_p_fed_txrt_dom_it, estimatedtaxes_itemcode.custrecord_brl_esttx_p_fed_txrt_dom_it) as custrecord_brl_esttx_p_fed_txrt_dom_it, NVL(estimatedtaxes_item.custrecord_brl_esttx_p_fed_txrt_imp_it, estimatedtaxes_itemcode.custrecord_brl_esttx_p_fed_txrt_imp_it) as custrecord_brl_esttx_p_fed_txrt_imp_it, NVL(estimatedtaxes_item.custrecord_brl_esttx_p_state_txrt, estimatedtaxes_itemcode.custrecord_brl_esttx_p_state_txrt) as custrecord_brl_esttx_p_state_txrt, NVL(estimatedtaxes_item.custrecord_brl_esttx_p_munc_txrt, estimatedtaxes_itemcode.custrecord_brl_esttx_p_munc_txrt) as custrecord_brl_esttx_p_munc_txrt, \n' +
            '  -- Import of Bill fields \n' +
            '  transaction.custbody_brl_tran_t_import_decl_num, TO_CHAR(transaction.custbody_brl_tran_d_import_reg_date, \'YYYY-MM-DD"T"HH24:MI:SS\') AS custbody_brl_tran_d_import_reg_date, transaction.custbody_brl_tran_l_place_clearance, TO_CHAR(transaction.custbody_brl_tran_d_clearance_date, \'YYYY-MM-DD"T"HH24:MI:SS\') AS custbody_brl_tran_d_clearance_date, transaction.custbody_brl_tran_l_int_tran_method, customlist_brl_transp_method.scriptid AS internationaltransportationmethodexternalid, transaction.custbody_brl_tran_l_mode_import, customlist_brl_mode_import.scriptid AS modeimportexternalid, transaction.custbody_brl_tran_t_exporter_code, transaction.custbody_brl_tran_t_addition_num, transaction.custbody_brl_tran_t_add_seq_num, transaction.custbody_brl_tran_t_foreign_man_cd, transaction.custbody_brl_tran_t_num_draw_conact, transaction.custbody_brl_tran_t_fci_control_num, placeClearance.name AS placeclearance, subsidiarylob.externalid AS subsidiarylob FROM transaction (NOLOCK) INNER JOIN customrecord_brl_tran_nature (NOLOCK) ON ( transaction.custbody_brl_tran_l_transaction_nature = customrecord_brl_tran_nature.id ) INNER JOIN transactionline (NOLOCK) ON ( transactionline.transaction = transaction.id AND transactionline.mainline = \'F\' AND transactionline.iscogs = \'F\' AND transactionline.donotdisplayline = \'F\' AND transactionline.iscustomglline = \'F\' AND ( transactionline.itemtype NOT IN (\'TaxItem\', \'ShipItem\') OR \n' +
            '  -- Filter to include billable expenses on query result (only billable expenses have unique key value) \n' +
            '  (transactionline.itemtype IS NULL AND transactionline.custcol_brl_t_billable_unique_key IS NOT NULL) )) INNER JOIN subsidiary (NOLOCK) ON ( transactionline.subsidiary = subsidiary.id ) INNER JOIN subsidiaryMainAddress as subsidiaryAddressTable (NOLOCK) ON ( subsidiary.mainaddress = subsidiaryAddressTable.nkey ) LEFT JOIN country AS subsidiaryMainAddressCountry (NOLOCK) ON ( subsidiaryMainAddressCountry.id = subsidiaryAddressTable.country ) LEFT JOIN customrecord_brl_country_code_mapping AS subsidiaryAddressCountryCode (NOLOCK) ON ( subsidiaryAddressCountryCode.custrecord_brl_ccm_l_country = subsidiaryMainAddressCountry.uniquekey ) LEFT JOIN subsidiaryShippingAddress (NOLOCK) subsidiaryShippingAddress ON ( subsidiary.shippingaddress = subsidiaryShippingAddress.nkey ) LEFT JOIN country AS subsidiaryShippingCountry (NOLOCK) ON ( subsidiaryShippingCountry.id = subsidiaryShippingAddress.country ) LEFT JOIN customrecord_brl_country_code_mapping AS subsidiaryShippingAddressCountryCode (NOLOCK) ON ( subsidiaryShippingAddressCountryCode.custrecord_brl_ccm_l_country = subsidiaryShippingCountry.uniquekey ) INNER JOIN customer (NOLOCK) ON ( transaction.entity = customer.id ) INNER JOIN entityAddress AS billingAddress (NOLOCK) ON ( transaction.billingaddress = billingAddress.nkey ) LEFT JOIN country AS billingAddressCountry (NOLOCK) ON ( billingAddressCountry.id = billingAddress.country ) LEFT JOIN customrecord_brl_country_code_mapping AS billingAddressCountryCode (NOLOCK) ON ( billingAddressCountryCode.custrecord_brl_ccm_l_country = billingAddressCountry.uniquekey ) LEFT JOIN item (NOLOCK) ON ( transactionline.item = item.id ) LEFT JOIN entityAddress AS shippingAddress (NOLOCK) ON ( transaction.shippingaddress = shippingAddress.nkey ) LEFT JOIN country AS shippingAddressCountry (NOLOCK) ON ( shippingAddressCountry.id = shippingAddress.country ) LEFT JOIN customrecord_brl_country_code_mapping AS shippingAddressCountryCode (NOLOCK) ON ( shippingAddressCountryCode.custrecord_brl_ccm_l_country = shippingAddressCountry.uniquekey ) LEFT JOIN customrecord_ftebr_city AS subsidiaryAddressCity (NOLOCK) ON ( subsidiaryAddressCity.id = subsidiaryAddressTable.custrecord_brl_addr_form_city ) LEFT JOIN customrecord_ftebr_city AS subsidiaryShippingAddressCity (NOLOCK) ON ( subsidiaryShippingAddressCity.id = subsidiaryShippingAddress.custrecord_brl_addr_form_city ) LEFT JOIN customrecord_ftebr_city AS billingAddressCity (NOLOCK) ON ( billingAddressCity.id = billingAddress.custrecord_brl_addr_form_city ) LEFT JOIN customrecord_ftebr_city AS shippingAddressCity (NOLOCK) ON ( shippingAddressCity.id = shippingAddress.custrecord_brl_addr_form_city ) LEFT JOIN customrecord_ftebr_city AS carrierAddressCity (NOLOCK) ON ( carrierAddressCity.id = transaction.custbody_brl_tran_l_carr_info_city ) LEFT JOIN customrecord_ftebr_cfop (NOLOCK) ON ( customrecord_ftebr_cfop.id = transactionline.custcol_ftebr_l_cfop_code ) LEFT JOIN transactionTaxDetail (NOLOCK) ON ( transaction.id = transactionTaxDetail.transaction AND transactionline.id = transactionTaxDetail.line ) LEFT JOIN taxtype (NOLOCK) ON ( taxtype.id = transactionTaxDetail.taxtype AND taxtype.isinactive = \'F\' ) LEFT JOIN customrecord_brl_tax_alias_map (NOLOCK) ON ( customrecord_brl_tax_alias_map.custrecord_brl_l_tax_code = transactionTaxDetail.taxcode ) LEFT JOIN customrecord_fte_itemcode (NOLOCK) ON ( customrecord_fte_itemcode.id = item.custitem_fte_item_l_itemcode ) LEFT JOIN customlist_brl_shipping_service_type (NOLOCK) ON ( customlist_brl_shipping_service_type.id = transaction.custbody_brl_tran_l_ship_service_type ) LEFT JOIN transactionline as goodsreturntranline (NOLOCK) ON ( goodsreturntranline.id = transactionline.id AND goodsreturntranline.transaction = transaction.id AND goodsreturntranline.mainline = \'F\' AND goodsreturntranline.iscogs = \'F\' AND goodsreturntranline.itemtype NOT IN (\'TaxItem\', \'ShipItem\') and goodsreturntranline.createdfrom IS NOT NULL) LEFT JOIN customlist_brl_item_origin (NOLOCK) ON ( customlist_brl_item_origin.id = item.custitem_brl_l_item_origin) LEFT JOIN customrecord_brl_ipi_legal_framing_code (NOLOCK) ON ( customrecord_brl_ipi_legal_framing_code.id = item.custitem_brl_l_ipi_legal_framing_code) LEFT JOIN transactionshipment (NOLOCK) ON ( transactionshipment.doc = transaction.id) LEFT JOIN customrecord_brl_cest (NOLOCK) ON ( item.custitem_brl_l_cest_code = customrecord_brl_cest.id) LEFT JOIN customrecord_ftebr_crt (NOLOCK) ON ( subsidiary.custrecord_ftebr_subsidiary_l_crt = customrecord_ftebr_crt.id) LEFT JOIN customrecord_ecs_edoc_category (NOLOCK) ON ( transaction.custbody_brl_tran_l_def_edoc_category = customrecord_ecs_edoc_category.id) LEFT JOIN customlist_brl_tran_edoc_status (NOLOCK) ON ( transaction.custbody_brl_tran_l_edoc_status = customlist_brl_tran_edoc_status.id) \n' +
            '  -- Estimated taxes configuration for a specific item \n' +
            '  LEFT JOIN customrecord_brl_estimated_taxes as estimatedtaxes_item (NOLOCK) ON ( estimatedtaxes_item.custrecord_brl_esttx_l_item = item.id AND estimatedtaxes_item.custrecord_brl_esttx_l_item_code = customrecord_fte_itemcode.id ) AND ( estimatedtaxes_item.custrecord_brl_esttx_d_effective_from <= transaction.trandate AND estimatedtaxes_item.custrecord_brl_esttx_d_effective_until >= transaction.trandate ) \n' +
            '  -- Estimated taxes configuration for an item code (MCN or Service Code) - general rule \n' +
            '  LEFT JOIN customrecord_brl_estimated_taxes as estimatedtaxes_itemcode (NOLOCK) ON ( estimatedtaxes_itemcode.custrecord_brl_esttx_l_item_code = customrecord_fte_itemcode.id AND estimatedtaxes_itemcode.custrecord_brl_esttx_l_item IS NULL ) AND ( estimatedtaxes_itemcode.custrecord_brl_esttx_d_effective_from <= transaction.trandate AND estimatedtaxes_itemcode.custrecord_brl_esttx_d_effective_until >= transaction.trandate ) -- Import of Bill \n' +
            '  LEFT JOIN customlist_brl_transp_method (NOLOCK) ON ( customlist_brl_transp_method.id = transaction.custbody_brl_tran_l_int_tran_method ) LEFT JOIN customlist_brl_mode_import (NOLOCK) ON ( customlist_brl_mode_import.id = transaction.custbody_brl_tran_l_mode_import ) LEFT JOIN customrecord_ftebr_city AS placeClearance (NOLOCK) ON ( placeClearance.id = transaction.custbody_brl_tran_l_place_clearance ) LEFT JOIN vendor AS marketpacePlatformIntermediary (NOLOCK) ON ( marketpacePlatformIntermediary.id = transaction.custbody_brl_tran_l_mktplc_plform_int ) LEFT JOIN customrecord_fte_lob AS subsidiarylob (NOLOCK) ON ( subsidiarylob.id = subsidiary.custrecord_fte_subsidiary_l_lob ) \n' +
            '  -- Units of Measure \n' +
            '  LEFT JOIN unitstypeuom (NOLOCK) ON ( unitstypeuom.internalId = transactionline.units ) WHERE transaction.id = ' + transactionId
        try {
            var mappedResults = query.runSuiteQL({
                query: queryStr,
            }).asMappedResults()
            log.debug({title: 'mappedResults', details: mappedResults})
            log.debug({title: 'mappedResults.length', details: mappedResults.length})

            return mappedResults
        } catch (e) {
            log.error({title: "Error runQuery", details: e})
        }
    }

    function createObj(values) {
        //Todo: O Objeto abaixo está com todos os valores que a Localização disponibiliza,
        // porém para atender o cenário da Ituran não será necessário preencher todos os campos,
        // seguir como referência o XML do Modelo do Documento Eletrônico
        return {
            "taxAuthority": {
                "id": "33",
                "environment": "2"
            },
            "config": {
                "shouldTruncateTextFields": true,
                "originApplication": "brl",
                "shouldSplitGnreItemThroughGnreForms": true,
                "apiVersion": "1.5.6"
            },
            "transaction": {
                "bulkNumber": "21569",
                "rpsNumber": "150",
                "rpsSeries": "0",
                "certifiedDocumentNumber": "",
                "certifiedDocumentSeries": "",
                "certifiedDocumentDate": "",
                "creationYear": "2024-01-10T15:01:50",
                "rpsDate": "2024-01-10",
                "rpsTime": "",
                "transactionNatureDescription": "Tributação no Município",
                "transactionTotal": "1040",
                "deductionsTotal": "0.00",
                "otherWithholdingsTotal": "",
                "discountTotal": "0",
                "unconditionalDiscountTotal": "0",
                "conditionalDiscountTotal": "",
                "additionalInformation": "",
                "documentType": "1",
                "purpose": "1",
                "cancellationReason": "",
                "cancellationReasonCode": "",
                "shippingTotal": "0",
                "insuranceTotal": "",
                "otherIncidentalExpensesTotal": "0",
                "invoiceType": "NFS-e",
                "approximateTaxesDescription": "",
                "approximateTaxesTotal": "",
                "approximateTaxesRate": "",
                "certificationProtocol": "",
                "paymentMethod": "",
                "purchaseOrderNumber": ""
            },
            "subsidiary": {
                "federalTaxRegistration": "16613061000164",
                "stateTaxRegistration": "142667644116",
                "municipalTaxRegistration": "47070714",
                "isCulturalSponsor": "false",
                "hasSimpleNationalOption": "false",
                "taxRegimeCode": "3",
                "specialTaxRegimeCode": "",
                "cnaeCode": "",
                "name": "ITURAN SERVICOS LTDA.",
                "phoneFax": "",
                "stateTaxRegistrationForTributarySubstitution": "",
                "address": {
                    "zipCode": "04719002",
                    "number": "1601",
                    "streetType": "",
                    "street": "RUA VERBO DIVINO",
                    "state": "SP",
                    "stateCode": "35",
                    "city": "São Paulo - SP",
                    "cityCode": "",
                    "siafiCityCode": "7107",
                    "district": "CHACARA SANTO ANTONIO",
                    "districtType": "",
                    "complement": "",
                    "country": "BR",
                    "countryCode": "1058"
                }
            },
            "recipient": {
                "name": "Fábio Agostinho Sousa",
                "federalTaxRegistration": "97736872287",
                "stateTaxRegistration": "ISENTO",
                "municipalTaxRegistration": "",
                "foreignRegistry": "",
                "suframaSubscription": "",
                "billingAddress": {
                    "zipCode": "01032000",
                    "number": "247",
                    "streetType": "",
                    "street": "Rua Brigadeiro Tobias",
                    "state": "SP",
                    "stateCode": "35",
                    "city": "São Paulo - SP",
                    "cityCode": "3550308",
                    "siafiCityCode": "7107",
                    "district": "Santa Ifigênia",
                    "districtType": "",
                    "complement": "",
                    "country": "BR",
                    "countryCode": "1058"
                },
                "isFinalConsumer": "",
                "isForeignRecipient": "false",
                "isUnidentifiedConsumer": "",
                "email": "fagostinho@netsoft.com",
                "phone": "5569992551415",
                "federalTaxRegistrationType": "",
                "isPerson": "true"
            },
            "items": [
                {
                    "itemType": "Service",
                    "rateAmount": "990",
                    "grossAmount": "990",
                    "quantity": "1",
                    "netAmount": "878.62",
                    "description": "Serviço de Monitoramento ICS -TESTE",
                    "cfop": "5933",
                    "mcn": "1102",
                    "ean": "SEM GTIN",
                    "cest": "0000000",
                    "unitOfMeasure": "SV",
                    "id": "307",
                    "taxableEan": "SEM GTIN",
                    "taxableQuantity": "1",
                    "taxableUnitOfMeasure": "SV",
                    "taxableRateAmount": "990",
                    "goodsOrigin": "0",
                    "shippingAmount": "",
                    "insuranceAmount": "",
                    "otherIncidentalExpensesAmount": "",
                    "discountAmount": "",
                    "ipiLegalFramingCode": "",
                    "itemName": "Serviço de Monitoramento ICS",
                    "isProducedOnRelevantScale": "",
                    "manufacturerFederalTaxRegistration": "",
                    "approximateTaxesAmount": "0",
                    "additionalInformation": "",
                    "trails": [],
                    "fuels": {
                        "simpCode": "",
                        "codif": "",
                        "simpDescription": "",
                        "stateOfConsumption": "",
                        "roomTemperatureQuantity": ""
                    },
                    "services": {
                        "otherWithholdingsAmount": "",
                        "unconditionalDiscountAmount": "",
                        "conditionalDiscountAmount": "",
                        "itemCode": "11.02",
                        "itemCityTaxCode": "07930",
                        "triggeringEventCityCode": "3550308",
                        "cityCode": "3550308",
                        "countryCode": "",
                        "taxBenefitCode": "",
                        "issEnforceabilityIndicator": "T",
                        "isConstruction": ""
                    },
                    "goods": {
                        "import": {
                            "documentNumber": "",
                            "registrationDate": "",
                            "transportationMethod": "",
                            "afrmmAmount": "",
                            "mode": "",
                            "exporterCode": "",
                            "iofAmount": "",
                            "customsClearance": {
                                "amount": "",
                                "date": "",
                                "place": "",
                                "address": {
                                    "zipCode": "",
                                    "number": "",
                                    "streetType": "",
                                    "street": "",
                                    "state": "",
                                    "stateCode": "",
                                    "city": "",
                                    "cityCode": "",
                                    "siafiCityCode": "",
                                    "district": "",
                                    "districtType": "",
                                    "complement": "",
                                    "country": "",
                                    "countryCode": ""
                                }
                            },
                            "buyer": {
                                "federalTaxRegistration": "",
                                "address": {
                                    "zipCode": "",
                                    "number": "",
                                    "streetType": "",
                                    "street": "",
                                    "state": "",
                                    "stateCode": "",
                                    "city": "",
                                    "cityCode": "",
                                    "siafiCityCode": "",
                                    "district": "",
                                    "districtType": "",
                                    "complement": "",
                                    "country": "",
                                    "countryCode": ""
                                }
                            },
                            "addition": {
                                "number": "",
                                "itemSequentialNumber": "",
                                "foreignManufactureCode": "",
                                "discount": "",
                                "drawbackConcessionActNumber": ""
                            }
                        }
                    },
                    "tax": {
                        "icms": {
                            "cst": "",
                            "taxBasis": "",
                            "taxRate": "",
                            "taxAmount": "",
                            "reductionRate": "",
                            "taxBasisDeterminationMode": "",
                            "deferralRate": "",
                            "deferredAmount": "",
                            "operationAmount": "",
                            "effective": {
                                "reductionRate": "",
                                "taxAmount": "",
                                "taxBasis": "",
                                "taxRate": ""
                            },
                            "accum": {
                                "stRetTaxBasis": "",
                                "stTaxRate": "",
                                "substituteTaxAmount": "",
                                "stRetTaxAmount": "",
                                "fcpstret": {
                                    "taxBasis": "",
                                    "taxRate": "",
                                    "taxAmount": ""
                                }
                            },
                            "deson": {
                                "taxAmount": "",
                                "exemptionMotiveCode": ""
                            },
                            "difal": {
                                "taxRate": "",
                                "taxAmount": ""
                            },
                            "difalorig": {
                                "taxRate": "",
                                "taxAmount": "",
                                "sharedTaxRate": ""
                            },
                            "fcp": {
                                "taxBasis": "",
                                "taxRate": "",
                                "taxAmount": "",
                                "isFcpDest": "false"
                            },
                            "fcpst": {
                                "taxBasis": "",
                                "taxRate": "",
                                "taxAmount": ""
                            },
                            "st": {
                                "taxBasis": "",
                                "taxRate": "",
                                "taxAmount": "",
                                "reductionRate": "",
                                "taxBasisDeterminationMode": "",
                                "mva": "",
                                "isFuelRelated": ""
                            },
                            "stret": {
                                "taxBasis": "",
                                "taxAmount": ""
                            },
                            "sn": {
                                "creditTaxRate": "",
                                "creditTaxAmount": ""
                            }
                        },
                        "ipi": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false",
                            "sealCode": "",
                            "sealQuantity": ""
                        },
                        "ipidevol": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "ii": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "pis": {
                            "reductionRate": "",
                            "taxRate": "0.0165",
                            "taxRateAsCurrency": "",
                            "taxAmount": "16.34",
                            "taxBasis": "990",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "cofins": {
                            "reductionRate": "",
                            "taxRate": "0.076",
                            "taxRateAsCurrency": "",
                            "taxAmount": "75.24",
                            "taxBasis": "990",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "csll": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "inss": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "ir": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "iss": {
                            "reductionRate": "",
                            "taxRate": "0.02",
                            "taxRateAsCurrency": "",
                            "taxAmount": "19.8",
                            "taxBasis": "990",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false",
                            "reductionAmount": "",
                            "suspensionProcessNumber": "",
                            "hasTaxIncentive": ""
                        },
                        "pisRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "cofinsRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "csllRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "inssRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "irRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "issRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "cide": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false",
                            "quantityRequested": ""
                        }
                    }
                },
                {
                    "itemType": "NonInvtPart",
                    "rateAmount": "50",
                    "grossAmount": "50",
                    "quantity": "1",
                    "netAmount": "44.37",
                    "description": "Repasse Seguradora",
                    "cfop": "5933",
                    "mcn": "",
                    "ean": "SEM GTIN",
                    "cest": "0000000",
                    "unitOfMeasure": "UN",
                    "id": "349",
                    "taxableEan": "SEM GTIN",
                    "taxableQuantity": "1",
                    "taxableUnitOfMeasure": "UN",
                    "taxableRateAmount": "50",
                    "goodsOrigin": "0",
                    "shippingAmount": "",
                    "insuranceAmount": "",
                    "otherIncidentalExpensesAmount": "",
                    "discountAmount": "",
                    "ipiLegalFramingCode": "",
                    "itemName": "Repasse Seguradora",
                    "isProducedOnRelevantScale": "",
                    "manufacturerFederalTaxRegistration": "",
                    "approximateTaxesAmount": "0",
                    "additionalInformation": "",
                    "trails": [],
                    "fuels": {
                        "simpCode": "",
                        "codif": "",
                        "simpDescription": "",
                        "stateOfConsumption": "",
                        "roomTemperatureQuantity": ""
                    },
                    "services": {
                        "otherWithholdingsAmount": "",
                        "unconditionalDiscountAmount": "",
                        "conditionalDiscountAmount": "",
                        "itemCode": "",
                        "itemCityTaxCode": "",
                        "triggeringEventCityCode": "3550308",
                        "cityCode": "3550308",
                        "countryCode": "",
                        "taxBenefitCode": "",
                        "issEnforceabilityIndicator": "1",
                        "isConstruction": ""
                    },
                    "goods": {
                        "import": {
                            "documentNumber": "",
                            "registrationDate": "",
                            "transportationMethod": "",
                            "afrmmAmount": "",
                            "mode": "",
                            "exporterCode": "",
                            "iofAmount": "",
                            "customsClearance": {
                                "amount": "",
                                "date": "",
                                "place": "",
                                "address": {
                                    "zipCode": "",
                                    "number": "",
                                    "streetType": "",
                                    "street": "",
                                    "state": "",
                                    "stateCode": "",
                                    "city": "",
                                    "cityCode": "",
                                    "siafiCityCode": "",
                                    "district": "",
                                    "districtType": "",
                                    "complement": "",
                                    "country": "",
                                    "countryCode": ""
                                }
                            },
                            "buyer": {
                                "federalTaxRegistration": "",
                                "address": {
                                    "zipCode": "",
                                    "number": "",
                                    "streetType": "",
                                    "street": "",
                                    "state": "",
                                    "stateCode": "",
                                    "city": "",
                                    "cityCode": "",
                                    "siafiCityCode": "",
                                    "district": "",
                                    "districtType": "",
                                    "complement": "",
                                    "country": "",
                                    "countryCode": ""
                                }
                            },
                            "addition": {
                                "number": "",
                                "itemSequentialNumber": "",
                                "foreignManufactureCode": "",
                                "discount": "",
                                "drawbackConcessionActNumber": ""
                            }
                        }
                    },
                    "tax": {
                        "icms": {
                            "cst": "",
                            "taxBasis": "",
                            "taxRate": "",
                            "taxAmount": "",
                            "reductionRate": "",
                            "taxBasisDeterminationMode": "",
                            "deferralRate": "",
                            "deferredAmount": "",
                            "operationAmount": "",
                            "effective": {
                                "reductionRate": "",
                                "taxAmount": "",
                                "taxBasis": "",
                                "taxRate": ""
                            },
                            "accum": {
                                "stRetTaxBasis": "",
                                "stTaxRate": "",
                                "substituteTaxAmount": "",
                                "stRetTaxAmount": "",
                                "fcpstret": {
                                    "taxBasis": "",
                                    "taxRate": "",
                                    "taxAmount": ""
                                }
                            },
                            "deson": {
                                "taxAmount": "",
                                "exemptionMotiveCode": ""
                            },
                            "difal": {
                                "taxRate": "",
                                "taxAmount": ""
                            },
                            "difalorig": {
                                "taxRate": "",
                                "taxAmount": "",
                                "sharedTaxRate": ""
                            },
                            "fcp": {
                                "taxBasis": "",
                                "taxRate": "",
                                "taxAmount": "",
                                "isFcpDest": "false"
                            },
                            "fcpst": {
                                "taxBasis": "",
                                "taxRate": "",
                                "taxAmount": ""
                            },
                            "st": {
                                "taxBasis": "",
                                "taxRate": "",
                                "taxAmount": "",
                                "reductionRate": "",
                                "taxBasisDeterminationMode": "",
                                "mva": "",
                                "isFuelRelated": ""
                            },
                            "stret": {
                                "taxBasis": "",
                                "taxAmount": ""
                            },
                            "sn": {
                                "creditTaxRate": "",
                                "creditTaxAmount": ""
                            }
                        },
                        "ipi": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false",
                            "sealCode": "",
                            "sealQuantity": ""
                        },
                        "ipidevol": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "ii": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "pis": {
                            "reductionRate": "",
                            "taxRate": "0.0165",
                            "taxRateAsCurrency": "",
                            "taxAmount": "0.83",
                            "taxBasis": "50",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "cofins": {
                            "reductionRate": "",
                            "taxRate": "0.076",
                            "taxRateAsCurrency": "",
                            "taxAmount": "3.8",
                            "taxBasis": "50",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "csll": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "inss": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "ir": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "iss": {
                            "reductionRate": "",
                            "taxRate": "0.02",
                            "taxRateAsCurrency": "",
                            "taxAmount": "1",
                            "taxBasis": "50",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false",
                            "reductionAmount": "",
                            "suspensionProcessNumber": "",
                            "hasTaxIncentive": ""
                        },
                        "pisRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "cofinsRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "csllRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "inssRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "irRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "issRetido": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false"
                        },
                        "cide": {
                            "reductionRate": "",
                            "taxRate": "",
                            "taxRateAsCurrency": "",
                            "taxAmount": "",
                            "taxBasis": "",
                            "taxBasisAsQuantity": "",
                            "cst": "",
                            "isSt": "false",
                            "quantityRequested": ""
                        }
                    }
                }
            ],
            "delivery": {
                "federalTaxRegistration": "97736872287",
                "address": {
                    "zipCode": "01032000",
                    "number": "247",
                    "streetType": "",
                    "street": "Rua Brigadeiro Tobias",
                    "state": "SP",
                    "stateCode": "35",
                    "city": "São Paulo - SP",
                    "cityCode": "3550308",
                    "siafiCityCode": "7107",
                    "district": "Santa Ifigênia",
                    "districtType": "",
                    "complement": "",
                    "country": "BR",
                    "countryCode": "1058"
                },
                "isPerson": "true"
            },
            "taxSummary": {
                "icms": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": "",
                    "deson": {
                        "taxBasis": "",
                        "taxRate": "",
                        "totalAmount": ""
                    },
                    "fcp": {
                        "taxBasis": "",
                        "taxRate": "",
                        "totalAmount": ""
                    },
                    "fcpst": {
                        "taxBasis": "",
                        "taxRate": "",
                        "totalAmount": ""
                    },
                    "accum": {
                        "fcpstret": {
                            "taxBasis": "",
                            "taxRate": "",
                            "totalAmount": ""
                        }
                    },
                    "difal": {
                        "taxBasis": "",
                        "taxRate": "",
                        "totalAmount": ""
                    },
                    "difalorig": {
                        "taxBasis": "",
                        "taxRate": "",
                        "totalAmount": ""
                    },
                    "st": {
                        "taxBasis": "",
                        "taxRate": "",
                        "totalAmount": ""
                    }
                },
                "ipi": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                },
                "ipidevol": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                },
                "ii": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                },
                "pis": {
                    "taxBasis": "1040",
                    "taxRate": "0.0165",
                    "totalAmount": "17.17"
                },
                "cofins": {
                    "taxBasis": "1040",
                    "taxRate": "0.076",
                    "totalAmount": "79.04"
                },
                "csll": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                },
                "inss": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                },
                "ir": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                },
                "iss": {
                    "taxBasis": "1040",
                    "taxRate": "0.02",
                    "totalAmount": "20.8",
                    "isWithHolding": "false"
                },
                "pisRetido": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": "0.00"
                },
                "cofinsRetido": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": "0.00"
                },
                "csllRetido": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": "0.00"
                },
                "inssRetido": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": "0.00"
                },
                "irRetido": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": "0.00"
                },
                "issRetido": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                },
                "accumulatedPisRetido": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                },
                "accumulatedCofinsRetido": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                },
                "accumulatedCsllRetido": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                },
                "pisFromServices": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                },
                "cofinsFromServices": {
                    "taxBasis": "",
                    "taxRate": "",
                    "totalAmount": ""
                }
            },
            "services": {
                "address": {
                    "zipCode": "04719002",
                    "number": "1601",
                    "streetType": "",
                    "street": "RUA VERBO DIVINO",
                    "state": "SP",
                    "stateCode": "35",
                    "city": "São Paulo - SP",
                    "cityCode": "3550308",
                    "siafiCityCode": "7107",
                    "district": "CHACARA SANTO ANTONIO",
                    "districtType": "",
                    "complement": "",
                    "country": "BR",
                    "countryCode": "1058"
                },
                "servicesTotal": "1040.00",
                "verificationCode": "",
                "occurrenceDate": "",
                "replacedInvoice": {
                    "emissionDate": "",
                    "number": "",
                    "rpsNumber": "",
                    "rpsSeries": ""
                }
            },
            "goods": {
                "accessKey": "",
                "documentModel": "55",
                "transactionDestination": "1",
                "departureArrivalDate": "",
                "recipientPresenceIndicator": "",
                "intermediaryIndicator": "0",
                "intermediaryFederalTaxRegistration": "",
                "intermediaryId": "",
                "emissionType": "1",
                "printingFormat": "",
                "contingencyDate": "",
                "contingencyMotive": "",
                "correctionLetterSequenceNumber": "0",
                "correctionLetterDescription": "",
                "voidNumberReason": "",
                "voidNumberId": "",
                "correctionLetterId": "",
                "goodsTotal": "1040",
                "nfeTotal": "1040",
                "export": {
                    "address": {
                        "zipCode": "",
                        "number": "",
                        "streetType": "",
                        "street": "",
                        "state": "",
                        "stateCode": "",
                        "city": "",
                        "cityCode": "",
                        "siafiCityCode": "",
                        "district": "",
                        "districtType": "",
                        "complement": "",
                        "country": "",
                        "countryCode": ""
                    },
                    "shipmentPlace": "",
                    "expeditionPlace": ""
                },
                "referencedDocuments": [
                    {
                        "type": "0",
                        "documentNumber": "",
                        "documentModel": "",
                        "stateCode": "",
                        "documentDate": "",
                        "federalTaxRegistration": "",
                        "documentSeries": "",
                        "accessKey": ""
                    }
                ]
            },
            "gnreForms": [],
            "carrierInformation": {
                "name": "",
                "shippingServiceType": "9",
                "anttCode": "",
                "licensePlate": "",
                "licensePlateState": "",
                "federalTaxRegistration": "",
                "address": {
                    "zipCode": "",
                    "number": "",
                    "streetType": "",
                    "street": "",
                    "state": "",
                    "stateCode": "",
                    "city": "",
                    "cityCode": "",
                    "siafiCityCode": "",
                    "district": "",
                    "districtType": "",
                    "complement": "",
                    "country": "",
                    "countryCode": ""
                },
                "stateTaxRegistration": "",
                "isPerson": "false"
            },
            "shipmentInformation": {
                "quantity": "",
                "species": "",
                "brand": "",
                "numbering": "",
                "grossWeight": "",
                "netWeight": ""
            },
            "invoice": {
                "number": "0",
                "originalAmount": "1040",
                "discountAmount": "0",
                "netAmount": "1040"
            },
            "installments": [
                {
                    "number": "001",
                    "dueDate": "2024-02-09T00:00:00",
                    "amount": "1040.00"
                }
            ],
            "payments": [],
            "dfeDistributions": [],
            "receiverAcknowledgements": [],
            "technicalContact": {
                "federalTaxRegistration": "59456277000176",
                "name": "Oracle NetSuite Brazil Localization team",
                "email": "netsuitebrazilinvoice@oracle.com",
                "phone": "1151891000"
            },
            "pluginSpecific": {
                "saoPaulo": {
                    "taxBurdenSource": ""
                }
            }
        }
    }

    return {
        inject: inject
    };
});