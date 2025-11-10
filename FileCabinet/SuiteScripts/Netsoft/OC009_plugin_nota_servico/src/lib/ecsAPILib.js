define(["require", "exports", "N/https", "N/log", "N/url", "../const/constants", "../lib/requireLib", "../error/customError"], function (require, exports, https, log, url, constants_1, requireLib, customError_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.callEcsApiSuiteletAsync = exports.callEcsApiSuitelet = exports.externalGetEDocumentModel = exports.externalSignDocument = exports.externalSendDocument = exports.incrementSeriesDocumentNumber = exports.listSeriesFromTaxAuthority = exports.getSendPreferencesFromTaxAuthority = exports.incrementEDocBulkNumber = exports.getToken = exports.loadEcsApi = void 0;
    var globalEcsApi = null;
    var ECS_API_PATH = "SuiteApps/com.netsuite.edoccertificationservice/src/api/ecs_api";
    var loadEcsApi = function () {
        if (!globalEcsApi) {
            globalEcsApi = requireLib.getScriptModule(ECS_API_PATH);
        }
        return globalEcsApi;
    };
    exports.loadEcsApi = loadEcsApi;
    var getToken = function () {
        var ecsApi = (0, exports.loadEcsApi)();
        return ecsApi.getToken(constants_1.Constants.ECS_API_BRL_NAME, constants_1.Constants.ECS_API_BRL_UUID);
    };
    exports.getToken = getToken;
    var incrementEDocBulkNumber = function (context) {
        var token = (0, exports.getToken)();
        var ecsApi = (0, exports.loadEcsApi)();
        return ecsApi.incrementEDocumentBulkNumber(context, token);
    };
    exports.incrementEDocBulkNumber = incrementEDocBulkNumber;
    var getSendPreferencesFromTaxAuthority = function (context) {
        var token = (0, exports.getToken)();
        var ecsApi = (0, exports.loadEcsApi)();
        return ecsApi.getSendPreferencesFromTaxAuthority(context, token);
    };
    exports.getSendPreferencesFromTaxAuthority = getSendPreferencesFromTaxAuthority;
    var listSeriesFromTaxAuthority = function (context) {
        var token = (0, exports.getToken)();
        var ecsApi = (0, exports.loadEcsApi)();
        return ecsApi.listSeriesFromTaxAuthority(context, token);
    };
    exports.listSeriesFromTaxAuthority = listSeriesFromTaxAuthority;
    var incrementSeriesDocumentNumber = function (context) {
        var token = (0, exports.getToken)();
        var ecsApi = (0, exports.loadEcsApi)();
        return ecsApi.incrementSeriesDocumentNumber(context, token);
    };
    exports.incrementSeriesDocumentNumber = incrementSeriesDocumentNumber;
    var externalSendDocument = function (context) {
        var token = (0, exports.getToken)();
        var ecsApi = (0, exports.loadEcsApi)();
        return ecsApi.externalSendDocument(context, token);
    };
    exports.externalSendDocument = externalSendDocument;
    var externalSignDocument = function (context) {
        var token = (0, exports.getToken)();
        var ecsApi = (0, exports.loadEcsApi)();
        return ecsApi.externalSignDocument(context, token);
    };
    exports.externalSignDocument = externalSignDocument;
    var externalGetEDocumentModel = function (context) {
        var token = (0, exports.getToken)();
        var ecsApi = (0, exports.loadEcsApi)();
        return ecsApi.externalGetEDocumentModel(context, token);
    };
    exports.externalGetEDocumentModel = externalGetEDocumentModel;
    var callEcsApiSuitelet = function (parameters) {
        var suiteletUrl = url.resolveScript({
            scriptId: "customscript_brl_ss_ecs_api",
            deploymentId: "customdeploy_brl_ss_ecs_api",
            returnExternalUrl: false
        });
        var response = https.post({
            body: JSON.stringify(parameters),
            url: suiteletUrl
        });
        return JSON.parse(response.body);
    };
    exports.callEcsApiSuitelet = callEcsApiSuitelet;
    var callEcsApiSuiteletAsync = function (parameters) {
        return new Promise(function (resolve, reject) {
            var suiteletUrl = url.resolveScript({
                scriptId: "customscript_brl_ss_ecs_api",
                deploymentId: "customdeploy_brl_ss_ecs_api",
                returnExternalUrl: false
            });
            https.post
                .promise({
                body: JSON.stringify(parameters),
                url: suiteletUrl
            })
                .then(function (response) {
                resolve(response.body);
            })
                .catch(function (err) {
                log.error("Error on calling ECS API Suitelet Async", err);
                reject(new customError_1.CustomError(err.name, err.message));
            });
        });
    };
    exports.callEcsApiSuiteletAsync = callEcsApiSuiteletAsync;
});
