/**
 * Create an entry in the script execution log (note that execution log entries are automatically purged after 30 days).
 *
 * @param {string} _type	Log type: debug|audit|error|emergency
 * @param {string} _title Log title (up to 90 characters supported)
 * @param {string|number|boolean} _details Log details (up to 3000 characters supported)
 */
function nlapiLogExecution(_type, _title, _details) {
    return undefined;
}
/**
 * Return context information about the current user/script.
 */
function nlapiGetContext() {
    return undefined;
}
/**
 * Perform a record search using an existing search or filters and columns.
 * @param {string} type The Record Type Id.
 * @param {number|string} id The internal ID or script ID for the saved search to use for search.
 * @param {NLObjSearchFilter|NLObjSearchFilter[]} filters A single filter object or an array of filter objects.
 * @param {NLObjSearchColumn|NLObjSearchColumn[]} columns A single column object or an array of column objects.
 */
function nlapiSearchRecord(_type, _id, _filters, _columns) {
    return undefined;
}
/**
 * Return a new instance of nlobjSearchColumn used for column objects used to define search return columns.
 *
 * @classDescription search column.
 * @constructor
 * @param {string} _name column name.
 * @param {string} _join internal ID for joined search where this column is defined
 * @param {string} _summary
 */
function nlobjSearchColumn(_name, _join, _summary) {
    return undefined;
}
/**
 * Return a new instance of nlobjSearchFilter filter objects used to define search criteria.
 *
 * @classDescription search filter
 * @constructor
 * @param {string} _name Filter name.
 * @param {string} _join Internal ID for joined search where this filter is defined
 * @param {string} _operator Operator name (i.e. anyOf, contains, lessThan, etc..)
 * @param {string|string[]} _value
 * @param {string} _value2
 */
function nlobjSearchFilter(_name, _join, _operator, _value, _value2) {
    return undefined;
}
/**
 * Create an nlobjError object that can be used to abort script execution and configure error notification
 *
 * @param {string} _code Error code
 * @param {string} _details Error description
 * @param {boolean} _suppressEmail If true then suppress the error notification emails from being sent out (false by default).
 */
function nlapiCreateError(_code, _details, _suppressEmail) {
    return undefined;
}
/**
 * Load a NetSuite configuration page.
 * @param {string} _configuration Configuration page ID
 * @returns NLObjConfiguration
 */
function nlapiLoadConfiguration(_configuration) {
    return undefined;
}
