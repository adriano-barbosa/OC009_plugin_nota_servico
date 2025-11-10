/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "N/config", "N/format", "../const/translationKeys", "../translator/translator", "../error/customError"], function (require, exports, log, config, format, translationKeys_1, translator_1, customError_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTodayMonthAsMM = exports.getTodayDateAsDD = exports.parseYYYYMMDDToDate = exports.parseDDMMYYYYToDate = exports.parseDDMMYYToDate = exports.formatDateToDDMMYYYY = exports.formatDateStringToISODateString = exports.formatDateStringToISOString = exports.transformTimePartToUserPreferences = exports.transformDatePartToUserPreferences = exports.transformDatetimePartsToUserPreferences = exports.determineTimezoneFromTimezonePart = exports.extractDatetimePartsFromISODatetime = exports.isDateValid = exports.parseISODatetime = void 0;
    /**
     * Parses ISO Datetime string into Date object
     * @param {string} inputDate The input date in ISO format - eg. "2020-12-10T22:10:55", "2020-12-10T21:15:50.000", "2020-12-09T15:47:36-03:00"
     * @param {format.Timezone} timezone The target timezone for the parsed Date object. Defaults to format.Timezone.AMERICA_SAO_PAULO
     * @returns {string} Date object created from inputDate; null if user language is not supported or inputDate in incorrect format
     */
    function parseISODatetime(inputDate, timezone) {
        log.debug("parseISODatetime inputDate", inputDate);
        if (!inputDate)
            return null;
        if (!(0, exports.isDateValid)(inputDate))
            return null;
        var parsedDate = null;
        var datetimeParts = (0, exports.extractDatetimePartsFromISODatetime)(inputDate);
        timezone = (0, exports.determineTimezoneFromTimezonePart)(datetimeParts.timezone, timezone);
        log.debug("parseISODatetime timezone after determination", timezone);
        try {
            var transformedDatetime = (0, exports.transformDatetimePartsToUserPreferences)(datetimeParts);
            log.debug("parseISODatetime inputDate after format", transformedDatetime);
            parsedDate = format.parse({
                value: transformedDatetime,
                type: format.Type.DATETIMETZ,
                timezone: timezone
            });
        }
        catch (e) {
            if (e.id === "DATETIME_FORMATTING_UNSUPPORTED_LANGUAGE") {
                log.error("parseISODatetime: ".concat((0, translator_1.translate)(translationKeys_1.TranslationKeys.DATETIMELIB_ERR_DATETIME_FORMAT_LANG_UNSUPPORTED_TITLE)), (0, translator_1.translate)(translationKeys_1.TranslationKeys.DATETIMELIB_ERR_DATETIME_FORMAT_LANG_UNSUPPORTED_DETAILS));
            }
            else {
                log.error("parseISODatetime", JSON.stringify(e));
            }
            parsedDate = null;
        }
        log.debug("parseISODatetime parsedDate", parsedDate);
        return parsedDate;
    }
    exports.parseISODatetime = parseISODatetime;
    var isDateValid = function (inputDate) {
        if (!inputDate)
            return false;
        // Validates if date complies with ISO 8601 format - eg. "2020-12-10T22:10:55", "2020-12-10T21:15:50.000", "2020-12-09T15:47:36-03:00"
        var ISO8601regex = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?(([+-]\d\d:\d\d)|Z)?$/i;
        if (ISO8601regex.test(inputDate)) {
            return true;
        }
        log.error("parseISODatetime inputDate format not in ISO 8601", "InputDate format is not an ISO 8601 format: ".concat(inputDate));
        return false;
    };
    exports.isDateValid = isDateValid;
    /**
     * Extracts the date and time parts from ISO Datetime
     * @param {string} inputDate The input date in ISO format - eg. "2020-12-10T22:10:55", "2020-12-10T21:15:50.000", "2020-12-09T15:47:36-03:00"
     * @returns {string} DateTimeParts object created from inputDate or null if inputDate is not in ISO format
     */
    var extractDatetimePartsFromISODatetime = function (inputDate) {
        var result = {
            year: "",
            month: "",
            day: "",
            hour: "",
            minute: "",
            second: "",
            millisecond: "",
            timezone: ""
        };
        var datePart = null;
        var timePart = null;
        var timezonePart = null;
        if (inputDate.indexOf("T") > -1) {
            datePart = inputDate.split("T")[0];
            timePart = inputDate.split("T")[1];
        }
        if (!datePart || !timePart)
            return null;
        var dateParts = datePart.split("-");
        if (dateParts.length < 3)
            return null;
        result.year = dateParts[0];
        result.month = dateParts[1];
        result.day = dateParts[2];
        // handle timezone part from format "2020-12-09T15:47:36-03:00", "2020-12-09T15:47:36+03:00", "2020-12-09T15:47:36Z"
        if (timePart.indexOf("Z") > -1) {
            timezonePart = timePart.substring(timePart.indexOf("Z"));
            timePart = timePart.substring(0, timePart.indexOf("Z"));
        }
        if (timePart.indexOf("-") > -1) {
            timezonePart = timePart.substring(timePart.indexOf("-"));
            timePart = timePart.substring(0, timePart.indexOf("-"));
        }
        if (timePart.indexOf("+") > -1) {
            timezonePart = timePart.substring(timePart.indexOf("+"));
            timePart = timePart.substring(0, timePart.indexOf("+"));
        }
        // handle millisecond part
        if (timePart.indexOf(".") > -1) {
            result.millisecond = timePart.substring(timePart.indexOf(".") + 1, timePart.indexOf(".") + 4);
            timePart = timePart.substring(0, timePart.indexOf("."));
        }
        var timeParts = timePart.split(":");
        if (timeParts.length < 3)
            return null;
        result.hour = timeParts[0];
        result.minute = timeParts[1];
        result.second = timeParts[2];
        result.timezone = timezonePart || "";
        return result;
    };
    exports.extractDatetimePartsFromISODatetime = extractDatetimePartsFromISODatetime;
    /**
     * Transforms the Datetime parts into a formatted datetime string according to NetSuite user preferences date and time formats
     * @param {string} timezonePart The input timezone part of a ISO8601 datetime string
     * @param {format.Timezone} inputTimezone The timezone specified explicitly by the user on parseISODatetime
     * @returns {format.Timezone} The parsed timezone. Returns inputTimezone if this is specified
     */
    var determineTimezoneFromTimezonePart = function (timezonePart, inputTimezone) {
        if (inputTimezone) {
            log.debug("datetimeLib determineTimezone", "Timezone specified at function input parameters: ".concat(inputTimezone, ". Ignored datetime from input date string."));
            return inputTimezone;
        }
        var result = null;
        // TODO: handle other timezones in future
        switch (timezonePart) {
            case "Z":
            case "+00:00":
            case "-00:00":
                result = format.Timezone.GMT;
                break;
            case "-03:00":
                result = format.Timezone.AMERICA_SAO_PAULO;
                break;
            default:
                log.debug("datetimeLib determineTimezone", "Input timezone '".concat(timezonePart, "' not supported. Assumed default AMERICA_SAO_PAULO."));
                result = format.Timezone.AMERICA_SAO_PAULO;
                break;
        }
        return result;
    };
    exports.determineTimezoneFromTimezonePart = determineTimezoneFromTimezonePart;
    /**
     * Transforms the Datetime parts into a formatted datetime string according to NetSuite user preferences date and time formats
     * @param {string} datetimeParts The input datetimeParts
     * @returns {string} Formatted datetime string according to NetSuite user preferences date and time formats
     */
    var transformDatetimePartsToUserPreferences = function (datetimeParts) {
        var datePart = transformDatePartToUserPreferences(datetimeParts);
        var timePart = transformTimePartToUserPreferences(datetimeParts);
        if (!datePart || !timePart)
            return null;
        return datePart + " " + timePart;
    };
    exports.transformDatetimePartsToUserPreferences = transformDatetimePartsToUserPreferences;
    /**
     * Transforms the Datetime parts into a formatted date string according to NetSuite user preferences date format
     * @param {string} datetimeParts The input datetimeParts
     * @returns {string} Formatted date string according to NetSuite user preferences date format
     */
    function transformDatePartToUserPreferences(dateParts) {
        var userPref = config.load({ type: config.Type.USER_PREFERENCES });
        var userDateFormat = userPref.getValue({ fieldId: "DATEFORMAT" });
        log.debug("userTimeFormat", userDateFormat);
        var userLanguage = userPref.getValue({ fieldId: "LANGUAGE" });
        userLanguage = userLanguage.substring(0, 2);
        log.debug("language", userLanguage);
        checkSupportedLanguages(userLanguage);
        // https://debugger.na3.netsuite.com/app/help/helpcenter.nl?fid=section_N249143.html&whence=
        // Not all date formats are available in all locations. Depending on your location, some of the format options may not be available.
        // Stryker disable all: Disabled because we won't have test cases for all combinations
        var abbrevMonthStrings = {
            en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            es: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
            pt: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
            fr: ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."],
            de: ["Jan", "Feb", "Mrz", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"]
        };
        var fullMonthStrings = {
            en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
            es: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
            pt: ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"],
            fr: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
            de: ["Jan", "Feb", "Mrz", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"]
        };
        // Stryker restore all
        switch (userDateFormat) {
            // works for English (US), TO TEST ->>> English International, English (UK), English (CA), English (AU)
            case "D/M/YYYY": // 9/12/2020
            case "DD/MM/YYYY": // 09/12/2020
                return dateParts.day + "/" + dateParts.month + "/" + dateParts.year;
            case "D-Mon-YYYY": // 9-Dec-2020
            case "DD-Mon-YYYY": // 09-Dec-2020
                return dateParts.day + "-" + abbrevMonthStrings[userLanguage][parseInt(dateParts.month, 10) - 1] + "-" + dateParts.year;
            case "D.M.YYYY": // 9.12.2020
            case "DD.MM.YYYY": // 09.12.2020
                return dateParts.day + "." + dateParts.month + "." + dateParts.year;
            case "D-MONTH-YYYY": // 9-DECEMBER-2020
            case "DD-MONTH-YYYY": // 9-DECEMBER-2020
                return dateParts.day + "-" + fullMonthStrings[userLanguage][parseInt(dateParts.month, 10) - 1] + "-" + dateParts.year;
            case "D MONTH, YYYY": // 9-DECEMBER-2020
            case "DD MONTH, YYYY": // 09-DECEMBER-2020
                return dateParts.day + " " + fullMonthStrings[userLanguage][parseInt(dateParts.month, 10) - 1] + ", " + dateParts.year;
            case "YYYY/M/D": // 2020/12/9
            case "YYYY/MM/DD": // 2020/12/09
                return dateParts.year + "/" + dateParts.month + "/" + dateParts.day;
            case "YYYY-M-D": // 2020-12-9
            case "YYYY-MM-DD": // 2020-12-9
                return dateParts.year + "-" + dateParts.month + "-" + dateParts.day;
            case "M/D/YYYY": // 12/9/2020
            case "MM/DD/YYYY": // 12/09/2020
                return dateParts.month + "/" + dateParts.day + "/" + dateParts.year;
            // works for Español (Latinoamérica), Español (España)
            case "D de MMMM de YYYY": // 9 de DICIEMBRE de 2020
            case "D de MONTH de YYYY": // 9 de DICIEMBRE de 2020
            case "DD de MMMM de YYYY": // 09 de DICIEMBRE de 2020
            case "DD de MONTH de YYYY": // 09 de DICIEMBRE de 2020
                return dateParts.day + " de " + fullMonthStrings[userLanguage][parseInt(dateParts.month, 10) - 1] + " de " + dateParts.year;
            // works for Português (Brasil)
            // No specific formats for Brazil
            // FR - Français
            case "DD MMMM YYYY":
                return dateParts.day + " " + fullMonthStrings[userLanguage][parseInt(dateParts.month, 10) - 1] + " " + dateParts.year;
            // DE - Deutsch
            case "D. MMM YYYY":
            case "DD. MMM YYYY":
                return dateParts.day + ". " + abbrevMonthStrings[userLanguage][parseInt(dateParts.month, 10) - 1] + " " + dateParts.year;
        }
        return null;
    }
    exports.transformDatePartToUserPreferences = transformDatePartToUserPreferences;
    /**
     * Transforms the Datetime parts into a formatted time string according to NetSuite user preferences time format
     * @param {string} datetimeParts The input datetimeParts
     * @returns {string} Formatted time string according to NetSuite user preferences time format
     */
    function transformTimePartToUserPreferences(timeParts) {
        var userPref = config.load({ type: config.Type.USER_PREFERENCES });
        var userTimeFormat = userPref.getValue({ fieldId: "TIMEFORMAT" });
        log.debug("userTimeFormat", userTimeFormat);
        var userLanguage = userPref.getValue({ fieldId: "LANGUAGE" });
        userLanguage = userLanguage.substring(0, 2);
        log.debug("language", userLanguage);
        checkSupportedLanguages(userLanguage);
        var hourAbbrev = "";
        var periodEnum = {
            AM: 0,
            PM: 1
        };
        // Stryker disable all: Disabled because we won't have test cases for all combinations
        var periodStrings = {
            en: ["AM", "PM"],
            es: ["AM", "PM"],
            pt: ["manhã", "tarde"],
            fr: ["AM", "PM"],
            de: ["AM", "PM"]
        };
        // Stryker restore all
        // handle AM/PM formats
        if (userTimeFormat.indexOf("a") > -1) {
            var parsedHour = parseInt(timeParts.hour, 10);
            if (parsedHour > 12) {
                hourAbbrev = periodStrings[userLanguage][periodEnum.PM];
                timeParts.hour = (parsedHour - 12).toString();
            }
            else if (parsedHour === 12) {
                hourAbbrev = periodStrings[userLanguage][periodEnum.PM];
            }
            else if (parsedHour === 0) {
                hourAbbrev = periodStrings[userLanguage][periodEnum.AM];
                timeParts.hour = "12";
            }
            else {
                hourAbbrev = periodStrings[userLanguage][periodEnum.AM];
            }
        }
        switch (userTimeFormat) {
            case "H:mm":
                return timeParts.hour + ":" + timeParts.minute + ":" + timeParts.second;
            case "H-mm":
                return timeParts.hour + "-" + timeParts.minute + "-" + timeParts.second;
            case "h:mm a":
                return timeParts.hour + ":" + timeParts.minute + ":" + timeParts.second + " " + hourAbbrev;
            case "h-mm a":
                return timeParts.hour + "-" + timeParts.minute + "-" + timeParts.second + " " + hourAbbrev;
        }
        return null;
    }
    exports.transformTimePartToUserPreferences = transformTimePartToUserPreferences;
    /**
     * Parses a date in string format to Date object and then returns this date as ISO String
     * @param dateStr Date to be parsed as string
     * @returns string Date with ISO string format
     */
    function formatDateStringToISOString(dateStr) {
        return dateStr
            ? format.parse({
                value: dateStr,
                type: format.Type.DATE
            }).toISOString()
            : null;
    }
    exports.formatDateStringToISOString = formatDateStringToISOString;
    /**
     * Parses a date in string format to Date object and then returns this date as ISO Date String - YYYY-MM-DD
     * @param dateStr Date to be parsed as string
     * @returns string Date with ISO string format YYYY-MM-DD
     */
    function formatDateStringToISODateString(dateStr) {
        var _a;
        return (_a = formatDateStringToISOString(dateStr)) === null || _a === void 0 ? void 0 : _a.substring(0, 10);
    }
    exports.formatDateStringToISODateString = formatDateStringToISODateString;
    /**
     * Formats a date object into the following format MM/DD/YYYY
     * @param {Date} date object to be formatted
     * @returns string Date formatted as MM/DD/YYYY
     */
    function formatDateToDDMMYYYY(date) {
        return addLeadingZero(date.getDate()) + "/" + addLeadingZero(date.getMonth() + 1) + "/" + date.getFullYear();
    }
    exports.formatDateToDDMMYYYY = formatDateToDDMMYYYY;
    function addLeadingZero(dateDigit) {
        return dateDigit < 10 ? "0" + dateDigit : dateDigit.toString();
    }
    function checkSupportedLanguages(language) {
        var supportedLanguages = ["en", "es", "pt", "fr", "de"];
        if (supportedLanguages.indexOf(language) === -1) {
            throw new customError_1.CustomError("DATETIME_FORMATTING_UNSUPPORTED_LANGUAGE", "Language '".concat(language, "' unsupported."));
        }
    }
    /**
     * Parses a DDMMYY formatted date into a JavaScript Date object
     * @param {string} dateString string to be parsed
     * @returns {Date} JavaScript Date
     */
    var parseDDMMYYToDate = function (dateString) {
        var day = Number(dateString.substring(0, 2));
        var monthIndex = Number(dateString.substring(2, 4)) - 1;
        var year = Number("20".concat(dateString.substring(4, 6)));
        return format.parse({
            value: new Date(year, monthIndex, day),
            type: format.Type.DATE
        });
    };
    exports.parseDDMMYYToDate = parseDDMMYYToDate;
    /**
     * Parses a DDMMYYYY formatted date into a JavaScript Date object
     * @param {string} dateString string to be parsed
     * @returns {Date} JavaScript Date
     */
    var parseDDMMYYYYToDate = function (dateString) {
        var day = Number(dateString.substring(0, 2));
        var monthIndex = Number(dateString.substring(2, 4)) - 1;
        var year = Number("".concat(dateString.substring(4, 8)));
        return format.parse({
            value: new Date(year, monthIndex, day),
            type: format.Type.DATE
        });
    };
    exports.parseDDMMYYYYToDate = parseDDMMYYYYToDate;
    /**
     * Parses a YYYYMMDD formatted date into a JavaScript Date object
     * @param {string} dateString string to be parsed
     * @returns {Date} JavaScript Date
     */
    var parseYYYYMMDDToDate = function (dateString) {
        var year = Number(dateString.substring(0, 4));
        var monthIndex = Number(dateString.substring(4, 6)) - 1;
        var day = Number(dateString.substring(6, 8));
        return format.parse({
            value: new Date(year, monthIndex, day),
            type: format.Type.DATE
        });
    };
    exports.parseYYYYMMDDToDate = parseYYYYMMDDToDate;
    var getTodayDateAsDD = function () {
        var today = new Date();
        return "0".concat(today.getDate()).slice(-2);
    };
    exports.getTodayDateAsDD = getTodayDateAsDD;
    var getTodayMonthAsMM = function () {
        var today = new Date();
        return "0".concat(today.getMonth() + 1).slice(-2);
    };
    exports.getTodayMonthAsMM = getTodayMonthAsMM;
});
