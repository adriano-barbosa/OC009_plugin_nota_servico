/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "n/ui/compounds/app/Presenter", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/Dropdown", "n/ui/commons/form/Field", "n/ui/widgets/data/ArrayDataSource", "n/ui/widgets/toolkit/picker/ListBoxPicker", "n/ui/widgets/image/SystemIcon", "n/ui/widgets/toolkit/Text", "n/ui/widgets/toolkit/DateRange", "n/ui/classes/Date", "n/ui/widgets/toolkit/Button", "../../../../const/translationKeys", "../../utils", "../enum/events", "../../services/translationService", "../../services/spaServices", "../services/eDocumentSeriesVoidingServices", "N/query", "n/ui/commons/form/adaptor/ValueAdaptorFactory"], function (require, exports, tslib_1, Presenter_1, StackPanel_1, Dropdown_1, Field_1, ArrayDataSource_1, ListBoxPicker_1, SystemIcon_1, Text_1, DateRange_1, Date_1, Button_1, translationKeys_1, utils_1, events_1, translationService, spaServices, eDocumentSeriesVoidingServices, query, ValueAdaptorFactory_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    Dropdown_1 = tslib_1.__importDefault(Dropdown_1);
    Field_1 = tslib_1.__importDefault(Field_1);
    ArrayDataSource_1 = tslib_1.__importDefault(ArrayDataSource_1);
    ListBoxPicker_1 = tslib_1.__importDefault(ListBoxPicker_1);
    SystemIcon_1 = tslib_1.__importDefault(SystemIcon_1);
    Text_1 = tslib_1.__importDefault(Text_1);
    DateRange_1 = tslib_1.__importDefault(DateRange_1);
    Date_1 = tslib_1.__importDefault(Date_1);
    Button_1 = tslib_1.__importDefault(Button_1);
    translationService = tslib_1.__importStar(translationService);
    spaServices = tslib_1.__importStar(spaServices);
    eDocumentSeriesVoidingServices = tslib_1.__importStar(eDocumentSeriesVoidingServices);
    query = tslib_1.__importStar(query);
    ValueAdaptorFactory_1 = tslib_1.__importDefault(ValueAdaptorFactory_1);
    class FiltersPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.filtersPanel = null;
            this.subsidiary = null;
            this.subsidiaryField = null;
            this.subsidiaryFederalTaxRegistration = null;
            this.subsidiaryFederalTaxRegistrationField = null;
            this.series = null;
            this.seriesField = null;
            this.dateRange = null;
            this.dateRangeField = null;
            this.selectedDateRange = null;
            this.searchButton = null;
            this.eDocNumbers = {
                total: 0,
                numbers: []
            };
            this.createFiltersPanel();
        }
        createFiltersPanel() {
            this.createSubsidiaryFilter();
            this.createSeriesFilter();
            this.createSubsidiaryFederalTaxRegistration();
            this.createDateRangeFilter();
            this.createSearchButton();
            this.filtersPanel = StackPanel_1.default.horizontal({
                automationId: "filters-panel",
                items: [
                    StackPanel_1.default.vertical({
                        automationId: "vertical-panel-1",
                        items: [this.subsidiaryField, this.subsidiaryFederalTaxRegistrationField, this.searchButton],
                        alignment: StackPanel_1.default.Alignment.START,
                        justification: StackPanel_1.default.Justification.START,
                        itemGap: StackPanel_1.default.GapSize.MEDIUM,
                        outerGap: StackPanel_1.default.GapSize.MEDIUM
                    }),
                    StackPanel_1.default.vertical({
                        automationId: "vertical-panel-2",
                        items: [this.seriesField, this.dateRangeField],
                        alignment: StackPanel_1.default.Alignment.START,
                        justification: StackPanel_1.default.Justification.START,
                        itemGap: StackPanel_1.default.GapSize.MEDIUM,
                        outerGap: StackPanel_1.default.GapSize.MEDIUM
                    })
                ],
                rootStyle: {
                    "margin-left": "10px"
                }
            });
        }
        createSubsidiaryFilter() {
            this.subsidiary = new Dropdown_1.default({
                allowEmpty: true,
                automationId: "subsidiary-filter",
                dataSource: new ArrayDataSource_1.default([]),
                noDataMessage: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_DROPDOWN_NO_RECORD_TO_SHOW),
                valueMember: "id",
                displayMember: "name",
                filterable: true,
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_SUBSIDIARY_FILTER_LABEL),
                picker: {
                    filterType: ListBoxPicker_1.default.FilterType.CONTAINS,
                    caseSensitive: false,
                    highlightItems: true
                },
                on: {
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: (item) => {
                        if (this.subsidiary.selectedItem) {
                            this.setEDocumentSeries();
                            this.subsidiaryField.valid = true;
                            this.subsidiaryFederalTaxRegistration.setText(item.currentItem.federalTaxRegistration || "");
                        }
                        else {
                            this.subsidiaryFederalTaxRegistration.setText("");
                            this.clearSelectedEDocumentSeries();
                        }
                        this.fireEvent(events_1.EDOC_NUMBER_VOIDING_EVENTS.CLEAR_NUMBERS_GRID);
                    }
                }
            });
            this.subsidiaryField = new Field_1.default({
                automationId: "subsidiary-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.subsidiary),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_SUBSIDIARY_FILTER_LABEL),
                control: this.subsidiary,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_SUBSIDIARY_FILTER_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => { var _a; return (0, utils_1.openRecord)(query.Type.SUBSIDIARY, (_a = this.subsidiary.selectedItem) === null || _a === void 0 ? void 0 : _a.id); }
                    }
                ]
            });
        }
        createSeriesFilter() {
            this.series = new Dropdown_1.default({
                allowEmpty: true,
                automationId: "series-filter",
                dataSource: new ArrayDataSource_1.default([]),
                noDataMessage: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_DROPDOWN_NO_RECORD_TO_SHOW),
                valueMember: "id",
                displayMember: "name",
                filterable: true,
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_SERIES_FILTER_LABEL),
                picker: {
                    filterType: ListBoxPicker_1.default.FilterType.CONTAINS,
                    caseSensitive: false,
                    highlightItems: true
                },
                on: {
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: (item) => {
                        if (item === null || item === void 0 ? void 0 : item.currentItem) {
                            this.seriesField.valid = true;
                        }
                        this.fireEvent(events_1.EDOC_NUMBER_VOIDING_EVENTS.CLEAR_NUMBERS_GRID);
                    }
                }
            });
            this.seriesField = new Field_1.default({
                automationId: "series-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.series),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_SERIES_FILTER_LABEL),
                control: this.series,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_SERIES_FILTER_HELP))
            });
        }
        createSubsidiaryFederalTaxRegistration() {
            this.subsidiaryFederalTaxRegistration = new Text_1.default({
                automationId: "subsidiary-federal-tax-registration-text",
                text: ""
            });
            this.subsidiaryFederalTaxRegistrationField = new Field_1.default({
                automationId: "subsidiary-federal-tax-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.text(this.subsidiaryFederalTaxRegistration),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_SUBSIDIARY_FEDERAL_TAX_REGISTRATION_LABEL),
                control: this.subsidiaryFederalTaxRegistration,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_SUBSIDIARY_FEDERAL_TAX_REGISTRATION_HELP))
            });
        }
        createDateRangeFilter() {
            this.dateRange = new DateRange_1.default({
                automationId: "period-filter",
                startOptions: {
                    endDate: Date_1.default.now()
                },
                endOptions: {
                    endDate: Date_1.default.now()
                },
                on: {
                    [DateRange_1.default.Event.RANGE_CHANGED]: (item) => {
                        this.selectedDateRange = {
                            startDate: (0, utils_1.formatUifDateToIso)(item.currentRange.startDate),
                            endDate: (0, utils_1.formatUifDateToIso)(item.currentRange.endDate)
                        };
                        if (this.selectedDateRange.startDate && this.selectedDateRange.endDate) {
                            const today = Date_1.default.now();
                            this.dateRangeField.valid = true;
                            if (today.before(item.currentRange.startDate) || today.before(item.currentRange.endDate)) {
                                this.dateRangeField.valid = false;
                                this.dateRangeField.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_PERIOD_FILTER_INVALID);
                            }
                        }
                        this.fireEvent(events_1.EDOC_NUMBER_VOIDING_EVENTS.CLEAR_NUMBERS_GRID);
                    }
                }
            });
            this.dateRangeField = new Field_1.default({
                automationId: "date-range-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.dateRange(this.dateRange),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_PERIOD_LABEL),
                control: this.dateRange,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_PERIOD_HELP))
            });
        }
        createSearchButton() {
            this.searchButton = new Button_1.default({
                automationId: "search-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_SEARCH_BUTTON),
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.PRIMARY
            });
            this.searchButton.action = () => {
                this.searchNumbers();
            };
        }
        async setSubsidiaries() {
            this.subsidiary.setLoaderVisible(true);
            this.subsidiary.setDataSource(new ArrayDataSource_1.default(await spaServices.getSubsidiaries()));
            this.subsidiary.setLoaderVisible(false);
        }
        fireEvent(eventName, eventData) {
            this._fireEvent(eventName, eventData);
        }
        async searchNumbers() {
            var _a, _b;
            this.eDocNumbers = {
                total: 0,
                numbers: []
            };
            const hasValidFilters = !!this.subsidiary.selectedItem &&
                !!this.series.selectedItem &&
                !!this.selectedDateRange &&
                !!this.selectedDateRange.startDate &&
                !!this.selectedDateRange.endDate &&
                !!this.dateRange.valid;
            if (!this.subsidiary.selectedItem) {
                this.subsidiaryField.valid = false;
                this.subsidiaryField.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_SUBSIDIARY_FILTER_INVALID_VALUE);
            }
            if (!this.series.selectedItem) {
                this.seriesField.valid = false;
                this.seriesField.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_SERIES_FILTER_INVALID_VALUE);
            }
            if (!((_a = this.selectedDateRange) === null || _a === void 0 ? void 0 : _a.startDate) || !((_b = this.selectedDateRange) === null || _b === void 0 ? void 0 : _b.endDate)) {
                this.dateRangeField.valid = false;
                this.dateRangeField.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_PERIOD_FILTER_INVALID_VALUE);
            }
            if (hasValidFilters) {
                this.searchButton.setEnabled(false);
                this.fireEvent(events_1.EDOC_NUMBER_VOIDING_EVENTS.SEARCH_STARTED);
                try {
                    this.eDocNumbers = await eDocumentSeriesVoidingServices.searchEDocNumbersToVoid({
                        subsidiary: this.subsidiary.selectedItem.id,
                        eDocumentSeries: this.series.selectedItem.name,
                        dateRange: this.selectedDateRange
                    });
                }
                catch (e) {
                    console.log(e);
                }
                finally {
                    this.fireEvent(events_1.EDOC_NUMBER_VOIDING_EVENTS.SEARCH_FINISHED, this.eDocNumbers);
                    this.searchButton.setEnabled(true);
                }
            }
        }
        async setEDocumentSeries() {
            this.clearSelectedEDocumentSeries();
            this.series.setLoaderVisible(true);
            this.series.setDataSource(new ArrayDataSource_1.default(await eDocumentSeriesVoidingServices.getEDocumentSeriesBySubsidiary(this.subsidiary.selectedItem.id)));
            this.series.setLoaderVisible(false);
        }
        clearSelectedEDocumentSeries() {
            this.series.selectedItem = null;
        }
        render() {
            return this.filtersPanel;
        }
        _onCreateView() {
            this.setSubsidiaries();
            return this.render();
        }
    }
    exports.default = FiltersPresenter;
});
