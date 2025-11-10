/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/Modal", "n/ui/widgets/toolkit/layout/GapSize", "n/ui/widgets/toolkit/Text", "n/ui/widgets/toolkit/Image", "n/ui/widgets/image/SystemIcon", "n/ui/widgets/toolkit/FormattedText", "n/ui/widgets/Decorator", "N/url", "../../lib/formatLib", "../../translator/translator", "../../const/translationKeys"], function (require, exports, tslib_1, StackPanel_1, Modal_1, GapSize_1, Text_1, Image_1, SystemIcon_1, FormattedText_1, Decorator_1, url, formatLib_1, translator_1, translationKeys_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.areObjectsDifferent = exports.formatCellValue = exports.createEditableColumnHeader = exports.buildSortOption = exports.redirectToRecord = exports.openRecordUrl = exports.openRecord = exports.showFieldLevelHelp = exports.formatUifDateToIso = void 0;
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    Modal_1 = tslib_1.__importDefault(Modal_1);
    GapSize_1 = tslib_1.__importDefault(GapSize_1);
    Text_1 = tslib_1.__importDefault(Text_1);
    Image_1 = tslib_1.__importDefault(Image_1);
    SystemIcon_1 = tslib_1.__importDefault(SystemIcon_1);
    FormattedText_1 = tslib_1.__importDefault(FormattedText_1);
    Decorator_1 = tslib_1.__importDefault(Decorator_1);
    url = tslib_1.__importStar(url);
    const formatUifDateToIso = (date) => {
        if (!date)
            return null;
        const day = `0${date.day}`.slice(-2);
        const month = `0${date.month + 1}`.slice(-2);
        return `${date.year}-${month}-${day}`;
    };
    exports.formatUifDateToIso = formatUifDateToIso;
    const showFieldLevelHelp = (target, helpMessage) => {
        const fieldLevelHelp = new Modal_1.default({
            owner: target,
            title: "Field Help",
            size: Modal_1.default.Size.SMALL,
            content: StackPanel_1.default.horizontal({
                automationId: "field-level-help-panel",
                outerGap: GapSize_1.default.LARGE,
                items: [new Text_1.default({ automationId: "field-level-help-text", text: helpMessage })]
            })
        });
        fieldLevelHelp.open({
            position: { target }
        });
    };
    exports.showFieldLevelHelp = showFieldLevelHelp;
    const openRecord = (recordType, recordId) => {
        if (recordId) {
            const recordUrl = url.resolveRecord({
                recordId,
                recordType
            });
            window.open(recordUrl, "_BLANK");
        }
        else {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.SPA_CHOOSE_AN_ENTRY_FIRST_ALERT_MSG));
        }
    };
    exports.openRecord = openRecord;
    const openRecordUrl = (recordId, recordUrl) => {
        if (recordId) {
            window.open(recordUrl, "_BLANK");
        }
        else {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.SPA_CHOOSE_AN_ENTRY_FIRST_ALERT_MSG));
        }
    };
    exports.openRecordUrl = openRecordUrl;
    const redirectToRecord = (recordType, recordId) => {
        const recordUrl = url.resolveRecord({
            recordId,
            recordType
        });
        window.open(recordUrl, "_SELF");
    };
    exports.redirectToRecord = redirectToRecord;
    const buildSortOption = (params) => {
        const sortColumn = params.currentDirections[0];
        let sortOptions = null;
        if (sortColumn) {
            sortOptions = {
                column: sortColumn.column.binding,
                direction: sortColumn.direction
            };
        }
        return sortOptions;
    };
    exports.buildSortOption = buildSortOption;
    function createEditableColumnHeader(label, automationId, isMandatory = false) {
        return StackPanel_1.default.horizontal({
            automationId: automationId,
            outerGap: StackPanel_1.default.GapSize.SMALL,
            itemGap: StackPanel_1.default.GapSize.SMALL,
            alignment: StackPanel_1.default.Alignment.CENTER,
            justification: StackPanel_1.default.Justification.CENTER,
            items: [
                new Text_1.default({
                    automationId: `${automationId}-text`,
                    text: label.toUpperCase(),
                    rootStyle: {
                        "font-size": "11px",
                        "font-weight": "600"
                    }
                }),
                new FormattedText_1.default({
                    automationId: `${automationId}-formatted-text`,
                    text: "*",
                    decorator: Decorator_1.default.font({ color: Decorator_1.default.Color.DANGER }),
                    visible: isMandatory
                }),
                new Image_1.default({
                    automationId: `${automationId}-image`,
                    image: SystemIcon_1.default.EDIT,
                    size: Image_1.default.Size.M
                })
            ]
        });
    }
    exports.createEditableColumnHeader = createEditableColumnHeader;
    const formatCellValue = (args, field, dataGrid) => {
        const cellValue = args.value || "0";
        const value = (0, formatLib_1.formatCurrencyValue)((0, formatLib_1.parseCurrencyValue)(cellValue));
        args.setValue(value);
        if (dataGrid.dataSource["_array"].length > 0) {
            dataGrid.dataSource["_array"][args.row.index][field] = value;
        }
    };
    exports.formatCellValue = formatCellValue;
    const areObjectsDifferent = (obj1, obj2) => {
        return JSON.stringify(obj1) !== JSON.stringify(obj2);
    };
    exports.areObjectsDifferent = areObjectsDifferent;
});
