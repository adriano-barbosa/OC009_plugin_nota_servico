/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "n/ui/compounds/app/Presenter", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/Button", "n/ui/widgets/toolkit/TextArea", "n/ui/commons/form/Field", "n/ui/widgets/toolkit/ContentPanel", "n/ui/widgets/toolkit/Text", "n/ui/widgets/Decorator", "../../services/translationService", "../../utils", "../../../../const/translationKeys", "../enum/events", "n/ui/commons/form/adaptor/ValueAdaptorFactory"], function (require, exports, tslib_1, Presenter_1, StackPanel_1, Button_1, TextArea_1, Field_1, ContentPanel_1, Text_1, Decorator_1, translationService, utils_1, translationKeys_1, events_1, ValueAdaptorFactory_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.JUSTIFICATION_SIZE = void 0;
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    Button_1 = tslib_1.__importDefault(Button_1);
    TextArea_1 = tslib_1.__importDefault(TextArea_1);
    Field_1 = tslib_1.__importDefault(Field_1);
    ContentPanel_1 = tslib_1.__importDefault(ContentPanel_1);
    Text_1 = tslib_1.__importDefault(Text_1);
    Decorator_1 = tslib_1.__importDefault(Decorator_1);
    translationService = tslib_1.__importStar(translationService);
    ValueAdaptorFactory_1 = tslib_1.__importDefault(ValueAdaptorFactory_1);
    exports.JUSTIFICATION_SIZE = {
        MINIMUM: 15,
        MAXIMUM: 255
    };
    class JustificationPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.mainPanel = null;
            this.justifySelectedButton = null;
            this.justificationTextArea = null;
            this.justificationField = null;
            this.justificationPanel = null;
            this.createJustificationFields();
            this.createJustificationButton();
            this.justificationPanel = StackPanel_1.default.horizontal({
                automationId: "justification-horizontal-panel",
                items: [this.justificationField, this.justifySelectedButton],
                alignment: StackPanel_1.default.Alignment.END,
                justification: StackPanel_1.default.Justification.START,
                itemGap: StackPanel_1.default.GapSize.MEDIUM,
                outerGap: StackPanel_1.default.GapSize.MEDIUM
            });
            const contentPanel = new ContentPanel_1.default({
                automationId: "justification-content-panel",
                content: new Text_1.default({
                    automationId: "justification-group-text",
                    text: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_JUSTIFICATION_GROUP)
                }),
                outerGap: ContentPanel_1.default.GapSize.MEDIUM,
                decorator: Decorator_1.default.custom({
                    font: {
                        weight: Decorator_1.default.FontWeight.BOLD,
                        color: Decorator_1.default.Color.THEMED
                    },
                    background: {
                        color: Decorator_1.default.Color.THEMED
                    }
                }),
                rootStyle: {
                    "margin-right": "10px"
                }
            });
            this.mainPanel = StackPanel_1.default.vertical({
                automationId: "justification-main-panel",
                items: [contentPanel, this.justificationPanel],
                rootStyle: {
                    "margin-left": "10px"
                }
            });
        }
        createJustificationFields() {
            this.justificationTextArea = new TextArea_1.default({
                automationId: "justification-text-area",
                maxLength: exports.JUSTIFICATION_SIZE.MAXIMUM,
                maxLengthIndicator: true,
                columnCount: 200,
                rowCount: 3,
                //@ts-ignore
                resizeDirection: TextArea_1.default.ResizeDirection.VERTICAL
            });
            this.justificationField = new Field_1.default({
                automationId: "justification-field-text-area",
                valueAdaptor: ValueAdaptorFactory_1.default.textArea(this.justificationTextArea),
                validator: (justification) => {
                    const justificationTextLength = justification === null || justification === void 0 ? void 0 : justification.length;
                    if (!justificationTextLength || justificationTextLength < exports.JUSTIFICATION_SIZE.MINIMUM) {
                        this.setJustifySelectedButtonEnabled(false);
                        return {
                            valid: false,
                            message: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_INVALID_JUSTIFICATION)
                        };
                    }
                    else {
                        this.setJustifySelectedButtonEnabled(true);
                        return { valid: true };
                    }
                },
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_JUSTIFICATION_LABEL),
                control: this.justificationTextArea,
                size: Field_1.default.Size.XXLARGE,
                offset: false,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_JUSTIFICATION_HELP))
            });
        }
        createJustificationButton() {
            this.justifySelectedButton = new Button_1.default({
                automationId: "justify-selected-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_APPLY_SELECTED_BUTTON),
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.PRIMARY,
                enabled: false
            });
            this.justifySelectedButton.action = () => this.handleJustificationButton();
        }
        validateJustificationText() {
            var _a;
            const justificationTextLength = (_a = this.justificationTextArea.text) === null || _a === void 0 ? void 0 : _a.length;
            if (!this.justificationTextArea.text || justificationTextLength < exports.JUSTIFICATION_SIZE.MINIMUM) {
                this.justificationField.valid = false;
                this.justificationField.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_INVALID_JUSTIFICATION);
                this.setJustifySelectedButtonEnabled(false);
                return false;
            }
            else {
                this.justificationField.valid = true;
                this.setJustifySelectedButtonEnabled(true);
                return true;
            }
        }
        handleJustificationButton() {
            const isValidJustification = this.validateJustificationText();
            if (isValidJustification) {
                this._fireEvent(events_1.EDOC_NUMBER_VOIDING_EVENTS.SET_JUSTIFICATION, this.justificationTextArea.text);
            }
        }
        setJustifySelectedButtonEnabled(hasSelectedLine) {
            var _a;
            this.justifySelectedButton.setEnabled(hasSelectedLine && ((_a = this.justificationTextArea.text) === null || _a === void 0 ? void 0 : _a.length) >= exports.JUSTIFICATION_SIZE.MINIMUM);
        }
        render() {
            return this.mainPanel;
        }
        _onCreateView() {
            return this.render();
        }
    }
    exports.default = JustificationPresenter;
});
