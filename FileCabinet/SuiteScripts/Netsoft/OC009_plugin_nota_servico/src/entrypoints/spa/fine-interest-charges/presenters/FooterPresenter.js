/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../../../../const/translationKeys", "../../../../lib/formatLib", "../enum/events", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/Button", "n/ui/widgets/toolkit/Heading", "n/ui/compounds/app/Presenter", "../../services/translationService"], function (require, exports, tslib_1, translationKeys_1, formatLib_1, events_1, StackPanel_1, Button_1, Heading_1, Presenter_1, translationService) {
    Object.defineProperty(exports, "__esModule", { value: true });
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    Button_1 = tslib_1.__importDefault(Button_1);
    Heading_1 = tslib_1.__importDefault(Heading_1);
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    translationService = tslib_1.__importStar(translationService);
    class FooterPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.footerPanel = null;
            this.summaryTotals = null;
            this.generateButton = null;
            this.createFooterPanel();
        }
        createFooterPanel() {
            this.summaryTotals = new Heading_1.default({
                automationId: "total-text",
                content: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_TOTAL_SUMMARY, ["0"]),
                type: Heading_1.default.Type.SMALL_HEADING
            });
            this.generateButton = new Button_1.default({
                automationId: "apply-charges-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_APPLY_CHARGES_BUTTON),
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
                        items: [this.summaryTotals, this.generateButton]
                    })
                ],
                alignment: StackPanel_1.default.Alignment.CENTER,
                justification: StackPanel_1.default.Justification.START,
                itemGap: StackPanel_1.default.GapSize.SMALL,
                outerGap: StackPanel_1.default.GapSize.SMALL,
                rootStyle: {
                    "margin-left": "20px",
                    "margin-bottom": "40px"
                }
            });
            this.generateButton.action = () => this.createFinanceCharge();
        }
        createFinanceCharge() {
            this._fireEvent(events_1.FINANCE_CHARGE_EVENTS.CREATE_FINANCE_CHARGES);
        }
        updateTotal(total) {
            this.generateButton.setEnabled(total > 0);
            this.summaryTotals.setContent(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_TOTAL_SUMMARY, [(0, formatLib_1.formatCurrencyValue)(total)]));
        }
        render() {
            return this.footerPanel;
        }
        _onCreateView() {
            return this.render();
        }
    }
    exports.default = FooterPresenter;
});
