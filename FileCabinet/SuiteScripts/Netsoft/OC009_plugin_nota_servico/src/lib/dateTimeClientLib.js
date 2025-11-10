/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/format"], function (require, exports, format) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseDateTime = exports.getUserFormattedDateFromDate = exports.getUserFormattedDate = exports.getDaysDifference = exports.getSecondFromDate = exports.getMinuteFromDate = exports.getHourFromDate = exports.getDayFromDate = exports.getMonthFromDate = exports.getYearFromDate = exports.parseDate = exports.formatDate = void 0;
    var DAYS_IN_MILISECONDS = 1000 * 3600 * 24;
    /**
     * Formats the string date formatted as YYYY-MM-DD to the user format using N/format module
     * @param {string} date A date formatted as YYYY-MM-DD
     * @returns {number} A string date formatted as the user preference
     */
    function formatDate(date) {
        var year = getYearFromDate(date);
        var month = getMonthFromDate(date);
        var day = getDayFromDate(date);
        return format.format({
            value: new Date(year, month - 1, day),
            type: format.Type.DATE
        });
    }
    exports.formatDate = formatDate;
    /**
     * Parses the string date formatted as YYYY-MM-DD to the user format using N/format module
     * @param {string} date A date formatted as YYYY-MM-DD
     * @returns {Date} A date as the user preference
     */
    function parseDate(date) {
        var year = getYearFromDate(date);
        var month = getMonthFromDate(date);
        var day = getDayFromDate(date);
        return format.parse({
            value: new Date(year, month - 1, day),
            type: format.Type.DATE
        });
    }
    exports.parseDate = parseDate;
    /**
     * Gets the year from a date formatted as YYYY-MM-DD
     * @param {string} date A date formatted as YYYY-MM-DD
     * @returns {number} Year from date
     */
    function getYearFromDate(date) {
        return Number(date.split("-")[0]);
    }
    exports.getYearFromDate = getYearFromDate;
    /**
     * Gets the month from a date formatted as YYYY-MM-DD
     * @param {string} date A date formatted as YYYY-MM-DD
     * @returns {number} Month from date
     */
    function getMonthFromDate(date) {
        return Number(date.split("-")[1]);
    }
    exports.getMonthFromDate = getMonthFromDate;
    /**
     * Gets the day from a date formatted as YYYY-MM-DDTHH24:MI:SS
     * @param {string} date A date formatted as YYYY-MM-DDTHH24:MI:SS
     * @returns {number} Day from date
     */
    function getDayFromDate(date) {
        var dateOnly = date.split("T")[0];
        return Number(dateOnly.split("-")[2]);
    }
    exports.getDayFromDate = getDayFromDate;
    /**
     * Gets the hour from a date formatted as YYYY-MM-DDTHH24:MI:SS
     * @param {string} date A date formatted as YYYY-MM-DDTHH24:MI:SS
     * @returns {number} Hour from date
     */
    function getHourFromDate(date) {
        var time = date.split("T")[1];
        return Number(time.split(":")[0]);
    }
    exports.getHourFromDate = getHourFromDate;
    /**
     * Gets the minute from a date formatted as YYYY-MM-DDTHH24:MI:SS
     * @param {string} date A date formatted as YYYY-MM-DDTHH24:MI:SS
     * @returns {number} Date from date
     */
    function getMinuteFromDate(date) {
        var time = date.split("T")[1];
        return Number(time.split(":")[1]);
    }
    exports.getMinuteFromDate = getMinuteFromDate;
    /**
     * Gets the seconds from a date formatted as YYYY-MM-DD
     * @param {string} date A date formatted as YYYY-MM-DD
     * @returns {number} Seconds from date
     */
    function getSecondFromDate(date) {
        var time = date.split("T")[1];
        return Number(time.split(":")[2]);
    }
    exports.getSecondFromDate = getSecondFromDate;
    /**
     * Get the difference in days between two Dates
     * @param {data} date1 The first date
     * @param {data} date2 The second date
     * @returns {number} Difference in days
     */
    function getDaysDifference(date1, date2) {
        var timeDifference = formatDateToMs(date1) - formatDateToMs(date2);
        var daysDifference = timeDifference / DAYS_IN_MILISECONDS;
        return daysDifference > 0 ? daysDifference : 0;
    }
    exports.getDaysDifference = getDaysDifference;
    function formatDateToMs(date) {
        var time = date.getTime();
        return time - (time % DAYS_IN_MILISECONDS);
    }
    /**
     * Gets date string input and outputs a date formatted as in the user's preferences
     * @param {string} date Date string formatted as YYYY-M-D
     * @returns {string} Formatted date
     */
    var getUserFormattedDate = function (date) {
        var year = getYearFromDate(date);
        var month = getMonthFromDate(date);
        var day = getDayFromDate(date);
        var dateObject = new Date(year, month - 1, day);
        return format.format({ value: dateObject, type: format.Type.DATE });
    };
    exports.getUserFormattedDate = getUserFormattedDate;
    /**
     * Gets date type Date input and outputs a string date formatted as in the user's preferences
     * @param {Date} date data in Date type
     * @returns {string} Formatted date
     */
    var getUserFormattedDateFromDate = function (date) {
        return format.format({ value: date, type: format.Type.DATE });
    };
    exports.getUserFormattedDateFromDate = getUserFormattedDateFromDate;
    /**
     * Gets date time string input and outputs a date formatted as in the user's preferences
     * @param {string} date Date string formatted as YYYY-MM-DDTHH24:MI:SS
     * @returns {string} Formatted datetime
     */
    var parseDateTime = function (date) {
        if (!date)
            return null;
        var year = getYearFromDate(date);
        var month = getMonthFromDate(date);
        var day = getDayFromDate(date);
        var hour = getHourFromDate(date);
        var minute = getMinuteFromDate(date);
        var second = getSecondFromDate(date);
        var dateObject = new Date(year, month - 1, day, hour, minute, second);
        var formatted = format.parse({ value: dateObject, type: format.Type.DATETIME });
        return formatted;
    };
    exports.parseDateTime = parseDateTime;
});
