/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../../../../const/translationKeys", "../../utils", "../../constants", "n/ui/compounds/app/Presenter", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/ContentPanel", "n/ui/widgets/toolkit/Text", "n/ui/widgets/Decorator", "n/ui/commons/form/Field", "n/ui/commons/form/adaptor/ValueAdaptorFactory", "n/ui/widgets/toolkit/DatePicker", "n/ui/widgets/data/ArrayDataSource", "n/ui/widgets/image/SystemIcon", "n/ui/widgets/toolkit/Dropdown", "n/ui/widgets/toolkit/picker/ListBoxPicker", "../../services/translationService", "../../services/spaServices", "N/query", "../services/cnabServices", "../enum/events"], function (require, exports, tslib_1, translationKeys_1, utils_1, constants_1, Presenter_1, StackPanel_1, ContentPanel_1, Text_1, Decorator_1, Field_1, ValueAdaptorFactory_1, DatePicker_1, ArrayDataSource_1, SystemIcon_1, Dropdown_1, ListBoxPicker_1, translationService, spaServices, query, cnabServices, events_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    ContentPanel_1 = tslib_1.__importDefault(ContentPanel_1);
    Text_1 = tslib_1.__importDefault(Text_1);
    Decorator_1 = tslib_1.__importDefault(Decorator_1);
    Field_1 = tslib_1.__importDefault(Field_1);
    ValueAdaptorFactory_1 = tslib_1.__importDefault(ValueAdaptorFactory_1);
    DatePicker_1 = tslib_1.__importDefault(DatePicker_1);
    ArrayDataSource_1 = tslib_1.__importDefault(ArrayDataSource_1);
    SystemIcon_1 = tslib_1.__importDefault(SystemIcon_1);
    Dropdown_1 = tslib_1.__importDefault(Dropdown_1);
    ListBoxPicker_1 = tslib_1.__importDefault(ListBoxPicker_1);
    translationService = tslib_1.__importStar(translationService);
    spaServices = tslib_1.__importStar(spaServices);
    query = tslib_1.__importStar(query);
    cnabServices = tslib_1.__importStar(cnabServices);
    class PaymentInformationPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.mainPanel = null;
            this.paymentInformationPanel = null;
            this.scheduledDateOfPayment = null;
            this.scheduledDateOfPaymentField = null;
            this.payingSubsidiary = null;
            this.payingSubsidiaryField = null;
            this.payingBankInfo = null;
            this.payingBankInfoField = null;
            this.createScheduledDateOfPayment();
            this.createPayingSubsidiary();
            this.createPayingBankingInformation();
            this.paymentInformationPanel = StackPanel_1.default.horizontal({
                automationId: "payment-information-horizontal-panel",
                items: [this.payingSubsidiaryField, this.payingBankInfoField, this.scheduledDateOfPaymentField],
                alignment: StackPanel_1.default.Alignment.END,
                justification: StackPanel_1.default.Justification.START,
                itemGap: StackPanel_1.default.GapSize.MEDIUM,
                outerGap: StackPanel_1.default.GapSize.MEDIUM
            });
            const contentPanel = new ContentPanel_1.default({
                automationId: "payment-information-content-panel",
                content: new Text_1.default({
                    automationId: "payment-information-group-text",
                    text: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PAYMENT_INFORMATION_GROUP)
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
                automationId: "payment-information-main-panel",
                items: [contentPanel, this.paymentInformationPanel],
                rootStyle: {
                    "margin-left": "20px"
                }
            });
        }
        createScheduledDateOfPayment() {
            this.scheduledDateOfPayment = new DatePicker_1.default({
                automationId: "scheduled-date-of-payment"
            });
            this.scheduledDateOfPaymentField = new Field_1.default({
                valueAdaptor: ValueAdaptorFactory_1.default.datePicker(this.scheduledDateOfPayment),
                validator: () => ({ valid: true }),
                automationId: "scheduled-date-of-payment-field-view",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SCHEDULED_DATE_PAYT_FILTER_LABEL),
                control: this.scheduledDateOfPayment,
                mandatory: false,
                size: Field_1.default.Size.XLARGE,
                enabled: false,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SCHEDULED_DATE_PAYT_FILTER_HELP))
            });
        }
        createPayingSubsidiary() {
            this.payingSubsidiary = new Dropdown_1.default({
                allowEmpty: true,
                automationId: "paying-subsidiary",
                dataSource: new ArrayDataSource_1.default([]),
                noDataMessage: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_DROPDOWN_NO_RECORD_TO_SHOW),
                valueMember: "id",
                displayMember: "name",
                filterable: true,
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PAYING_SUBSIDIARY_FILTER_LABEL),
                picker: {
                    filterType: ListBoxPicker_1.default.FilterType.CONTAINS,
                    caseSensitive: false,
                    highlightItems: true
                },
                on: {
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: async () => {
                        if (this.payingSubsidiary.selectedItem) {
                            this.payingSubsidiary.valid = true;
                            this.setBankingInformationBySubsidiary();
                        }
                        else {
                            this.clearBankingInformation();
                        }
                        this.fireEvent(events_1.CNAB_EVENTS.UPDATE_FOOTER_CONTENT);
                    }
                }
            });
            this.payingSubsidiaryField = new Field_1.default({
                automationId: "paying-subsidiary-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.payingSubsidiary),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PAYING_SUBSIDIARY_FILTER_LABEL),
                control: this.payingSubsidiary,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                enabled: false,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PAYING_SUBSIDIARY_FILTER_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => { var _a, _b; return (0, utils_1.openRecord)(query.Type.SUBSIDIARY, (_b = (_a = this.payingSubsidiary) === null || _a === void 0 ? void 0 : _a.selectedItem) === null || _b === void 0 ? void 0 : _b.id); }
                    }
                ]
            });
        }
        clearSelectedBankingInformation() {
            this.payingBankInfo.selectedItem = null;
        }
        createPayingBankingInformation() {
            this.payingBankInfo = new Dropdown_1.default({
                allowEmpty: true,
                automationId: "paying-bank-info",
                dataSource: new ArrayDataSource_1.default([]),
                noDataMessage: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_DROPDOWN_NO_RECORD_TO_SHOW),
                valueMember: "id",
                displayMember: "name",
                filterable: true,
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PAYING_BANK_INFO_FILTER_LABEL),
                picker: {
                    filterType: ListBoxPicker_1.default.FilterType.CONTAINS,
                    caseSensitive: false,
                    highlightItems: true
                },
                on: {
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: () => {
                        this.fireEvent(events_1.CNAB_EVENTS.UPDATE_FOOTER_CONTENT);
                    }
                }
            });
            this.payingBankInfoField = new Field_1.default({
                automationId: "paying-bank-info-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.payingBankInfo),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PAYING_BANK_INFO_FILTER_LABEL),
                control: this.payingBankInfo,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                enabled: false,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PAYING_BANK_INFO_FILTER_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => { var _a, _b; return (0, utils_1.openRecord)(constants_1.BankingInformationTable, (_b = (_a = this.payingBankInfo) === null || _a === void 0 ? void 0 : _a.selectedItem) === null || _b === void 0 ? void 0 : _b.id); }
                    }
                ]
            });
        }
        async setSubsidiaries() {
            this.payingSubsidiary.setLoaderVisible(true);
            this.payingSubsidiary.setDataSource(new ArrayDataSource_1.default(await spaServices.getSubsidiaries()));
            this.payingSubsidiary.setLoaderVisible(false);
        }
        async setBankingInformationBySubsidiary() {
            this.clearSelectedBankingInformation();
            this.payingBankInfo.setLoaderVisible(true);
            this.payingBankInfo.setDataSource(new ArrayDataSource_1.default(await cnabServices.getBankingInformationBySubsidiaries([this.payingSubsidiary.selectedItem.id], constants_1.CnabStandard[240])));
            this.payingBankInfo.setLoaderVisible(false);
        }
        clearBankingInformation() {
            this.clearSelectedBankingInformation();
            this.payingBankInfo.setDataSource(new ArrayDataSource_1.default([]));
        }
        setPayingSubsidiary(payingSubsidiary) {
            if (!this.payingSubsidiary.selectedItem) {
                this.payingSubsidiary.selectedItem = payingSubsidiary;
            }
        }
        setPayingBankingInformation(payingBankInfo) {
            if (!this.payingBankInfo.selectedItem) {
                this.payingBankInfo.selectedItem = payingBankInfo;
            }
        }
        fireEvent(eventName, eventData) {
            this._fireEvent(eventName, eventData);
        }
        clearPaymentInformation() {
            this.payingBankInfo.selectedItem = null;
            this.payingSubsidiary.selectedItem = null;
            this.scheduledDateOfPayment.date = null;
        }
        render() {
            return this.mainPanel;
        }
        _onCreateView() {
            this.setSubsidiaries();
            return this.render();
        }
    }
    exports.default = PaymentInformationPresenter;
});
