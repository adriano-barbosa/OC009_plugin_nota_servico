/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
function sum() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    //@ts-ignore
    return numbers.reduce(function (previous, current) { return BigNumber.sum(previous, current).toNumber(); }, 0);
}
function minus(number, base) {
    if (!base) {
        base = 0;
    }
    //@ts-ignore
    var bigNumber = new BigNumber.BigNumber(number);
    return bigNumber.minus(base).toNumber();
}
function divide(number, base) {
    if (base === 0) {
        return 0;
    }
    //@ts-ignore
    var bigNumber = new BigNumber.BigNumber(number);
    return bigNumber.dividedBy(base).toNumber();
}
function multiply(number, base) {
    //@ts-ignore
    var bigNumber = new BigNumber.BigNumber(number);
    return bigNumber.multipliedBy(base).toNumber();
}
function roundOff(number, decimalPrecision) {
    if (decimalPrecision === void 0) { decimalPrecision = 2; }
    //@ts-ignore
    return new BigNumber.BigNumber(number).shiftedBy(decimalPrecision).decimalPlaces(0, BigNumber.ROUND_HALF_UP).shiftedBy(-decimalPrecision).toNumber();
}
