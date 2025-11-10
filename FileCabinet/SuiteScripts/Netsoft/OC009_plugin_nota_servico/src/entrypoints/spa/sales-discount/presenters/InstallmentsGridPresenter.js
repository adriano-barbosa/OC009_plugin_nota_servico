/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "n/ui/compounds/app/Presenter", "n/ui/compounds/component/Pagination", "n/ui/widgets/data/ArrayDataSource", "n/ui/widgets/toolkit/DataGrid", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/datagrid/GridColumn", "n/ui/widgets/toolkit/ContentPanel", "n/ui/widgets/toolkit/datagrid/GridCell", "n/ui/widgets/toolkit/Modal", "n/ui/widgets/toolkit/Text", "n/ui/widgets/toolkit/Button", "../../services/translationService", "../../types", "../../utils", "../../../../lib/formatLib", "../../../../lib/roundingLib", "../../../../const/translationKeys", "../enum/events"], function (require, exports, tslib_1, Presenter_1, Pagination_1, ArrayDataSource_1, DataGrid_1, StackPanel_1, GridColumn_1, ContentPanel_1, GridCell_1, Modal_1, Text_1, Button_1, translationService, types_1, utils_1, formatLib_1, roundingLib_1, translationKeys_1, events_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PAGE_SIZE = void 0;
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    Pagination_1 = tslib_1.__importDefault(Pagination_1);
    ArrayDataSource_1 = tslib_1.__importDefault(ArrayDataSource_1);
    DataGrid_1 = tslib_1.__importDefault(DataGrid_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    GridColumn_1 = tslib_1.__importDefault(GridColumn_1);
    ContentPanel_1 = tslib_1.__importDefault(ContentPanel_1);
    GridCell_1 = tslib_1.__importDefault(GridCell_1);
    Modal_1 = tslib_1.__importDefault(Modal_1);
    Text_1 = tslib_1.__importDefault(Text_1);
    Button_1 = tslib_1.__importDefault(Button_1);
    translationService = tslib_1.__importStar(translationService);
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
            this.modalSortConfirm = null;
            this.confirmButton = null;
            this.cancelButton = null;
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
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_NO_RECORD_MESSAGE_GRID),
                sortable: true,
                on: {
                    [DataGrid_1.default.Event.CELL_UPDATE]: (args) => {
                        var _a, _b;
                        const cell = args.arguments.cell;
                        if (cell.column._name === types_1.InstallmentsGridFields.Discount) {
                            if (args.operation === "valueChanged") {
                                const discount = ((_a = cell.row.getCell(types_1.InstallmentsGridFields.Discount)) === null || _a === void 0 ? void 0 : _a._value) || 0;
                                const originalAmountRemaining = ((_b = cell.row.getCell(types_1.InstallmentsGridFields.AmountRemaining)) === null || _b === void 0 ? void 0 : _b._value) || 0;
                                cell.row
                                    .getCell(types_1.InstallmentsGridFields.AmountAfterDiscount)
                                    .setValue((0, formatLib_1.formatCurrencyValue)((0, roundingLib_1.minus)((0, formatLib_1.parseCurrencyValue)(originalAmountRemaining), (0, formatLib_1.parseCurrencyValue)(discount))));
                                this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.UPDATE_TOTAL);
                            }
                        }
                        this.handleRowSelection(args);
                        this.handleDiscountWarningStatus(args);
                        if (args.operation === "valueChanged" && !this.isGridEdited) {
                            this.checkIfEditableColumnsChanged(args);
                        }
                    },
                    [DataGrid_1.default.Event.ROW_SELECTION_CHANGED]: () => {
                        setTimeout(() => {
                            this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.UPDATE_TOTAL);
                        }, 100);
                    },
                    [DataGrid_1.default.Event.ROW_UPDATE]: (args) => {
                        const { row } = args.arguments;
                        if (row) {
                            const amountCell = row.getCell(types_1.InstallmentsGridFields.AmountRemaining);
                            const amountAfterDiscountCell = row.getCell(types_1.InstallmentsGridFields.AmountAfterDiscount);
                            const amountValue = (0, formatLib_1.parseCurrencyValue)((amountCell === null || amountCell === void 0 ? void 0 : amountCell._value) || 0);
                            const amountAfterDiscountValue = (0, formatLib_1.parseCurrencyValue)((amountAfterDiscountCell === null || amountAfterDiscountCell === void 0 ? void 0 : amountAfterDiscountCell._value) || 0);
                            if (amountCell) {
                                amountCell.setValue((0, formatLib_1.formatCurrencyValue)(amountValue));
                            }
                            if (amountAfterDiscountCell) {
                                amountAfterDiscountCell.setValue((0, formatLib_1.formatCurrencyValue)(amountAfterDiscountValue));
                            }
                        }
                    },
                    [DataGrid_1.default.Event.SORT]: (args) => {
                        this.sortOptions = (0, utils_1.buildSortOption)(args);
                        if (this.isGridEdited) {
                            this.modalSortConfirm.open();
                        }
                        else {
                            this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.SORT_DATAGRID, this.sortOptions);
                        }
                    }
                }
            });
            this.addDataGridColumns();
            this.dataGridPagination = new Pagination_1.default({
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
                            this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.PAGE_CHANGED, { page: currentIndex, sort: this.sortOptions });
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
                        content: this.dataGrid
                    })
                ]
            });
            this.confirmButton = new Button_1.default({
                automationId: "confirm-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SALES_DISCOUNT_SPA_CONFIRMATION_MODAL_YES),
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.PRIMARY
            });
            this.cancelButton = new Button_1.default({
                automationId: "cancel-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SALES_DISCOUNT_SPA_CONFIRMATION_MODAL_NO),
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.SECONDARY
            });
            this.modalSortConfirm = Modal_1.default.createConfirm({
                owner: this.dataGridPanel,
                title: translationService.getTranslation(translationKeys_1.TranslationKeys.SALES_DISCOUNT_SPA_SORT_CONFIRMATION_MODAL_TITLE),
                size: Modal_1.default.Size.SMALL,
                content: StackPanel_1.default.vertical({
                    automationId: "confirm-modal-panel",
                    outerGap: StackPanel_1.default.GapSize.LARGE,
                    items: [
                        new Text_1.default({
                            automationId: "confirmation-dialog-text",
                            text: translationService.getTranslation(translationKeys_1.TranslationKeys.SALES_DISCOUNT_SPA_SORT_CONFIRMATION_MODAL_MSG)
                        })
                    ]
                }),
                buttons: [this.confirmButton, this.cancelButton]
            });
            this.confirmButton.action = () => {
                this.isGridEdited = false;
                this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.SET_GRID_EDITED_FLAG, this.isGridEdited);
                this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.SORT_DATAGRID, this.sortOptions);
                this.modalSortConfirm.close();
            };
            this.cancelButton.action = () => this.modalSortConfirm.close();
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
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_INVOICE_COLUMN),
                binding: types_1.InstallmentsGridFields.Invoice,
                type: DataGrid_1.default.ColumnType.LINK,
                editable: false,
                stretchFactor: 2
            });
            this.dataGrid.addColumn({
                automationId: "grid-customer",
                name: types_1.InstallmentsGridFields.Customer,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_CUSTOMER_COLUMN),
                binding: types_1.InstallmentsGridFields.Customer,
                type: DataGrid_1.default.ColumnType.LINK,
                editable: false,
                stretchFactor: 4
            });
            this.dataGrid.addColumn({
                automationId: "grid-installment",
                name: types_1.InstallmentsGridFields.Installment,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_INSTALLMENT_COLUMN),
                binding: types_1.InstallmentsGridFields.Installment,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 2
            });
            this.dataGrid.addColumn({
                automationId: "grid-due-date",
                name: types_1.InstallmentsGridFields.DueDate,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_DUE_DATE_COLUMN),
                binding: types_1.InstallmentsGridFields.DueDate,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 2
            });
            this.dataGrid.addColumn({
                automationId: "grid-payment-method",
                name: types_1.InstallmentsGridFields.PaymentMethod,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_PAYMENT_AMOUNT_COLUMN),
                binding: types_1.InstallmentsGridFields.PaymentMethod,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                sortable: false,
                stretchFactor: 4
            });
            this.dataGrid.addColumn({
                automationId: "grid-amount",
                name: types_1.InstallmentsGridFields.AmountRemaining,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_AMOUNT_DUE_COLUMN),
                binding: types_1.InstallmentsGridFields.AmountRemaining,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 3,
                horizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                headerHorizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT
            });
            this.dataGrid.addColumn({
                automationId: "grid-discount",
                name: types_1.InstallmentsGridFields.Discount,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_DISCOUNT_COLUMN),
                binding: types_1.InstallmentsGridFields.Discount,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: true,
                sortable: false,
                stretchFactor: 3,
                horizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                headerHorizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                decorator: {
                    onCellUpdate: (args) => (0, utils_1.formatCellValue)(args, types_1.InstallmentsGridFields.Fine, this.dataGrid)
                },
                widgetOptions: {
                    keyValidator: (args) => /\d|\./.test(args.char)
                },
                headerContent: () => (0, utils_1.createEditableColumnHeader)(translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_DISCOUNT_COLUMN), "grid-discount", true)
            });
            this.dataGrid.addColumn({
                automationId: "grid-amount",
                name: types_1.InstallmentsGridFields.AmountAfterDiscount,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_SPA_AMOUNT_AFTER_DISCOUNT_COLUMN),
                binding: types_1.InstallmentsGridFields.AmountAfterDiscount,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 3,
                horizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                headerHorizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT
            });
        }
        refreshGrid(installments) {
            if (installments.length === 0) {
                this.isGridEdited = false;
                this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.SET_GRID_EDITED_FLAG, this.isGridEdited);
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
        handleDiscountWarningStatus(args) {
            const cell = args.arguments.cell;
            if (args.operation === "valueChanged") {
                const discountCell = cell.row.getCell(types_1.InstallmentsGridFields.Discount);
                const discountCellValue = cell.row.getCell(types_1.InstallmentsGridFields.Discount)._value;
                const isSelected = cell.row.getCell(types_1.InstallmentsGridFields.Selection)._value;
                if (!discountCellValue && isSelected) {
                    discountCell.status = GridCell_1.default.Status.WARNING;
                    discountCell.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.SALES_DISCOUNT_SPA_INVALID_DISCOUNT);
                }
                else {
                    discountCell.status = GridCell_1.default.Status.NONE;
                    discountCell.statusMessage = "";
                }
            }
        }
        checkIfEditableColumnsChanged(args) {
            const cell = args.arguments.cell;
            const params = args.arguments;
            this.isGridEdited =
                (cell.column._name === types_1.InstallmentsGridFields.Selection && params.oldValue !== params.currentValue) ||
                    (cell.column._name === types_1.InstallmentsGridFields.Discount && params.oldValue !== params.currentValue);
            this.fireEvent(events_1.SALES_DISCOUNT_EVENTS.SET_GRID_EDITED_FLAG, this.isGridEdited);
        }
        displayModalUnsetDiscountConfirmAsync() {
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
                    owner: this.dataGridPanel,
                    title: translationService.getTranslation(translationKeys_1.TranslationKeys.SALES_DISCOUNT_SPA_DISCARD_DISCOUNT_CONFIRMATION_MODAL_TITLE),
                    size: Modal_1.default.Size.SMALL,
                    content: StackPanel_1.default.vertical({
                        automationId: "modal-unset-content-panel",
                        outerGap: StackPanel_1.default.GapSize.LARGE,
                        items: [
                            new Text_1.default({
                                automationId: "modal-unset-text",
                                text: translationService.getTranslation(translationKeys_1.TranslationKeys.SALES_DISCOUNT_SPA_DISCARD_DISCOUNT_CONFIRMATION_MODAL_MSG)
                            })
                        ]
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
        async handleRowSelection(args) {
            var _a, _b;
            const cell = args.arguments.cell;
            if (args.operation === "valueChanged" && cell.column._name === types_1.InstallmentsGridFields.Selection) {
                const selectionValue = (_a = cell.row.getCell(types_1.InstallmentsGridFields.Selection)) === null || _a === void 0 ? void 0 : _a._value;
                const discountValue = (_b = cell.row.getCell(types_1.InstallmentsGridFields.Discount)) === null || _b === void 0 ? void 0 : _b._value;
                if (!selectionValue && discountValue) {
                    const modalResult = await this.displayModalUnsetDiscountConfirmAsync();
                    if (modalResult) {
                        cell.row.getCell(types_1.InstallmentsGridFields.Discount).setValue("");
                    }
                    else {
                        cell.row.getCell(types_1.InstallmentsGridFields.Selection).setValue(true);
                    }
                }
            }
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
