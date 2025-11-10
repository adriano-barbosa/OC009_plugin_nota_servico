/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../../../../const/translationKeys", "../enum/events", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/Dropdown", "n/ui/commons/form/Field", "n/ui/widgets/toolkit/DateRange", "n/ui/widgets/toolkit/Button", "n/ui/widgets/data/ArrayDataSource", "n/ui/widgets/data/LazyDataSource", "../../services/spaServices", "./InstallmentsGridPresenter", "../../types", "../../utils", "n/ui/compounds/app/Presenter", "n/ui/widgets/image/SystemIcon", "N/query", "../../services/translationService", "../../constants", "../services/financeChargeServices", "n/ui/commons/form/adaptor/ValueAdaptorFactory"], function (require, exports, tslib_1, translationKeys_1, events_1, StackPanel_1, Dropdown_1, Field_1, DateRange_1, Button_1, ArrayDataSource_1, LazyDataSource_1, spaServices, InstallmentsGridPresenter_1, types_1, utils_1, Presenter_1, SystemIcon_1, query, translationService, constants_1, financeChargeServices_1, ValueAdaptorFactory_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    Dropdown_1 = tslib_1.__importDefault(Dropdown_1);
    Field_1 = tslib_1.__importDefault(Field_1);
    DateRange_1 = tslib_1.__importDefault(DateRange_1);
    Button_1 = tslib_1.__importDefault(Button_1);
    ArrayDataSource_1 = tslib_1.__importDefault(ArrayDataSource_1);
    LazyDataSource_1 = tslib_1.__importDefault(LazyDataSource_1);
    spaServices = tslib_1.__importStar(spaServices);
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    SystemIcon_1 = tslib_1.__importDefault(SystemIcon_1);
    query = tslib_1.__importStar(query);
    translationService = tslib_1.__importStar(translationService);
    ValueAdaptorFactory_1 = tslib_1.__importDefault(ValueAdaptorFactory_1);
    class FiltersPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.filtersPanel = null;
            this.customer = null;
            this.customerField = null;
            this.subsidiary = null;
            this.subsidiaryField = null;
            this.dateRange = null;
            this.dateRangeField = null;
            this.selectedDateRange = null;
            this.searchButton = null;
            this.installmentsData = null;
            this.currentSortOption = null;
            this.vendor = null;
            this.vendorField = null;
            this.financeChargeType = (0, financeChargeServices_1.getFinanceChargeType)();
            this.createFiltersPanel();
        }
        createFiltersPanel() {
            this.createSubsidiaryFilter();
            this.createDateRangeFilter();
            this.createCustomerFilter();
            this.createVendorFilter();
            this.createSearchButton();
            this.filtersPanel = StackPanel_1.default.horizontal({
                automationId: "filters-panel",
                items: [
                    StackPanel_1.default.vertical({
                        automationId: "vertical-panel-1",
                        items: [this.subsidiaryField, this.customerField, this.vendorField, this.searchButton],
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
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_SUBSIDIARY_FILTER_LABEL),
                on: {
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: (_item) => {
                        if (this.subsidiary.selectedItem) {
                            this.subsidiaryField.valid = true;
                        }
                        else {
                            this.clearCustomers();
                            this.clearVendors();
                        }
                        this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.CLEAR_INSTALLMENTS_GRID);
                    }
                }
            });
            this.subsidiaryField = new Field_1.default({
                automationId: "subsidiary-field",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.subsidiary),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_SUBSIDIARY_FILTER_LABEL),
                control: this.subsidiary,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_SUBSIDIARY_FILTER_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => { var _a; return (0, utils_1.openRecord)(query.Type.SUBSIDIARY, (_a = this.subsidiary.selectedItem) === null || _a === void 0 ? void 0 : _a.id); }
                    }
                ]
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
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CUSTOMER_FILTER_PLACEHOLDER),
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
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: (item) => {
                        if (item.currentValue === constants_1.MoreRecordsId) {
                            this.clearSelectedCustomer();
                        }
                        this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.CLEAR_INSTALLMENTS_GRID);
                    }
                }
            });
            this.customerField = new Field_1.default({
                automationId: "customer-field",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.customer),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_CUSTOMER_FILTER_LABEL),
                control: this.customer,
                mandatory: false,
                size: Field_1.default.Size.XLARGE,
                visible: this.isFinanceChargeSale(),
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_CUSTOMER_FILTER_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => { var _a; return (0, utils_1.openRecord)(query.Type.CUSTOMER, (_a = this.customer.selectedItem) === null || _a === void 0 ? void 0 : _a.id); }
                    }
                ]
            });
        }
        createVendorFilter() {
            this.vendor = new Dropdown_1.default({
                allowEmpty: true,
                automationId: "vendor-filter",
                dataSource: new ArrayDataSource_1.default([]),
                noDataMessage: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_DROPDOWN_NO_RECORD_TO_SHOW),
                valueMember: "id",
                displayMember: "name",
                filterable: true,
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_VENDOR_FILTER_PLACEHOLDER),
                picker: {
                    filter: (pickerDataSource, textBoxEntry) => {
                        return new LazyDataSource_1.default(async () => {
                            const vendorName = textBoxEntry.replace(/%/g, "");
                            if (vendorName.length >= constants_1.TypeAheadMinimunSize && this.subsidiary.selectedItem) {
                                return new ArrayDataSource_1.default(await spaServices.getVendorsBySubsidiaryAndName(this.subsidiary.selectedItem.id, textBoxEntry));
                            }
                            return pickerDataSource;
                        });
                    },
                    //@ts-ignore
                    debounce: 2000
                },
                on: {
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: (item) => {
                        if (item.currentValue === constants_1.MoreRecordsId) {
                            this.clearSelectedVendor();
                        }
                        this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.CLEAR_INSTALLMENTS_GRID);
                    }
                }
            });
            this.vendorField = new Field_1.default({
                automationId: "vendor-field",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.vendor),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_PURCHASE_FILTER_LABEL),
                control: this.vendor,
                mandatory: false,
                size: Field_1.default.Size.XLARGE,
                visible: this.isFinanceChargePurchase(),
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_PURCHASE_FILTER_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => { var _a, _b; return (0, utils_1.openRecord)(query.Type.VENDOR, (_b = (_a = this.vendor) === null || _a === void 0 ? void 0 : _a.selectedItem) === null || _b === void 0 ? void 0 : _b.id); }
                    }
                ]
            });
        }
        createDateRangeFilter() {
            this.dateRange = new DateRange_1.default({
                on: {
                    [DateRange_1.default.Event.RANGE_CHANGED]: (item) => {
                        this.selectedDateRange = {
                            startDate: (0, utils_1.formatUifDateToIso)(item.currentRange.startDate),
                            endDate: (0, utils_1.formatUifDateToIso)(item.currentRange.endDate)
                        };
                        if (this.selectedDateRange.startDate && this.selectedDateRange.endDate) {
                            this.dateRangeField.valid = true;
                        }
                        this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.CLEAR_INSTALLMENTS_GRID);
                    }
                }
            });
            this.dateRangeField = new Field_1.default({
                valueAdaptor: ValueAdaptorFactory_1.default.dateRange(this.dateRange),
                validator: () => ({ valid: true }),
                automationId: "period-filter",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_PERIOD_FILTER_LABEL),
                control: this.dateRange,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_PERIOD_FILTER_HELP))
            });
        }
        createSearchButton() {
            this.searchButton = new Button_1.default({
                automationId: "search-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_SEARCH_BUTTON),
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.PRIMARY,
                enabled: true
            });
            this.searchButton.action = () => {
                this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.CLEAR_INSTALLMENTS_GRID);
                this.searchInstallments(0);
            };
        }
        getEntitiesIds() {
            var _a, _b;
            const entityId = this.isFinanceChargeSale() ? (_a = this.customer.selectedItem) === null || _a === void 0 ? void 0 : _a.id : (_b = this.vendor.selectedItem) === null || _b === void 0 ? void 0 : _b.id;
            return entityId ? [entityId] : [];
        }
        getSubsidiariesIds() {
            return [this.subsidiary.selectedItem.id];
        }
        getTransactionType() {
            return this.isFinanceChargeSale() ? constants_1.InvoiceRecordType : constants_1.VendorBillRecordType;
        }
        async searchInstallments(page, sort, generalSearch = true) {
            this.searchButton.setEnabled(false);
            const hasValidFilters = this.validateFilters();
            if (!hasValidFilters) {
                this.handleMandatoryFieldsTooltip();
            }
            if (hasValidFilters) {
                try {
                    this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.SEARCH_STARTED);
                    if (page === 0 && generalSearch) {
                        sort = this.currentSortOption;
                    }
                    this.installmentsData = await spaServices.getInstallments({
                        transactionType: this.getTransactionType(),
                        page: page,
                        pageSize: InstallmentsGridPresenter_1.PAGE_SIZE,
                        subsidiaries: this.getSubsidiariesIds(),
                        dateRange: this.selectedDateRange,
                        entities: this.getEntitiesIds(),
                        calculateFinanceCharge: this.isFinanceChargeSale(),
                        sort: sort
                    });
                }
                catch (e) {
                    console.log(e);
                }
                finally {
                    this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.SEARCH_FINISHED, this.installmentsData);
                    this.searchButton.setEnabled(true);
                }
            }
            else {
                this.searchButton.setEnabled(true);
            }
        }
        validateFilters() {
            var _a;
            return !!(this.subsidiary.selectedItem && ((_a = this.selectedDateRange) === null || _a === void 0 ? void 0 : _a.startDate) && this.selectedDateRange.endDate);
        }
        handleMandatoryFieldsTooltip() {
            var _a, _b;
            if (!this.subsidiary.selectedItem) {
                this.subsidiaryField.valid = false;
                this.subsidiaryField.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_SUBSIDIARY_FILTER_INVALID_VALUE);
            }
            if (!((_a = this.selectedDateRange) === null || _a === void 0 ? void 0 : _a.startDate) || !((_b = this.selectedDateRange) === null || _b === void 0 ? void 0 : _b.endDate)) {
                this.dateRangeField.valid = false;
                this.dateRangeField.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_PERIOD_FILTER_INVALID_VALUE);
            }
        }
        async setSubsidiaries() {
            this.subsidiary.setLoaderVisible(true);
            this.subsidiary.setDataSource(new ArrayDataSource_1.default(await spaServices.getSubsidiaries()));
            this.subsidiary.setLoaderVisible(false);
        }
        clearCustomers() {
            this.clearSelectedCustomer();
            this.customer.setDataSource(new ArrayDataSource_1.default([]));
        }
        clearVendors() {
            this.clearSelectedVendor();
            this.vendor.setDataSource(new ArrayDataSource_1.default([]));
        }
        clearSelectedVendor() {
            this.vendor.selectedItem = null;
        }
        clearSelectedCustomer() {
            this.customer.selectedItem = null;
        }
        setCurrentSortOption(sortOptions) {
            this.currentSortOption = sortOptions;
        }
        fireEvent(eventName, eventData) {
            this._fireEvent(eventName, eventData);
        }
        isFinanceChargeSale() {
            return this.financeChargeType === types_1.FinanceChargeType.Sales;
        }
        isFinanceChargePurchase() {
            return this.financeChargeType === types_1.FinanceChargeType.Purchases;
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
