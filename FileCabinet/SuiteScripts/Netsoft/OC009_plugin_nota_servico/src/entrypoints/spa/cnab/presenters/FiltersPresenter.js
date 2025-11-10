/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../../../../const/translationKeys", "n/ui/compounds/app/Presenter", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/Dropdown", "n/ui/commons/form/Field", "n/ui/widgets/toolkit/DateRange", "n/ui/widgets/toolkit/RadioButton", "n/ui/widgets/toolkit/RadioGroup", "n/ui/widgets/toolkit/Button", "n/ui/widgets/data/ArrayDataSource", "n/ui/widgets/data/LazyDataSource", "n/ui/widgets/toolkit/picker/ListBoxPicker", "n/ui/widgets/toolkit/Modal", "n/ui/widgets/toolkit/Text", "n/ui/commons/form/adaptor/ValueAdaptorFactory", "n/ui/widgets/image/SystemIcon", "../../services/spaServices", "../services/cnabServices", "../enum/events", "../../constants", "../../utils", "../../services/translationService", "n/ui/widgets/toolkit/MultiselectDropdown"], function (require, exports, tslib_1, translationKeys_1, Presenter_1, StackPanel_1, Dropdown_1, Field_1, DateRange_1, RadioButton_1, RadioGroup_1, Button_1, ArrayDataSource_1, LazyDataSource_1, ListBoxPicker_1, Modal_1, Text_1, ValueAdaptorFactory_1, SystemIcon_1, spaServices, cnabServices, events_1, constants_1, utils_1, translationService, MultiselectDropdown_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    Dropdown_1 = tslib_1.__importDefault(Dropdown_1);
    Field_1 = tslib_1.__importDefault(Field_1);
    DateRange_1 = tslib_1.__importDefault(DateRange_1);
    RadioButton_1 = tslib_1.__importDefault(RadioButton_1);
    RadioGroup_1 = tslib_1.__importDefault(RadioGroup_1);
    Button_1 = tslib_1.__importDefault(Button_1);
    ArrayDataSource_1 = tslib_1.__importDefault(ArrayDataSource_1);
    LazyDataSource_1 = tslib_1.__importDefault(LazyDataSource_1);
    ListBoxPicker_1 = tslib_1.__importDefault(ListBoxPicker_1);
    Modal_1 = tslib_1.__importDefault(Modal_1);
    Text_1 = tslib_1.__importDefault(Text_1);
    ValueAdaptorFactory_1 = tslib_1.__importDefault(ValueAdaptorFactory_1);
    SystemIcon_1 = tslib_1.__importDefault(SystemIcon_1);
    spaServices = tslib_1.__importStar(spaServices);
    cnabServices = tslib_1.__importStar(cnabServices);
    translationService = tslib_1.__importStar(translationService);
    MultiselectDropdown_1 = tslib_1.__importDefault(MultiselectDropdown_1);
    const RADIO_BUTTON_DESELECT_REASON = "groupRadioDeselect";
    var PAGE_SIZES;
    (function (PAGE_SIZES) {
        PAGE_SIZES[PAGE_SIZES["SIZE_100"] = 100] = "SIZE_100";
        PAGE_SIZES[PAGE_SIZES["SIZE_200"] = 200] = "SIZE_200";
        PAGE_SIZES[PAGE_SIZES["SIZE_500"] = 500] = "SIZE_500";
        PAGE_SIZES[PAGE_SIZES["SIZE_1000"] = 1000] = "SIZE_1000";
    })(PAGE_SIZES || (PAGE_SIZES = {}));
    class FiltersPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.filtersPanel = null;
            this.entity = null;
            this.entityField = null;
            this.subsidiary = null;
            this.subsidiaryField = null;
            this.subsidiary240 = null;
            this.subsidiary240Field = null;
            this.bankInfo = null;
            this.bankInfoField = null;
            this.bankInfo240 = null;
            this.bankInfo240Field = null;
            this.dateRange = null;
            this.dateRangeField = null;
            this.selectedDateRange = null;
            this.standard = null;
            this.cnab240RadioButton = null;
            this.cnab400RadioButton = null;
            this.cnab750RadioButton = null;
            this.standardField = null;
            this.purposeOfGeneration = null;
            this.generateBankSlipRadioButton = null;
            this.changeDueDateRadioButton = null;
            this.writeOffRadioButton = null;
            this.purposeOfGenerationField = null;
            this.pageSizeSelect = null;
            this.pageSizeSelectField = null;
            this.searchButton = null;
            this.installmentsData = {
                total: 0,
                installments: []
            };
            this.currentSortOption = null;
            this.currentCnabStandard = "";
            this.currentPurposeGeneration = "";
            this.isGridEdited = false;
            this.createFiltersPanel();
        }
        createFiltersPanel() {
            this.createSubsidiaryFilter();
            this.createBankInfoFilter();
            this.createDateRangeFilter();
            this.createSearchButton();
            this.createStandardFilter();
            this.createPurposeOfGenerationFilter();
            this.createEntityFilter();
            this.createPageSizeSelect();
            this.filtersPanel = StackPanel_1.default.horizontal({
                automationId: "filters-panel",
                items: [
                    StackPanel_1.default.vertical({
                        automationId: "vertical-panel-1",
                        items: [this.standardField, this.subsidiaryField, this.subsidiary240Field, this.searchButton],
                        alignment: StackPanel_1.default.Alignment.START,
                        justification: StackPanel_1.default.Justification.START,
                        itemGap: StackPanel_1.default.GapSize.MEDIUM,
                        outerGap: StackPanel_1.default.GapSize.MEDIUM
                    }),
                    StackPanel_1.default.vertical({
                        automationId: "vertical-panel-2",
                        items: [this.dateRangeField, this.entityField, this.bankInfoField, this.bankInfo240Field],
                        alignment: StackPanel_1.default.Alignment.START,
                        justification: StackPanel_1.default.Justification.START,
                        itemGap: StackPanel_1.default.GapSize.MEDIUM,
                        outerGap: StackPanel_1.default.GapSize.MEDIUM
                    }),
                    StackPanel_1.default.vertical({
                        automationId: "vertical-panel-3",
                        items: [this.purposeOfGenerationField, this.pageSizeSelectField],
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
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SUBSIDIARY_FILTER_LABEL),
                picker: {
                    filterType: ListBoxPicker_1.default.FilterType.CONTAINS,
                    caseSensitive: false,
                    highlightItems: true
                },
                on: {
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: async (item) => {
                        if (item.reason === constants_1.REVERT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.subsidiary.select({ item: item.oldItem, reason: constants_1.REVERT_REASON });
                            return;
                        }
                        this.clearInstallmentsGrid();
                        if (this.subsidiary.selectedItem) {
                            this.subsidiaryField.valid = true;
                            this.setBankingInformationBySubsidiary();
                        }
                        else {
                            this.clearBankingInformation();
                        }
                        this.clearEntities();
                    }
                }
            });
            this.subsidiaryField = new Field_1.default({
                automationId: "subsidiary-filter-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.subsidiary),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SUBSIDIARY_FILTER_LABEL),
                control: this.subsidiary,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SUBSIDIARY_FILTER_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => { var _a, _b, _c, _d; return (0, utils_1.openRecordUrl)((_b = (_a = this.subsidiary) === null || _a === void 0 ? void 0 : _a.selectedItem) === null || _b === void 0 ? void 0 : _b.id, (_d = (_c = this.subsidiary) === null || _c === void 0 ? void 0 : _c.selectedItem) === null || _d === void 0 ? void 0 : _d.url); }
                    }
                ]
            });
            this.subsidiary240 = new MultiselectDropdown_1.default({
                allowEmpty: true,
                automationId: "subsidiary-240-filter",
                dataSource: new ArrayDataSource_1.default([]),
                selectedItems: [],
                noDataMessage: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_DROPDOWN_NO_RECORD_TO_SHOW),
                valueMember: "id",
                displayMember: "name",
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SUBSIDIARY_240_FILTER_LABEL),
                showSelectionBar: true,
                picker: {
                    filterType: ListBoxPicker_1.default.FilterType.CONTAINS,
                    caseSensitive: false,
                    highlightItems: true
                },
                on: {
                    [MultiselectDropdown_1.default.Event.SELECTED_ITEMS_CHANGED]: async (item) => {
                        var _a;
                        if (item.reason === constants_1.REVERT_REASON)
                            return;
                        if ((item.reason === "autoSuggestData" || item.reason === "tagRemoved") && (0, utils_1.areObjectsDifferent)(item.items, item.oldItems)) {
                            if (await this.shouldResetValue()) {
                                this.subsidiary240.setSelectedItems(item.oldItems, { reason: constants_1.REVERT_REASON });
                                return;
                            }
                            this.clearInstallmentsGrid();
                            if (((_a = this.subsidiary240.selectedItems) === null || _a === void 0 ? void 0 : _a.length) > 0) {
                                this.subsidiary240.valid = true;
                                this.setBankingInformation240BySubsidiaries();
                            }
                            else {
                                this.clearBankingInformation240();
                            }
                            this.clearEntities();
                            this.setPayingSubsidiary();
                        }
                    }
                }
            });
            this.subsidiary240Field = new Field_1.default({
                automationId: "subsidiary-240-filter-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.multiselectDropdown(this.subsidiary240),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SUBSIDIARY_240_FILTER_LABEL),
                control: this.subsidiary240,
                mandatory: true,
                visible: false,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SUBSIDIARY_240_FILTER_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => {
                            this.subsidiary240.selectedItems.forEach((selectedItem) => {
                                (0, utils_1.openRecordUrl)(selectedItem.id, selectedItem.url);
                            });
                        }
                    }
                ]
            });
        }
        createEntityFilter() {
            this.entity = new MultiselectDropdown_1.default({
                allowEmpty: true,
                automationId: "entity-filter",
                dataSource: new ArrayDataSource_1.default([]),
                selectedItems: [],
                noDataMessage: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_DROPDOWN_NO_RECORD_TO_SHOW),
                valueMember: "id",
                displayMember: "name",
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_ENTITY_FILTER_PLACEHOLDER),
                picker: {
                    filter: (pickerDataSource, textBoxEntry) => {
                        return new LazyDataSource_1.default(async () => {
                            const entitName = textBoxEntry.replace(/%/g, "");
                            if (entitName.length >= constants_1.TypeAheadMinimunSize && (this.subsidiary.selectedItem || this.subsidiary240.selectedItems.length > 0)) {
                                const subsidiaries = [];
                                const entityTypes = [];
                                if (this.isCnab240()) {
                                    entityTypes.push(constants_1.EntityTypesScriptId.Vendor, constants_1.EntityTypesScriptId.Employee);
                                    subsidiaries.push(this.subsidiary240.selectedItems.map((selected) => selected.id));
                                }
                                else {
                                    entityTypes.push(constants_1.EntityTypesScriptId.Customer);
                                    subsidiaries.push(this.subsidiary.selectedItem.id);
                                }
                                return new ArrayDataSource_1.default(await spaServices.getEntitiesBySubsidiaryAndName(subsidiaries, textBoxEntry, entityTypes));
                            }
                            return pickerDataSource;
                        });
                    },
                    //@ts-ignore
                    debounce: 2000
                },
                on: {
                    [MultiselectDropdown_1.default.Event.SELECTED_ITEMS_CHANGED]: async (item) => {
                        if (item.reason === constants_1.REVERT_REASON)
                            return;
                        if ((item.reason === "autoSuggestData" || item.reason === "tagRemoved") && (0, utils_1.areObjectsDifferent)(item.items, item.oldItems)) {
                            if (await this.shouldResetValue()) {
                                this.entity.setSelectedItems(item.oldItems, { reason: constants_1.REVERT_REASON });
                                return;
                            }
                            if (this.hasMoreRecordsIdSelected()) {
                                const entitiesWithoutMoreRecordsId = this.entity.selectedItems.filter((selectedItem) => selectedItem.id !== constants_1.MoreRecordsId);
                                this.entity.setSelectedItems(entitiesWithoutMoreRecordsId, { reason: constants_1.REVERT_REASON });
                            }
                            this.clearInstallmentsGrid();
                        }
                    }
                }
            });
            this.entityField = new Field_1.default({
                automationId: "entity-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.multiselectDropdown(this.entity),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_ENTITY_FILTER_LABEL),
                control: this.entity,
                mandatory: false,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_ENTITY_FILTER_HELP))
            });
        }
        createPageSizeSelect() {
            const sizeOptions = [
                {
                    id: PAGE_SIZES.SIZE_100
                },
                {
                    id: PAGE_SIZES.SIZE_200
                },
                {
                    id: PAGE_SIZES.SIZE_500
                },
                {
                    id: PAGE_SIZES.SIZE_1000
                }
            ];
            this.pageSizeSelect = new Dropdown_1.default({
                allowEmpty: false,
                automationId: "page-size-select",
                dataSource: new ArrayDataSource_1.default(sizeOptions),
                noDataMessage: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_DROPDOWN_NO_RECORD_TO_SHOW),
                valueMember: "id",
                displayMember: "id",
                filterable: true,
                selectedItem: { id: PAGE_SIZES.SIZE_100 },
                picker: {
                    filterType: ListBoxPicker_1.default.FilterType.CONTAINS,
                    caseSensitive: false,
                    highlightItems: true
                },
                on: {
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: async (item) => {
                        if (item.reason === constants_1.REVERT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.pageSizeSelect.select({ item: item.oldItem, reason: constants_1.REVERT_REASON });
                            return;
                        }
                        this.clearInstallmentsGrid();
                        this.fireEvent(events_1.CNAB_EVENTS.CHANGE_PAGE_SIZE, this.pageSizeSelect.selectedValue);
                    }
                }
            });
            this.pageSizeSelectField = new Field_1.default({
                automationId: "page-size-select-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.pageSizeSelect),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_RESULTS_PER_PAGE_LABEL),
                control: this.pageSizeSelect,
                visible: true,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_RESULTS_PER_PAGE_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => { var _a, _b, _c, _d; return (0, utils_1.openRecordUrl)((_b = (_a = this.bankInfo) === null || _a === void 0 ? void 0 : _a.selectedItem) === null || _b === void 0 ? void 0 : _b.id, (_d = (_c = this.bankInfo) === null || _c === void 0 ? void 0 : _c.selectedItem) === null || _d === void 0 ? void 0 : _d.url); }
                    }
                ]
            });
        }
        createBankInfoFilter() {
            this.bankInfo = new Dropdown_1.default({
                allowEmpty: true,
                automationId: "bank-info-filter",
                dataSource: new ArrayDataSource_1.default([]),
                noDataMessage: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_DROPDOWN_NO_RECORD_TO_SHOW),
                valueMember: "id",
                displayMember: "name",
                filterable: true,
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_BANK_INFO_FILTER_LABEL),
                picker: {
                    filterType: ListBoxPicker_1.default.FilterType.CONTAINS,
                    caseSensitive: false,
                    highlightItems: true
                },
                on: {
                    [Dropdown_1.default.Event.SELECTED_ITEM_CHANGED]: async (item) => {
                        if (item.reason === constants_1.REVERT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.bankInfo.select({ item: item.oldItem, reason: constants_1.REVERT_REASON });
                            return;
                        }
                        if (this.bankInfo.selectedItem) {
                            this.bankInfoField.valid = true;
                        }
                        this.clearInstallmentsGrid();
                    }
                }
            });
            this.bankInfoField = new Field_1.default({
                automationId: "bank-info-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(this.bankInfo),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_BANK_INFO_FILTER_LABEL),
                control: this.bankInfo,
                visible: false,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_BANK_INFO_FILTER_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => { var _a, _b, _c, _d; return (0, utils_1.openRecordUrl)((_b = (_a = this.bankInfo) === null || _a === void 0 ? void 0 : _a.selectedItem) === null || _b === void 0 ? void 0 : _b.id, (_d = (_c = this.bankInfo) === null || _c === void 0 ? void 0 : _c.selectedItem) === null || _d === void 0 ? void 0 : _d.url); }
                    }
                ]
            });
            this.bankInfo240 = new MultiselectDropdown_1.default({
                allowEmpty: true,
                automationId: "bank-info-240-filter",
                dataSource: new ArrayDataSource_1.default([]),
                selectedItems: [],
                noDataMessage: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_DROPDOWN_NO_RECORD_TO_SHOW),
                valueMember: "id",
                displayMember: "name",
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_BANK_INFO_240_FILTER_LABEL),
                showSelectionBar: true,
                picker: {
                    filterType: ListBoxPicker_1.default.FilterType.CONTAINS,
                    caseSensitive: false,
                    highlightItems: true
                },
                on: {
                    [MultiselectDropdown_1.default.Event.SELECTED_ITEMS_CHANGED]: async (item) => {
                        var _a;
                        if (item.reason === constants_1.REVERT_REASON)
                            return;
                        if ((item.reason === "autoSuggestData" || item.reason === "tagRemoved") && (0, utils_1.areObjectsDifferent)(item.items, item.oldItems)) {
                            if (await this.shouldResetValue()) {
                                this.bankInfo240.setSelectedItems(item.oldItems, { reason: constants_1.REVERT_REASON });
                                return;
                            }
                            this.clearInstallmentsGrid();
                            if (((_a = this.bankInfo240.selectedItems) === null || _a === void 0 ? void 0 : _a.length) > 0) {
                                this.bankInfo240.valid = true;
                            }
                            this.setPayingBankingInformation();
                        }
                    }
                }
            });
            this.bankInfo240Field = new Field_1.default({
                automationId: "bank-info-240-field-view",
                valueAdaptor: ValueAdaptorFactory_1.default.multiselectDropdown(this.bankInfo240),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_BANK_INFO_240_FILTER_LABEL),
                control: this.bankInfo240,
                visible: false,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_BANK_INFO_240_FILTER_HELP)),
                helperButtons: [
                    {
                        icon: SystemIcon_1.default.OPEN_NEW,
                        label: "Open",
                        action: () => {
                            this.bankInfo240.selectedItems.forEach((selectedItem) => {
                                (0, utils_1.openRecordUrl)(selectedItem.id, selectedItem.url);
                            });
                        }
                    }
                ]
            });
        }
        createSearchButton() {
            this.searchButton = new Button_1.default({
                automationId: "search-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SEARCH_BUTTON),
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.PRIMARY
            });
            this.searchButton.action = () => {
                this.fireEvent(events_1.CNAB_EVENTS.CLEAR_PAGINATION_STATE);
                this.searchInstallments(0);
            };
        }
        createStandardFilter() {
            this.standard = new RadioGroup_1.default({
                automationId: "standard-filter"
            });
            this.cnab240RadioButton = new RadioButton_1.default({
                automationId: "cnab-240-radio-button",
                label: "CNAB 240",
                group: this.standard,
                on: {
                    toggled: async (value) => {
                        if (value.reason === constants_1.REVERT_REASON || value.reason === RADIO_BUTTON_DESELECT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.cnab240RadioButton.setValue(value.oldToggle, { reason: constants_1.REVERT_REASON });
                            this.setPreviouslySelectedStandard();
                            return;
                        }
                        this.standardField.valid = true;
                        this.handleCnab240Fields(value);
                        if (value.currentToggle) {
                            this.currentCnabStandard = constants_1.CnabStandard[240];
                            this.setBankingInformationBySubsidiary();
                        }
                        this.fireEvent(events_1.CNAB_EVENTS.UPDATE_FOOTER_CONTENT);
                    }
                }
            });
            this.cnab400RadioButton = new RadioButton_1.default({
                automationId: "cnab-400-radio-button",
                label: "CNAB 400",
                group: this.standard,
                on: {
                    toggled: async (value) => {
                        if (value.reason === constants_1.REVERT_REASON || value.reason === RADIO_BUTTON_DESELECT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.cnab400RadioButton.setValue(value.oldToggle, { reason: constants_1.REVERT_REASON });
                            this.setPreviouslySelectedStandard();
                            return;
                        }
                        this.standardField.valid = true;
                        this.handleCnab400750Fields(value);
                        if (value.currentToggle) {
                            this.currentCnabStandard = constants_1.CnabStandard[400];
                            this.purposeOfGenerationField.setVisible(true);
                            this.purposeOfGenerationField.setMandatory(true);
                            this.setDueDateEditability(this.isPurposeChangeDueDate());
                            this.setBankingInformationBySubsidiary();
                        }
                        this.fireEvent(events_1.CNAB_EVENTS.UPDATE_FOOTER_CONTENT);
                    }
                }
            });
            this.cnab750RadioButton = new RadioButton_1.default({
                automationId: "cnab-750-radio-button",
                label: "CNAB 750",
                group: this.standard,
                on: {
                    toggled: async (value) => {
                        if (value.reason === constants_1.REVERT_REASON || value.reason === RADIO_BUTTON_DESELECT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.cnab750RadioButton.setValue(value.oldToggle, { reason: constants_1.REVERT_REASON });
                            this.setPreviouslySelectedStandard();
                            return;
                        }
                        this.standardField.valid = true;
                        this.handleCnab400750Fields(value);
                        if (value.currentToggle) {
                            this.currentCnabStandard = constants_1.CnabStandard[750];
                            this.purposeOfGenerationField.setVisible(false);
                            this.purposeOfGenerationField.setMandatory(false);
                            this.setDueDateEditability(false);
                            this.setBankingInformationBySubsidiary();
                        }
                        this.fireEvent(events_1.CNAB_EVENTS.UPDATE_FOOTER_CONTENT);
                    }
                }
            });
            const standardPanel = StackPanel_1.default.vertical({
                alignment: StackPanel_1.default.Alignment.START,
                items: [this.cnab240RadioButton, this.cnab400RadioButton, this.cnab750RadioButton]
            });
            this.standardField = new Field_1.default({
                automationId: "standard-filter-field-view",
                //@ts-ignore
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(standardPanel),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_STANDARD_FILTER_LABEL),
                control: standardPanel,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_STANDARD_FILTER_HELP))
            });
        }
        createPurposeOfGenerationFilter() {
            this.purposeOfGeneration = new RadioGroup_1.default({
                automationId: "purpose-of-generation-filter"
            });
            this.generateBankSlipRadioButton = new RadioButton_1.default({
                automationId: "generate-bank-slip-radio-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PURPOSE_GENERATION_GENERATE_BANK_SLIP_LABEL),
                group: this.purposeOfGeneration,
                on: {
                    toggled: async (value) => {
                        if (value.reason === constants_1.REVERT_REASON || value.reason === RADIO_BUTTON_DESELECT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.generateBankSlipRadioButton.setValue(value.oldToggle, { reason: constants_1.REVERT_REASON });
                            this.setPreviouslySelectedPurpose();
                            return;
                        }
                        this.purposeOfGenerationField.valid = true;
                        if (value.currentToggle) {
                            this.setDueDateEditability(false);
                            this.currentPurposeGeneration = constants_1.PurposeOfGeneration.GenerateBankSlip;
                            this.clearInstallmentsGrid();
                        }
                    }
                }
            });
            this.writeOffRadioButton = new RadioButton_1.default({
                automationId: "write-off-bank-slip-radio-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PURPOSE_GENERATION_WRITE_OFF_LABEL),
                group: this.purposeOfGeneration,
                on: {
                    toggled: async (value) => {
                        if (value.reason === constants_1.REVERT_REASON || value.reason === RADIO_BUTTON_DESELECT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.writeOffRadioButton.setValue(value.oldToggle, { reason: constants_1.REVERT_REASON });
                            this.setPreviouslySelectedPurpose();
                            return;
                        }
                        this.purposeOfGenerationField.valid = true;
                        if (value.currentToggle) {
                            this.setDueDateEditability(false);
                            this.currentPurposeGeneration = constants_1.PurposeOfGeneration.WriteOff;
                            this.clearInstallmentsGrid();
                        }
                    }
                }
            });
            this.changeDueDateRadioButton = new RadioButton_1.default({
                automationId: "change-due-date-radio-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PURPOSE_GENERATION_CHANGE_DUE_DATE_LABEL),
                group: this.purposeOfGeneration,
                on: {
                    toggled: async (value) => {
                        if (value.reason === constants_1.REVERT_REASON || value.reason === RADIO_BUTTON_DESELECT_REASON)
                            return;
                        if (await this.shouldResetValue()) {
                            this.changeDueDateRadioButton.setValue(value.oldToggle, { reason: constants_1.REVERT_REASON });
                            this.setPreviouslySelectedPurpose();
                            return;
                        }
                        this.purposeOfGenerationField.valid = true;
                        if (value.currentToggle) {
                            this.setDueDateEditability(true);
                            this.currentPurposeGeneration = constants_1.PurposeOfGeneration.ChangeDueDate;
                            this.clearInstallmentsGrid();
                        }
                    }
                }
            });
            const standardPanel = StackPanel_1.default.vertical({
                alignment: StackPanel_1.default.Alignment.START,
                items: [this.generateBankSlipRadioButton, this.writeOffRadioButton, this.changeDueDateRadioButton]
            });
            this.purposeOfGenerationField = new Field_1.default({
                automationId: "purpose-of-generation-view",
                //@ts-ignore
                valueAdaptor: ValueAdaptorFactory_1.default.dropdown(standardPanel),
                validator: () => ({ valid: true }),
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PURPOSE_GENERATION_LABEL),
                control: standardPanel,
                mandatory: false,
                visible: false,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PURPOSE_GENERATION_HELP))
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
                        this.clearInstallmentsGrid();
                    }
                }
            });
            this.dateRangeField = new Field_1.default({
                valueAdaptor: ValueAdaptorFactory_1.default.dateRange(this.dateRange),
                validator: () => ({ valid: true }),
                automationId: "period-filter",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PERIOD_FILTER_LABEL),
                control: this.dateRange,
                mandatory: true,
                size: Field_1.default.Size.XLARGE,
                fieldLevelHelp: (target) => (0, utils_1.showFieldLevelHelp)(target, translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PERIOD_FILTER_HELP))
            });
        }
        handleCnab400750Fields(value) {
            if (value.currentToggle) {
                this.fireEvent(events_1.CNAB_EVENTS.CLEAR_PAYMENT_INFORMATION);
                this.fireEvent(events_1.CNAB_EVENTS.SHOW_PAYMENT_INFORMATION, false);
                this.clearInstallmentsGrid();
                this.fireEvent(events_1.CNAB_EVENTS.CHANGE_DATA_GRID_COLUMN_VISIBILITY, [
                    { index: constants_1.CnabInstallmentsGridFieldsIndex.FineAmount, isVisible: false },
                    { index: constants_1.CnabInstallmentsGridFieldsIndex.InterestAmount, isVisible: false },
                    { index: constants_1.CnabInstallmentsGridFieldsIndex.PaymentDate, isVisible: false },
                    { index: constants_1.CnabInstallmentsGridFieldsIndex.Subsidiary, isVisible: false },
                    { index: constants_1.CnabInstallmentsGridFieldsIndex.BankingInformation, isVisible: false }
                ]);
                this.bankInfoField.setVisible(true);
                this.subsidiaryField.setVisible(true);
                this.subsidiary240Field.setVisible(false);
                this.bankInfo240Field.setVisible(false);
                this.bankInfo240.selectedItems = [];
                this.subsidiary240.selectedItems = [];
                this.clearSelectedEntity();
            }
        }
        handleCnab240Fields(value) {
            if (value.currentToggle) {
                this.fireEvent(events_1.CNAB_EVENTS.SHOW_PAYMENT_INFORMATION, true);
                this.clearInstallmentsGrid();
                this.fireEvent(events_1.CNAB_EVENTS.CHANGE_DATA_GRID_COLUMN_VISIBILITY, [
                    { index: constants_1.CnabInstallmentsGridFieldsIndex.PaymentDate, isVisible: true },
                    { index: constants_1.CnabInstallmentsGridFieldsIndex.FineAmount, isVisible: true },
                    { index: constants_1.CnabInstallmentsGridFieldsIndex.InterestAmount, isVisible: true },
                    { index: constants_1.CnabInstallmentsGridFieldsIndex.Subsidiary, isVisible: true },
                    { index: constants_1.CnabInstallmentsGridFieldsIndex.BankingInformation, isVisible: true }
                ]);
                this.setDueDateEditability(false);
                this.bankInfo240Field.setVisible(true);
                this.subsidiary240Field.setVisible(true);
                this.subsidiaryField.setVisible(false);
                this.bankInfoField.setVisible(false);
                this.purposeOfGenerationField.setVisible(false);
                this.subsidiary.selectedItem = null;
                this.bankInfo.selectedItem = null;
                this.clearSelectedEntity();
            }
        }
        setDueDateEditability(isEditable) {
            this.fireEvent(events_1.CNAB_EVENTS.CHANGE_DATA_GRID_COLUMN_EDITABILITY, [
                {
                    index: constants_1.CnabInstallmentsGridFieldsIndex.DueDate,
                    isEditable: isEditable
                }
            ]);
        }
        async searchInstallments(page, sort, generalSearch = true) {
            this.searchButton.setEnabled(false);
            this.installmentsData = {
                total: 0,
                installments: []
            };
            const hasValidFilters = this.validateFilters();
            if (!hasValidFilters) {
                this.handleMandatoryFieldsTooltip();
            }
            if (hasValidFilters) {
                this.fireEvent(events_1.CNAB_EVENTS.SEARCH_STARTED);
                try {
                    if (page === 0 && generalSearch) {
                        sort = this.currentSortOption;
                    }
                    this.installmentsData = await spaServices.getInstallments({
                        transactionType: this.getTransactionType(),
                        page: page,
                        pageSize: this.pageSizeSelect.selectedItem.id,
                        subsidiaries: this.getSubsidiariesIds(),
                        entities: this.getEntitiesIds(),
                        bankInfo: this.getBankInfo(),
                        dateRange: this.selectedDateRange,
                        calculateFinanceCharge: false,
                        purposeOfFileGeneration: this.currentPurposeGeneration,
                        cnabStandard: this.currentCnabStandard,
                        sort: sort
                    });
                }
                catch (e) {
                    console.log(e);
                }
                finally {
                    this.fireEvent(events_1.CNAB_EVENTS.SEARCH_FINISHED, this.installmentsData);
                    this.fireEvent(events_1.CNAB_EVENTS.ENABLE_PAYMENT_INFORMATION_FIELDS, this.installmentsData.total > 0);
                    this.searchButton.setEnabled(true);
                }
            }
            else {
                this.searchButton.setEnabled(true);
                this.fireEvent(events_1.CNAB_EVENTS.SEARCH_FINISHED, this.installmentsData);
            }
        }
        validateFilters() {
            var _a, _b, _c, _d;
            if (this.isCnab240()) {
                return (this.subsidiary240.selectedItems.length > 0 &&
                    ((_a = this.selectedDateRange) === null || _a === void 0 ? void 0 : _a.startDate) &&
                    ((_b = this.selectedDateRange) === null || _b === void 0 ? void 0 : _b.endDate) &&
                    this.hasCnabStandardSelected());
            }
            else {
                return (this.subsidiary.selectedItem &&
                    this.bankInfo.selectedItem &&
                    ((_c = this.selectedDateRange) === null || _c === void 0 ? void 0 : _c.startDate) &&
                    ((_d = this.selectedDateRange) === null || _d === void 0 ? void 0 : _d.endDate) &&
                    !this.isMissingPurposeOfGeneration() &&
                    this.hasCnabStandardSelected());
            }
        }
        handleMandatoryFieldsTooltip() {
            var _a, _b;
            if (!this.subsidiary.selectedItem && !this.isCnab240()) {
                this.setUpMandatoryFieldtooltip(this.subsidiaryField, translationKeys_1.TranslationKeys.SPA_SUBSIDIARY_FILTER_INVALID_VALUE);
            }
            if (this.subsidiary240.selectedItems.length === 0 && this.isCnab240()) {
                this.setUpMandatoryFieldtooltip(this.subsidiary240Field, translationKeys_1.TranslationKeys.SPA_SUBSIDIARY_FILTER_INVALID_VALUE);
            }
            if (!this.bankInfo.selectedItem && !this.isCnab240()) {
                this.setUpMandatoryFieldtooltip(this.bankInfoField, translationKeys_1.TranslationKeys.SPA_CNAB_BANK_INFO_FILTER_INVALID_VALUE);
            }
            if (this.isMissingPurposeOfGeneration()) {
                this.setUpMandatoryFieldtooltip(this.purposeOfGenerationField, translationKeys_1.TranslationKeys.SPA_CNAB_PURPOSE_GENERATION_FILTER_INVALID);
            }
            if (!this.hasCnabStandardSelected()) {
                this.setUpMandatoryFieldtooltip(this.standardField, translationKeys_1.TranslationKeys.SPA_CNAB_STANDARD_INVALID_VALUE);
            }
            if (!((_a = this.selectedDateRange) === null || _a === void 0 ? void 0 : _a.startDate) || !((_b = this.selectedDateRange) === null || _b === void 0 ? void 0 : _b.endDate)) {
                this.setUpMandatoryFieldtooltip(this.dateRangeField, translationKeys_1.TranslationKeys.SPA_PERIOD_FILTER_INVALID_VALUE);
            }
        }
        setUpMandatoryFieldtooltip(field, messageTranslationKey) {
            field.valid = false;
            field.statusMessage = translationService.getTranslation(messageTranslationKey);
        }
        setPreviouslySelectedStandard() {
            switch (this.currentCnabStandard) {
                case constants_1.CnabStandard[240]:
                    this.cnab240RadioButton.setValue(true, { reason: constants_1.REVERT_REASON });
                    break;
                case constants_1.CnabStandard[400]:
                    this.cnab400RadioButton.setValue(true, { reason: constants_1.REVERT_REASON });
                    break;
                case constants_1.CnabStandard[750]:
                    this.cnab750RadioButton.setValue(true, { reason: constants_1.REVERT_REASON });
                    break;
            }
            this.fireEvent(events_1.CNAB_EVENTS.UPDATE_FOOTER_CONTENT);
        }
        setPreviouslySelectedPurpose() {
            switch (this.currentPurposeGeneration) {
                case constants_1.PurposeOfGeneration.GenerateBankSlip:
                    this.generateBankSlipRadioButton.setValue(true, { reason: constants_1.REVERT_REASON });
                    break;
                case constants_1.PurposeOfGeneration.WriteOff:
                    this.writeOffRadioButton.setValue(true, { reason: constants_1.REVERT_REASON });
                    break;
                case constants_1.PurposeOfGeneration.ChangeDueDate:
                    this.changeDueDateRadioButton.setValue(true, { reason: constants_1.REVERT_REASON });
                    break;
            }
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
                    label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_CONFIRM_MODAL_YES),
                    type: Button_1.default.Type.DEFAULT,
                    hierarchy: Button_1.default.Hierarchy.PRIMARY
                });
                const cancelButton = new Button_1.default({
                    automationId: "cancel-button",
                    label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_CONFIRM_MODAL_NO),
                    type: Button_1.default.Type.DEFAULT,
                    hierarchy: Button_1.default.Hierarchy.SECONDARY
                });
                const modalConfirm = Modal_1.default.createConfirm({
                    owner: this.filtersPanel,
                    title: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_CHANGE_FILTER_ALERT_TITLE),
                    size: Modal_1.default.Size.SMALL,
                    content: new StackPanel_1.default({
                        automationId: "modal-lose-changes-panel",
                        outerGap: StackPanel_1.default.GapSize.LARGE,
                        items: [new Text_1.default(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_CHANGE_FILTER_ALERT_MSG))]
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
        isCnab240() {
            return this.currentCnabStandard === constants_1.CnabStandard[240];
        }
        isCnab400() {
            return this.currentCnabStandard === constants_1.CnabStandard[400];
        }
        hasCnabStandardSelected() {
            return this.currentCnabStandard !== "";
        }
        isMissingPurposeOfGeneration() {
            return this.isCnab400() && this.currentPurposeGeneration === "";
        }
        getEntitiesIds() {
            return this.entity.selectedItems.map((selected) => selected.id);
        }
        getSubsidiariesIds() {
            return this.isCnab240() ? this.subsidiary240.selectedItems.map((selected) => selected.id) : [this.subsidiary.selectedItem.id];
        }
        getBankInfo() {
            return this.isCnab240() ? this.bankInfo240.selectedItems.map((selected) => selected.id) : [this.bankInfo.selectedItem.id];
        }
        getTransactionType() {
            return this.isCnab240() ? constants_1.VendorBillRecordType : constants_1.InvoiceRecordType;
        }
        isPurposeChangeDueDate() {
            return this.currentPurposeGeneration === constants_1.PurposeOfGeneration.ChangeDueDate;
        }
        async setSubsidiaries() {
            this.subsidiary.setLoaderVisible(true);
            const subsidiariesDataSource = new ArrayDataSource_1.default(await spaServices.getSubsidiaries());
            this.subsidiary.setDataSource(subsidiariesDataSource);
            this.subsidiary240.dataSource = subsidiariesDataSource;
            this.subsidiary.setLoaderVisible(false);
        }
        async setBankingInformationBySubsidiary() {
            var _a;
            this.clearSelectedBankingInformation();
            if (!((_a = this.subsidiary.selectedItem) === null || _a === void 0 ? void 0 : _a.id)) {
                return;
            }
            this.bankInfo.setLoaderVisible(true);
            this.bankInfo.setDataSource(new ArrayDataSource_1.default(await cnabServices.getBankingInformationBySubsidiaries([this.subsidiary.selectedItem.id], this.getCurrentCnabStandard())));
            this.bankInfo.setLoaderVisible(false);
        }
        async setBankingInformation240BySubsidiaries() {
            this.clearSelectedBankingInformation240();
            const selectedSubsidiaries = this.subsidiary240.selectedItems.map((selected) => selected.id);
            this.filtersPanel.setLoaderVisible(true);
            this.bankInfo240.dataSource = new ArrayDataSource_1.default(await cnabServices.getBankingInformationBySubsidiaries(selectedSubsidiaries, this.getCurrentCnabStandard()));
            this.filtersPanel.setLoaderVisible(false);
        }
        clearEntities() {
            this.clearSelectedEntity();
            this.entity.dataSource = new ArrayDataSource_1.default([]);
        }
        clearSelectedEntity() {
            this.entity.selectedItems = [];
        }
        clearBankingInformation() {
            this.clearSelectedBankingInformation();
            this.bankInfo.setDataSource(new ArrayDataSource_1.default([]));
        }
        clearBankingInformation240() {
            this.clearSelectedBankingInformation240();
            this.bankInfo240.dataSource = new ArrayDataSource_1.default([]);
        }
        clearSelectedBankingInformation() {
            this.bankInfo.selectedItem = null;
        }
        clearSelectedBankingInformation240() {
            this.bankInfo240.selectedItems = [];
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
        getCurrentCnabStandard() {
            return this.currentCnabStandard;
        }
        getCurrentCnabPurposeGeneration() {
            return this.currentPurposeGeneration;
        }
        setPayingSubsidiary() {
            if (this.subsidiary240.selectedItems.length === 1) {
                this.fireEvent(events_1.CNAB_EVENTS.SET_PAYING_SUBSIDIARY, this.subsidiary240.selectedItems[0]);
            }
            else {
                this.fireEvent(events_1.CNAB_EVENTS.SET_PAYING_SUBSIDIARY, null);
            }
        }
        clearInstallmentsGrid() {
            this.fireEvent(events_1.CNAB_EVENTS.CLEAR_INSTALLMENTS_GRID);
            this.fireEvent(events_1.CNAB_EVENTS.ENABLE_PAYMENT_INFORMATION_FIELDS, false);
        }
        setPayingBankingInformation() {
            if (this.subsidiary240.selectedItems.length === 1 && this.bankInfo240.selectedItems.length === 1) {
                this.fireEvent(events_1.CNAB_EVENTS.SET_PAYING_BANKING_INFORMATION, this.bankInfo240.selectedItems[0]);
            }
            else {
                this.fireEvent(events_1.CNAB_EVENTS.SET_PAYING_BANKING_INFORMATION, null);
            }
        }
        hasMoreRecordsIdSelected() {
            return this.entity.selectedItems.findIndex((selectedItem) => selectedItem.id === constants_1.MoreRecordsId) > -1;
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
