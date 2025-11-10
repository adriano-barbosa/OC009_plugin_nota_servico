/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../../../../const/translationKeys", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/Button", "n/ui/widgets/tooltip/Tooltip", "n/ui/compounds/app/Presenter", "../enum/events", "../../services/translationService", "../services/cnabServices", "n/ui/widgets/toolkit/BannerMessage"], function (require, exports, tslib_1, translationKeys_1, StackPanel_1, Button_1, Tooltip_1, Presenter_1, events_1, translationService, cnabServices, BannerMessage_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    Button_1 = tslib_1.__importDefault(Button_1);
    Tooltip_1 = tslib_1.__importDefault(Tooltip_1);
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    translationService = tslib_1.__importStar(translationService);
    cnabServices = tslib_1.__importStar(cnabServices);
    BannerMessage_1 = tslib_1.__importDefault(BannerMessage_1);
    class FooterPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.footerPanel = null;
            this.generateButton = null;
            this.currentCnabStandard = "";
            this.selectedBankInfo = { name: "", id: null };
            this.createFooterPanel();
        }
        createFooterPanel() {
            this.generateButton = new Button_1.default({
                automationId: "generate-file-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_GENERATE_FILE_BUTTON),
                enabled: false,
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.PRIMARY,
                rootStyle: {
                    "margin-left": "0px"
                }
            });
            this.footerPanel = StackPanel_1.default.horizontal({
                automationId: "footer-panel",
                items: [
                    StackPanel_1.default.vertical({
                        automationId: "vertical-panel",
                        items: [this.generateButton],
                        alignment: StackPanel_1.default.Alignment.START,
                        justification: StackPanel_1.default.Justification.START,
                        itemGap: StackPanel_1.default.GapSize.MEDIUM,
                        outerGap: StackPanel_1.default.GapSize.MEDIUM
                    })
                ],
                rootStyle: {
                    "margin-left": "10px",
                    "margin-bottom": "40px"
                }
            });
            this.generateButton.action = () => this.generateFile();
        }
        generateFile() {
            this.fireEvent(events_1.CNAB_EVENTS.GENERATE_FILE);
        }
        updateFooterContent(updateFooterData) {
            this.currentCnabStandard = updateFooterData.currentCnabStandard;
            this.selectedBankInfo = updateFooterData.bankingInfo;
            if (updateFooterData.hasInvalidDueDates) {
                this.generateButton.tooltip = new Tooltip_1.default({
                    automationId: "invalid-due-date",
                    content: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_INCORRECT_DATES_TOOLTIP)
                });
            }
            else {
                this.generateButton.tooltip = null;
            }
        }
        async getDeliveryLayout() {
            return await cnabServices.getDeliveryLayoutByBankInfoAndCnabStandard(this.currentCnabStandard, Number(this.selectedBankInfo.id));
        }
        createMissingLayoutErrorMessage() {
            var _a, _b;
            this.fireEvent(events_1.CNAB_EVENTS.CREATE_BANNER_MESSAGE, {
                title: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_MISSING_LAYOUT_BANNER_TITLE, [this.selectedBankInfo.name]),
                content: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_MISSING_LAYOUT_BANNER_MSG, [
                    (_a = this.selectedBankInfo) === null || _a === void 0 ? void 0 : _a.name,
                    this.formatCnabStandardName(),
                    (_b = this.selectedBankInfo) === null || _b === void 0 ? void 0 : _b.name
                ]),
                type: BannerMessage_1.default.Type.ERROR
            });
        }
        formatCnabStandardName() {
            return this.currentCnabStandard.replace("_", " ");
        }
        render() {
            return this.footerPanel;
        }
        fireEvent(eventName, eventData) {
            this._fireEvent(eventName, eventData);
        }
        _onCreateView() {
            return this.render();
        }
    }
    exports.default = FooterPresenter;
});
