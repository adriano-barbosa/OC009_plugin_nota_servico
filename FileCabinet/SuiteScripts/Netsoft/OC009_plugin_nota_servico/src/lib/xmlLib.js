/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.removeEmptySpacesBetweenTags = exports.removeLineBreaks = exports.padRight = exports.padLeft = void 0;
    /**
     * Returns a new string that right-aligns the characters in this instance by padding
     * them on the left with a specified Unicode character, for a specified total length
     * @param {string} value
     * @param {string} paddingChar
     * @param {string} totalWidth
     * @returns {string} value
     */
    function padLeft(value, paddingChar, totalWidth) {
        var str = value;
        while (str.length < totalWidth) {
            str = paddingChar + str;
        }
        return str;
    }
    exports.padLeft = padLeft;
    /**
     * Returns a new string that left-aligns the characters in this string by padding
     * them on the right with a specified Unicode character, for a specified total length
     * @param {string} value
     * @param {string} paddingChar
     * @param {string} totalWidth
     * @returns {string} value
     */
    function padRight(value, paddingChar, totalWidth) {
        var str = value;
        while (str.length < totalWidth) {
            str = str + paddingChar;
        }
        return str;
    }
    exports.padRight = padRight;
    /**
     * Remove all line breaks from a XML string content
     * @param xmlContent
     * @returns {string} xmlContent
     */
    function removeLineBreaks(xmlContent) {
        return xmlContent.replace(/(\r\n|\n|\r)/gm, "");
    }
    exports.removeLineBreaks = removeLineBreaks;
    /**
     * Remove all empty spaces between tags and in the beginning / ending inside a tag from a XML string content
     * Patterns: <tag> test one </tag> or </endTag1>  <StartTag2>
     * @param xmlContent
     * @returns {string} xmlContent
     */
    function removeEmptySpacesBetweenTags(xmlContent) {
        return xmlContent.replace(/>\s*/g, ">").replace(/\s*</g, "<");
    }
    exports.removeEmptySpacesBetweenTags = removeEmptySpacesBetweenTags;
});
