/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../../../../const/translationKeys", "../../../../lib/formatLib", "../enum/events", "../../../../lib/roundingLib", "../../utils", "../../types", "n/ui/widgets/toolkit/DataGrid", "n/ui/compounds/component/Pagination", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/data/ArrayDataSource", "n/ui/widgets/toolkit/ContentPanel", "n/ui/compounds/app/Presenter", "n/ui/widgets/toolkit/Modal", "n/ui/widgets/toolkit/Text", "../../services/translationService", "n/ui/widgets/toolkit/datagrid/GridColumn", "../services/financeChargeServices"], function (require, exports, tslib_1, translationKeys_1, formatLib_1, events_1, roundingLib_1, utils_1, types_1, DataGrid_1, Pagination_1, StackPanel_1, ArrayDataSource_1, ContentPanel_1, Presenter_1, Modal_1, Text_1, translationService, GridColumn_1, financeChargeServices_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PAGE_SIZE = void 0;
    DataGrid_1 = tslib_1.__importDefault(DataGrid_1);
    Pagination_1 = tslib_1.__importDefault(Pagination_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    ArrayDataSource_1 = tslib_1.__importDefault(ArrayDataSource_1);
    ContentPanel_1 = tslib_1.__importDefault(ContentPanel_1);
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    Modal_1 = tslib_1.__importDefault(Modal_1);
    Text_1 = tslib_1.__importDefault(Text_1);
    translationService = tslib_1.__importStar(translationService);
    GridColumn_1 = tslib_1.__importDefault(GridColumn_1);
    exports.PAGE_SIZE = 100;
    class InstallmentsGridPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.dataGrid = null;
            this.dataGridPanel = null;
            this.dataGridPagination = null;
            this.previousIndexPage = 0;
            this.gridDataSource = new ArrayDataSource_1.default([]);
            this.sortOptions = null;
            this.isGridEdited = false;
            this.financeChargeType = (0, financeChargeServices_1.getFinanceChargeType)();
            this.modalConfirm = null;
            this.createInstallmentsGridPanel();
        }
        createInstallmentsGridPanel() {
            this.dataGrid = new DataGrid_1.default({
                automationId: "installments-grid",
                dataSource: this.gridDataSource,
                columnStretch: true,
                resizableColumns: true,
                editable: true,
                actionBarVisible: false,
                paging: true,
                pageSize: exports.PAGE_SIZE,
                pageNumber: 0,
                clearSelectionWhenUnbound: false,
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_NO_RECORD_MESSAGE_GRID),
                sortable: true,
                on: {
                    [DataGrid_1.default.Event.SORT]: (args) => {
                        this.sortOptions = (0, utils_1.buildSortOption)(args);
                        if (this.isGridEdited) {
                            this.modalConfirm.open();
                        }
                        else {
                            this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.SORT_DATAGRID, this.sortOptions);
                        }
                    },
                    [DataGrid_1.default.Event.ROW_SELECTION_CHANGED]: () => {
                        setTimeout(() => {
                            this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.UPDATE_TOTAL);
                        }, 100);
                    },
                    [DataGrid_1.default.Event.CELL_UPDATE]: (args) => {
                        var _a, _b;
                        const cell = args.arguments.cell;
                        if (cell.column._name === types_1.InstallmentsGridFields.Fine || cell.column._name === types_1.InstallmentsGridFields.Interest) {
                            if (args.operation === "valueChanged") {
                                const fine = ((_a = cell.row.getCell(types_1.InstallmentsGridFields.Fine)) === null || _a === void 0 ? void 0 : _a._value) || 0;
                                const interest = ((_b = cell.row.getCell(types_1.InstallmentsGridFields.Interest)) === null || _b === void 0 ? void 0 : _b._value) || 0;
                                cell.row
                                    .getCell(types_1.InstallmentsGridFields.TotalAmount)
                                    .setValue((0, formatLib_1.formatCurrencyValue)((0, roundingLib_1.sum)((0, formatLib_1.parseCurrencyValue)(fine), (0, formatLib_1.parseCurrencyValue)(interest))));
                            }
                            else if (args.operation === "modeChanged" && !args.arguments.currentEditMode) {
                                this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.UPDATE_TOTAL);
                            }
                        }
                        if (args.operation === "valueChanged" && !this.isGridEdited) {
                            this.checkIfEditableColumnsChanged(args);
                        }
                    },
                    [DataGrid_1.default.Event.ROW_UPDATE]: (args) => {
                        const { row } = args.arguments;
                        if (row) {
                            const amountCell = row.getCell(types_1.InstallmentsGridFields.AmountRemaining);
                            const fineCell = row.getCell(types_1.InstallmentsGridFields.Fine);
                            const interestCell = row.getCell(types_1.InstallmentsGridFields.Interest);
                            const totalAmountCell = row.getCell(types_1.InstallmentsGridFields.TotalAmount);
                            const fineValue = (0, formatLib_1.parseCurrencyValue)((fineCell === null || fineCell === void 0 ? void 0 : fineCell._value) || 0);
                            const interestValue = (0, formatLib_1.parseCurrencyValue)((interestCell === null || interestCell === void 0 ? void 0 : interestCell._value) || 0);
                            if (amountCell) {
                                const amountValue = (0, formatLib_1.parseCurrencyValue)((amountCell === null || amountCell === void 0 ? void 0 : amountCell._value) || 0);
                                amountCell.setValue((0, formatLib_1.formatCurrencyValue)(amountValue));
                            }
                            if (fineCell) {
                                fineCell.setValue((0, formatLib_1.formatCurrencyValue)(fineValue));
                            }
                            if (interestCell) {
                                interestCell.setValue((0, formatLib_1.formatCurrencyValue)(interestValue));
                            }
                            if (totalAmountCell) {
                                totalAmountCell.setValue((0, formatLib_1.formatCurrencyValue)((0, roundingLib_1.sum)(fineValue, interestValue)));
                            }
                        }
                    }
                }
            });
            this.addDataGridColumns();
            this.dataGridPagination = new Pagination_1.default({
                automationId: "pagination",
                pages: {
                    rowsCount: 0,
                    rowsPerPage: exports.PAGE_SIZE
                },
                navigation: {
                    buttons: {
                        firstPage: false,
                        lastPage: false,
                        previousPage: true,
                        nextPage: true
                    }
                },
                rowsCounter: 0,
                on: {
                    [Pagination_1.default.Event.SELECTED_PAGE_CHANGED]: ({ currentIndex }) => {
                        if (currentIndex > this.previousIndexPage) {
                            this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.PAGE_CHANGED, { page: currentIndex, sort: this.sortOptions });
                            this.previousIndexPage = currentIndex;
                        }
                        this.dataGrid.pageNumber = currentIndex;
                    }
                },
                rootStyle: {
                    "padding-right": "10px"
                }
            });
            this.dataGridPanel = StackPanel_1.default.vertical({
                automationId: "data-grid-panel",
                items: [
                    { component: this.dataGridPagination, options: { selfAlignment: StackPanel_1.default.SelfAlignment.END } },
                    new ContentPanel_1.default({
                        automationId: "data-grid-content-panel",
                        content: this.dataGrid
                    })
                ]
            });
            this.modalConfirm = Modal_1.default.createConfirm({
                owner: this.dataGridPanel,
                title: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_SORT_CONFIRMATION_DIALOG_TITLE),
                size: Modal_1.default.Size.SMALL,
                content: new StackPanel_1.default({
                    automationId: "confirmation-modal-stack-panel",
                    outerGap: StackPanel_1.default.GapSize.LARGE,
                    items: [new Text_1.default(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_SORT_CONFIRMATION_DIALOG_MSG))]
                }),
                onOk: () => {
                    this.isGridEdited = false;
                    this.fireEvent(events_1.FINANCE_CHARGE_EVENTS.SORT_DATAGRID, this.sortOptions);
                    this.modalConfirm.close();
                },
                onCancel: () => this.modalConfirm.close()
            });
        }
        checkIfEditableColumnsChanged(args) {
            const cell = args.arguments.cell;
            const params = args.arguments;
            this.isGridEdited =
                (cell.column._name === types_1.InstallmentsGridFields.Selection && params.oldValue !== params.currentValue) ||
                    (cell.column._name === types_1.InstallmentsGridFields.Fine &&
                        params.oldValue &&
                        (0, formatLib_1.parseCurrencyValue)(params.oldValue) !== (0, formatLib_1.parseCurrencyValue)(params.currentValue)) ||
                    (cell.column._name === types_1.InstallmentsGridFields.Interest &&
                        params.oldValue &&
                        (0, formatLib_1.parseCurrencyValue)(params.oldValue) !== (0, formatLib_1.parseCurrencyValue)(params.currentValue)) ||
                    (cell.column._name === types_1.InstallmentsGridFields.PaymentDate &&
                        params.oldValue &&
                        (0, utils_1.formatUifDateToIso)(params.oldValue) !== (0, utils_1.formatUifDateToIso)(params.currentValue));
        }
        addDataGridColumns() {
            this.dataGrid.addColumn({
                automationId: "grid-selection",
                name: types_1.InstallmentsGridFields.Selection,
                binding: types_1.InstallmentsGridFields.Selection,
                type: DataGrid_1.default.ColumnType.SELECTION,
                editable: true,
                stretchFactor: 1,
                sortable: false
            });
            this.dataGrid.addColumn({
                automationId: "grid-invoice",
                name: types_1.InstallmentsGridFields.Invoice,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_INVOICE_COLUMN),
                binding: types_1.InstallmentsGridFields.Transaction,
                type: DataGrid_1.default.ColumnType.LINK,
                visible: this.isFinanceChargeSale(),
                editable: false,
                stretchFactor: 3
            });
            this.dataGrid.addColumn({
                automationId: "grid-vendor-bill",
                name: types_1.InstallmentsGridFields.VendorBill,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_PURCHASE_BILL_COLUMN),
                binding: types_1.InstallmentsGridFields.Transaction,
                type: DataGrid_1.default.ColumnType.LINK,
                visible: this.isFinanceChargePurchase(),
                editable: false,
                stretchFactor: 2
            });
            this.dataGrid.addColumn({
                automationId: "grid-customer",
                name: types_1.InstallmentsGridFields.Customer,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_CUSTOMER_COLUMN),
                binding: types_1.InstallmentsGridFields.Entity,
                type: DataGrid_1.default.ColumnType.LINK,
                visible: this.isFinanceChargeSale(),
                editable: false,
                stretchFactor: 6
            });
            this.dataGrid.addColumn({
                automationId: "grid-vendor",
                name: types_1.InstallmentsGridFields.Vendor,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_PURCHASE_VENDOR_COLUMN),
                binding: types_1.InstallmentsGridFields.Entity,
                type: DataGrid_1.default.ColumnType.LINK,
                visible: this.isFinanceChargePurchase(),
                editable: false,
                stretchFactor: 6
            });
            this.dataGrid.addColumn({
                automationId: "grid-installment",
                name: types_1.InstallmentsGridFields.Installment,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_INSTALLMENT_COLUMN),
                binding: types_1.InstallmentsGridFields.Installment,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 4
            });
            this.dataGrid.addColumn({
                automationId: "grid-due-date",
                name: types_1.InstallmentsGridFields.DueDate,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_DUEDATE_COLUMN),
                binding: types_1.InstallmentsGridFields.DueDate,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 3
            });
            this.dataGrid.addColumn({
                automationId: "grid-payment-date",
                name: types_1.InstallmentsGridFields.PaymentDate,
                binding: types_1.InstallmentsGridFields.PaymentDate,
                type: DataGrid_1.default.ColumnType.DATE_PICKER,
                editable: true,
                sortable: false,
                stretchFactor: 3,
                headerContent: () => (0, utils_1.createEditableColumnHeader)(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_PAYMENTDATE_COLUMN), "grid-payment-date")
            });
            this.dataGrid.addColumn({
                automationId: "grid-amount",
                name: types_1.InstallmentsGridFields.AmountRemaining,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_AMOUNT_COLUMN),
                binding: types_1.InstallmentsGridFields.AmountRemaining,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 4,
                horizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                headerHorizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT
            });
            this.dataGrid.addColumn({
                automationId: "grid-fine",
                name: types_1.InstallmentsGridFields.Fine,
                binding: types_1.InstallmentsGridFields.Fine,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: true,
                mandatory: true,
                stretchFactor: 4,
                sortable: false,
                horizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                headerHorizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                decorator: {
                    onCellUpdate: (args) => (0, utils_1.formatCellValue)(args, types_1.InstallmentsGridFields.Fine, this.dataGrid)
                },
                widgetOptions: {
                    keyValidator: (args) => /\d|\./.test(args.char)
                },
                headerContent: () => (0, utils_1.createEditableColumnHeader)(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_FINE_COLUMN), "grid-fine")
            });
            this.dataGrid.addColumn({
                automationId: "grid-interest",
                name: types_1.InstallmentsGridFields.Interest,
                binding: types_1.InstallmentsGridFields.Interest,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: true,
                mandatory: true,
                sortable: false,
                stretchFactor: 4,
                horizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                headerHorizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                decorator: {
                    onCellUpdate: (args) => (0, utils_1.formatCellValue)(args, types_1.InstallmentsGridFields.Interest, this.dataGrid)
                },
                widgetOptions: {
                    keyValidator: (args) => /\d|\./.test(args.char)
                },
                headerContent: () => (0, utils_1.createEditableColumnHeader)(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_INTEREST_COLUMN), "grid-interest")
            });
            this.dataGrid.addColumn({
                automationId: "grid-total-amount",
                name: types_1.InstallmentsGridFields.TotalAmount,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_FINE_INTEREST_COLUMN),
                binding: types_1.InstallmentsGridFields.TotalAmount,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                sortable: false,
                stretchFactor: 4
            });
        }
        refreshGrid(installments) {
            if (installments.length === 0) {
                this.isGridEdited = false;
                this.gridDataSource.clear();
            }
            this.gridDataSource.add({ items: installments });
        }
        setLoaderVisible(visible) {
            this.dataGrid.setLoaderVisible(visible);
        }
        setPaginationRowCount(rowCount) {
            this.dataGridPagination.setRowsCount(rowCount, { reason: null });
            this.dataGridPagination.rowsCounter = rowCount;
        }
        setPaginationPreviousIndex(paginationIndex) {
            this.previousIndexPage = paginationIndex;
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
            return this.dataGridPanel;
        }
        _onCreateView() {
            return this.render();
        }
    }
    exports.default = InstallmentsGridPresenter;
});
