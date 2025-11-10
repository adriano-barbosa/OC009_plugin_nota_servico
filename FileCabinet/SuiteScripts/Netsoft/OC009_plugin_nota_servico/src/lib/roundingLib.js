/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./external/bignumber.js"], function (require, exports, bigNumberJs) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parsePercentStringToNumber = exports.roundEven = exports.roundOff = exports.round = exports.multiply = exports.divide = exports.minus = exports.sum = void 0;
    var ROUND_UP = bigNumberJs.BigNumber.ROUND_UP;
    var ROUND_OFF = bigNumberJs.BigNumber.ROUND_HALF_UP;
    var HALF_EVEN = bigNumberJs.BigNumber.ROUND_HALF_EVEN;
    /**
     * Sum a list of numbers
     * @param numbers A list of numbers
     * @returns The sum of all numbers inside the list
     */
    function sum() {
        var numbers = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            numbers[_i] = arguments[_i];
        }
        return numbers.reduce(function (previous, current) { return new bigNumberJs.sum(previous, current).toNumber(); }, 0);
    }
    exports.sum = sum;
    /**
     * Decrease two numbers
     * @param number Number to decrease
     * @param base Base to decrease
     * @returns Value of this number decreased by n
     */
    function minus(number, base) {
        if (!base) {
            base = 0;
        }
        var bigNumber = new bigNumberJs.BigNumber(number);
        return bigNumber.minus(base).toNumber();
    }
    exports.minus = minus;
    /**
     * Divide two numbers
     * @param number Number to Divide
     * @param base Base to divide
     * @returns Value of number divided by base
     */
    function divide(number, base) {
        if (base === 0) {
            return 0;
        }
        var bigNumber = new bigNumberJs.BigNumber(number);
        return bigNumber.dividedBy(base).toNumber();
    }
    exports.divide = divide;
    /**
     * Multiply two numbers
     * @param number Number to multiply
     * @param base Base to multiply
     * @returns Value of this number multiplied by n
     */
    function multiply(number, base) {
        var bigNumber = new bigNumberJs.BigNumber(number);
        return bigNumber.multipliedBy(base).toNumber();
    }
    exports.multiply = multiply;
    /**
     * Round number according to the Nexus preferences
     * Round number
     * @param number Number to round
     * @param decimalPrecision Decimal precision
     * @returns Number rounded according to the Nexus preferences
     * @returns Number rounded
     */
    function round(number, decimalPrecision) {
        if (decimalPrecision === void 0) { decimalPrecision = 2; }
        return new bigNumberJs.BigNumber(number).shiftedBy(decimalPrecision).decimalPlaces(0, ROUND_UP).shiftedBy(-decimalPrecision).toNumber();
    }
    exports.round = round;
    /**
     * Round off number
     * @param number Number to round
     * @param decimalPrecision Decimal precision
     * @returns Number rounded
     */
    function roundOff(number, decimalPrecision) {
        if (decimalPrecision === void 0) { decimalPrecision = 2; }
        return new bigNumberJs.BigNumber(number).shiftedBy(decimalPrecision).decimalPlaces(0, ROUND_OFF).shiftedBy(-decimalPrecision).toNumber();
    }
    exports.roundOff = roundOff;
    /**
     * Round even number
     * @param number Number to round
     * @param decimalPrecision Decimal precision
     * @returns Number rounded
     */
    function roundEven(number, decimalPrecision) {
        if (decimalPrecision === void 0) { decimalPrecision = 2; }
        return new bigNumberJs.BigNumber(number).shiftedBy(decimalPrecision).decimalPlaces(0, HALF_EVEN).shiftedBy(-decimalPrecision).toNumber();
    }
    exports.roundEven = roundEven;
    /**
     * Parses a percent string in format '9' or '9%' to a number
     * @param percentString
     * @returns Number percent parsed
     */
    function parsePercentStringToNumber(percentString) {
        if (!percentString)
            return 0;
        return Number(percentString.replace("%", ""));
    }
    exports.parsePercentStringToNumber = parsePercentStringToNumber;
});
