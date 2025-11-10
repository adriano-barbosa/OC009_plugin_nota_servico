/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "n/ui/commons/form/adaptor/ValueAdaptorFactory", "n/ui/compounds/app/Presenter", "n/ui/commons/form/Field", "n/ui/widgets/data/ArrayDataSource", "n/ui/widgets/image/SystemIcon", "n/ui/widgets/toolkit/Dropdown", "n/ui/widgets/toolkit/DateRange", "n/ui/widgets/data/LazyDataSource", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/Button", "n/ui/widgets/toolkit/Modal", "n/ui/widgets/toolkit/Text", "N/query", "../../services/spaServices", "../services/salesDiscountServices", "../../services/translationService", "../enum/events", "../../utils", "../../constants", "./InstallmentsGridPresenter", "../../../../const/translationKeys"], function (require, exports, tslib_1, ValueAdaptorFactory_1, Presenter_1, Field_1, ArrayDataSource_1, SystemIcon_1, Dropdown_1, DateRange_1, LazyDataSource_1, StackPanel_1, Button_1, Modal_1, Text_1, query, spaServices, salesDiscountServices, translationService, events_1, utils_1, constants_1, InstallmentsGridPresenter_1, translationKeys_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    ValueAdaptorFactory_1 = tslib_1.__importDefault(ValueAdaptorFactory_1);
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    Field_1 = tslib_1.__importDefault(Field_1);
    ArrayDataSource_1 = tslib_1.__importDefault(ArrayDataSource_1);
    SystemIcon_1 = tslib_1.__importDefault(SystemIcon_1);
    Dropdown_1 = tslib_1.__importDefault(Dropdown_1);
    DateRange_1 = tslib_1.__importDefault(DateRange_1);
    LazyDataSource_1 = tslib_1.__importDefault(LazyDataSource_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    Button_1 = tslib_1.__importDefault(Button_1);
    Modal_1 = tslib_1.__importDefault(Modal_1);
    Text_1 = tslib_1.__importDefault(Text_1);
    query = tslib_1.__importStar(query);
    spaServices = tslib_1.__importStar(spaServices);
    salesDiscountServices = tslib_1.__importStar(salesDiscountServices);
    translationService = tslib_1.__importStar(translationService);
    class FiltersPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.filtersPanel = null;
            this.subsidiary = null;
            this.subsidiaryField = null;
            this.dateRange = null;
            this.dateRangeField = null;
            this.selectedDateRange = null;
            this.customer = null;
            this.customerField = null;
            this.searchButton = null;
            this.currentSortOption = null;
            this.installmentsData = {
                total: 0,
                installments: []
            };
            this.isGridEdited = false;
            this.createFiltersPanel();
        }
        createFiltersPanel() {
            this.createSubsidiaryFilter();
            this.createDateRangeFilter();
            this.createCustomerFilter();
            this.createSearchButton();
            this.filtersPanel = StackPanel_1.default.horizontal({
                automationId: "filters-panel",
                items: [
                    StackPanel_1.default.vertical({
                        automationId: "vertical-panel-1",
                        items: [this.subsidiaryField, this.customerField, this.searchButton],
                        alignment: StackPanel_1.default.Alignment.START,
                        justification: StackPanel_1.default.Justification.START,
                        itemGap: StackPanel_1.default.GapSize.MEDIUM,
                        outerGap: StackPanel_1.default.GapSize.MEDIUM
                    }),
                    StackPanel_1.default.horizontal({
                        automationId: "horizontal-panel-1",
                        items: [this.dateRangeField],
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
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_SUBSIDIARY_LABEL),
                on: {
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: async (item) => {
                        if (item.reason === constants_1.REVERT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.subsidiary.select({ item: item.oldItem, reason: constants_1.REVERT_REASON });
                            return;
                        }
                        if (this.subsidiary.selectedItem) {
                            this.subsidiaryField.valid = true;
                        }
                        this.clearCustomers();
                        this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.CLEAR_INSTALLMENTS_GRID);
                    }
                }
            });
            this.subsidiaryField = new Field_1.default({
                automationId: "subsidiary-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.subsidiary),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_SUBSIDIARY_LABEL),
                control: this.subsidiary,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_SUBSIDIARY_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => { var _a, _b; return (0, utils_1.openRecord)(query.Type.SUBSIDIARY, (_b = (_a = this.subsidiary) === null || _a === void 0 ? void 0 : _a.selectedItem) === null || _b === void 0 ? void 0 : _b.id); }
                    }
                ]
            });
        }
        createDateRangeFilter() {
            this.dateRange = new DateRange_1.default({
                automationId: "date-range-filter",
                on: {
                    [DateRange_1.default.Event.RANGE_CHANGED]: async (item) => {
                        if (item.reason === constants_1.REVERT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.dateRange.setRange(item.oldRange, { reason: constants_1.REVERT_REASON });
                            return;
                        }
                        this.selectedDateRange = {
                            startDate: (0, utils_1.formatUifDateToIso)(item.currentRange.startDate),
                            endDate: (0, utils_1.formatUifDateToIso)(item.currentRange.endDate)
                        };
                        if (this.selectedDateRange.startDate && this.selectedDateRange.endDate) {
                            this.dateRangeField.valid = true;
                        }
                        this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.CLEAR_INSTALLMENTS_GRID);
                    }
                }
            });
            this.dateRangeField = new Field_1.default({
                valueAdaptor: ValueAdaptorFactory_1.default.dateRange(this.dateRange),
                validator: () => ({ valid: true }),
                automationId: "period-filter",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_PERIOD_LABEL),
                control: this.dateRange,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_PERIOD_HELP))
            });
        }
        createCustomerFilter() {
            this.customer = new Dropdown_1.default({
                allowEmpty: true,
                automationId: "customer-filter",
                dataSource: new ArrayDataSource_1.default([]),
                noDataMessage: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_DROPDOWN_NO_RECORD_TO_SHOW),
                valueMember: "id",
                displayMember: "name",
                filterable: true,
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_CUSTOMER_LABEL),
                picker: {
                    filter: (pickerDataSource, textBoxEntry) => {
                        return new LazyDataSource_1.default(async () => {
                            const customerName = textBoxEntry.replace(/%/g, "");
                            if (customerName.length >= constants_1.TypeAheadMinimunSize && this.subsidiary.selectedItem) {
                                return new ArrayDataSource_1.default(await spaServices.getCustomersBySubsidiaryAndName(this.subsidiary.selectedItem.id, textBoxEntry));
                            }
                            return pickerDataSource;
                        });
                    },
                    //@ts-ignore
                    debounce: 2000
                },
                on: {
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: async (item) => {
                        if (item.reason === constants_1.REVERT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.customer.select({ item: item.oldItem, reason: constants_1.REVERT_REASON });
                            return;
                        }
                        if (item.currentValue === constants_1.MoreRecordsId) {
                            this.clearSelectedCustomer();
                        }
                        this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.CLEAR_INSTALLMENTS_GRID);
                    }
                }
            });
            this.customerField = new Field_1.default({
                automationId: "customer-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.customer),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_CUSTOMER_LABEL),
                control: this.customer,
                mandatory: false,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_CUSTOMER_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => { var _a, _b; return (0, utils_1.openRecord)(query.Type.CUSTOMER, (_b = (_a = this.customer) === null || _a === void 0 ? void 0 : _a.selectedItem) === null || _b === void 0 ? void 0 : _b.id); }
                    }
                ]
            });
        }
        createSearchButton() {
            this.searchButton = new Button_1.default({
                automationId: "search-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_SEARCH_BUTTON),
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.PRIMARY
            });
            this.searchButton.action = () => {
                this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.CLEAR_PAGINATION_STATE);
                this.searchInstallments(0);
            };
        }
        async searchInstallments(page, sort, generalSearch = true) {
            var _a, _b, _c, _d, _e;
            this.searchButton.setEnabled(false);
            const hasValidFilters = Boolean(this.subsidiary.selectedItem && ((_a = this.selectedDateRange) === null || _a === void 0 ? void 0 : _a.startDate) && ((_b = this.selectedDateRange) === null || _b === void 0 ? void 0 : _b.endDate));
            if (!this.subsidiary.selectedItem) {
                this.subsidiaryField.valid = false;
                this.subsidiaryField.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_SUBSIDIARY_FILTER_INVALID);
            }
            if (!((_c = this.selectedDateRange) === null || _c === void 0 ? void 0 : _c.startDate) || !((_d = this.selectedDateRange) === null || _d === void 0 ? void 0 : _d.endDate)) {
                this.dateRangeField.valid = false;
                this.dateRangeField.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_PERIOD_FILTER_INVALID);
            }
            if (hasValidFilters) {
                try {
                    this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.SEARCH_STARTED);
                    if (page === 0 && generalSearch) {
                        sort = this.currentSortOption;
                    }
                    this.installmentsData = await salesDiscountServices.getInstallments({
                        page: page,
                        pageSize: InstallmentsGridPresenter_1.PAGE_SIZE,
                        subsidiaryId: this.subsidiary.selectedItem.id,
                        dateRange: this.selectedDateRange,
                        customerId: (_e = this.customer.selectedItem) === null || _e === void 0 ? void 0 : _e.id,
                        sort: sort
                    });
                }
                catch (e) {
                    console.log(e);
                }
                finally {
                    this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.SEARCH_FINISHED, this.installmentsData);
                    this.searchButton.setEnabled(true);
                }
            }
            else {
                this.searchButton.setEnabled(true);
            }
        }
        clearCustomers() {
            this.clearSelectedCustomer();
            this.customer.setDataSource(new ArrayDataSource_1.default([]));
        }
        clearSelectedCustomer() {
            this.customer.selectedItem = null;
        }
        setCurrentSortOption(sortOptions) {
            this.currentSortOption = sortOptions;
        }
        setGridEditedFlag(editedValue) {
            this.isGridEdited = editedValue;
        }
        fireEvent(eventName, eventData) {
            this._fireEvent(eventName, eventData);
        }
        async setSubsidiaries() {
            this.subsidiary.setLoaderVisible(true);
            this.subsidiary.setDataSource(new ArrayDataSource_1.default(await spaServices.getSubsidiaries()));
            this.subsidiary.setLoaderVisible(false);
        }
        async shouldResetValue() {
            if (this.isGridEdited) {
                const confirmLoseChanges = await this.displayModalLoseChangesDialogAsync();
                if (!confirmLoseChanges) {
                    return Promise.resolve(true);
                }
            }
            return Promise.resolve(false);
        }
        displayModalLoseChangesDialogAsync() {
            return new Promise((resolve) => {
                const confirmButton = new Button_1.default({
                    automationId: "confirm-button",
                    label: translationService.getTranslation(translationKeys_1.TranslationKeys.SALES_DISCOUNT_SPA_CONFIRMATION_MODAL_YES),
                    type: Button_1.default.Type.DEFAULT,
                    hierarchy: Button_1.default.Hierarchy.PRIMARY
                });
                const cancelButton = new Button_1.default({
                    automationId: "cancel-button",
                    label: translationService.getTranslation(translationKeys_1.TranslationKeys.SALES_DISCOUNT_SPA_CONFIRMATION_MODAL_NO),
                    type: Button_1.default.Type.DEFAULT,
                    hierarchy: Button_1.default.Hierarchy.SECONDARY
                });
                const modalConfirm = Modal_1.default.createConfirm({
                    owner: this.filtersPanel,
                    title: translationService.getTranslation(translationKeys_1.TranslationKeys.SALES_DISCOUNT_SPA_CONFIRMATION_MODAL_TITLE),
                    size: Modal_1.default.Size.SMALL,
                    content: new StackPanel_1.default({
                        automationId: "modal-lose-changes-panel",
                        outerGap: StackPanel_1.default.GapSize.LARGE,
                        items: [new Text_1.default(translationService.getTranslation(translationKeys_1.TranslationKeys.SALES_DISCOUNT_SPA_CONFIRMATION_MODAL_MSG))]
                    }),
                    on: {
                        [Modal_1.default.Event.CLOSED]: (arg) => {
                            if (arg.reason === Modal_1.default.CloseReason.CLOSE_BUTTON || arg.reason === Modal_1.default.CloseReason.ESCAPE)
                                resolve(false);
                        }
                    },
                    buttons: [confirmButton, cancelButton]
                });
                confirmButton.action = () => {
                    modalConfirm.close();
                    resolve(true);
                };
                cancelButton.action = () => {
                    modalConfirm.close();
                    resolve(false);
                };
                modalConfirm.open();
            });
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
