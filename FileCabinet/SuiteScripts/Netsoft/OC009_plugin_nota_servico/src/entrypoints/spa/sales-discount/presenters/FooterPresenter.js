/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../../../../const/translationKeys", "../../../../lib/formatLib", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/Button", "n/ui/widgets/toolkit/Heading", "n/ui/compounds/app/Presenter", "../../services/translationService", "../../../../lib/roundingLib", "../enum/events"], function (require, exports, tslib_1, translationKeys_1, formatLib_1, StackPanel_1, Button_1, Heading_1, Presenter_1, translationService, roundingLib_1, events_1) {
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
            this.applyDiscountsButton = null;
            this.createFooterPanel();
        }
        createFooterPanel() {
            this.summaryTotals = new Heading_1.default({
                automationId: "total-text",
                content: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_DISCOUNT_TOTAL, [(0, formatLib_1.formatCurrencyValue)(0)]),
                type: Heading_1.default.Type.SMALL_HEADING
            });
            this.applyDiscountsButton = new Button_1.default({
                automationId: "apply-discounts",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_APPLY_BUTTON),
                enabled: false,
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.PRIMARY,
                rootStyle: {
                    "margin-left": "0px"
                }
            });
            this.footerPanel = StackPanel_1.default.vertical({
                items: [
                    StackPanel_1.default.horizontal({
                        items: [this.summaryTotals]
                    }),
                    StackPanel_1.default.horizontal({
                        items: [this.applyDiscountsButton]
                    })
                ],
                rootStyle: {
                    "margin-left": "20px",
                    "margin-bottom": "40px"
                }
            });
            this.applyDiscountsButton.action = () => this.applyDiscounts();
        }
        applyDiscounts() {
            this._fireEvent(events_1.SALES_DISCOUNT_EVENTS.APPLY_DISCOUNTS);
        }
        updateTotal(installments) {
            const selectedInstallments = installments.filter((installment) => installment.selection);
            const total = selectedInstallments.reduce((previous, current) => (0, roundingLib_1.sum)(previous, (0, formatLib_1.parseCurrencyValue)(current.discount || 0)), 0);
            this.applyDiscountsButton.setEnabled(selectedInstallments.length > 0 && selectedInstallments.every((installment) => installment.discount));
            this.summaryTotals.setContent(translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_DISCOUNT_TOTAL, [(0, formatLib_1.formatCurrencyValue)(total)]));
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
