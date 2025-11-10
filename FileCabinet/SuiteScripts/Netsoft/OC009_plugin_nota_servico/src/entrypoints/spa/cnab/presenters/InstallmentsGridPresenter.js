/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../../../../const/translationKeys", "../../../../lib/formatLib", "../enum/events", "../../utils", "../../types", "../../../../lib/roundingLib", "n/ui/widgets/toolkit/DataGrid", "n/ui/widgets/toolkit/datagrid/GridCell", "n/ui/compounds/component/Pagination", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/ContentPanel", "n/ui/compounds/app/Presenter", "n/ui/widgets/toolkit/datagrid/GridColumn", "n/ui/widgets/data/ArrayDataSource", "../../services/translationService", "n/ui/widgets/toolkit/Image", "n/ui/widgets/toolkit/Modal", "n/ui/widgets/image/SystemIcon", "n/ui/widgets/toolkit/FormattedText", "n/ui/widgets/Decorator", "n/ui/widgets/toolkit/Text", "n/ui/widgets/toolkit/Button", "n/ui/classes/Date", "../../constants", "n/ui/widgets/toolkit/Heading"], function (require, exports, tslib_1, translationKeys_1, formatLib_1, events_1, utils_1, types_1, roundingLib_1, DataGrid_1, GridCell_1, Pagination_1, StackPanel_1, ContentPanel_1, Presenter_1, GridColumn_1, ArrayDataSource_1, translationService, Image_1, Modal_1, SystemIcon_1, FormattedText_1, Decorator_1, Text_1, Button_1, Date_1, constants_1, Heading_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PAGE_SIZE = void 0;
    DataGrid_1 = tslib_1.__importDefault(DataGrid_1);
    GridCell_1 = tslib_1.__importDefault(GridCell_1);
    Pagination_1 = tslib_1.__importDefault(Pagination_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    ContentPanel_1 = tslib_1.__importDefault(ContentPanel_1);
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    GridColumn_1 = tslib_1.__importDefault(GridColumn_1);
    ArrayDataSource_1 = tslib_1.__importDefault(ArrayDataSource_1);
    translationService = tslib_1.__importStar(translationService);
    Image_1 = tslib_1.__importDefault(Image_1);
    Modal_1 = tslib_1.__importDefault(Modal_1);
    SystemIcon_1 = tslib_1.__importDefault(SystemIcon_1);
    FormattedText_1 = tslib_1.__importDefault(FormattedText_1);
    Decorator_1 = tslib_1.__importDefault(Decorator_1);
    Text_1 = tslib_1.__importDefault(Text_1);
    Button_1 = tslib_1.__importDefault(Button_1);
    Date_1 = tslib_1.__importDefault(Date_1);
    Heading_1 = tslib_1.__importDefault(Heading_1);
    exports.PAGE_SIZE = 100;
    class InstallmentsGridPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.dataGrid = null;
            this.dataGridPanel = null;
            this.dataGridColumns = [];
            this.dataGridPagination = null;
            this.dataGridPaginationBottom = null;
            this.isGridEdited = false;
            this.gridDataSource = new ArrayDataSource_1.default([]);
            this.summaryTotals = null;
            this.summaryTotalsBottom = null;
            this.dueDateFormattedText = new FormattedText_1.default({
                automationId: "due-date-formatted-text",
                text: "*",
                decorator: Decorator_1.default.font({ color: Decorator_1.default.Color.DANGER }),
                visible: false
            });
            this.dueDateEditableImage = new Image_1.default({
                automationId: "due-date-image",
                image: SystemIcon_1.default.EDIT,
                size: Image_1.default.Size.M,
                visible: false
            });
            this.previousIndexPage = 0;
            this.sortOptions = null;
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
                columns: this.dataGridColumns,
                editable: true,
                actionBarVisible: false,
                paging: true,
                pageSize: exports.PAGE_SIZE,
                pageNumber: 0,
                clearSelectionWhenUnbound: false,
                maxViewportHeight: 40000,
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SEARCH_NOT_EXECUTED_PLACEHOLDER),
                sortable: true,
                on: {
                    [DataGrid_1.default.Event.SORT]: (args) => {
                        this.sortOptions = (0, utils_1.buildSortOption)(args);
                        if (this.isGridEdited) {
                            this.modalSortConfirm.open();
                        }
                        else {
                            this.fireEvent(events_1.CNAB_EVENTS.SORT_DATAGRID, this.sortOptions);
                        }
                    },
                    [DataGrid_1.default.Event.ROW_SELECTION_CHANGED]: () => {
                        setTimeout(() => {
                            this.fireEvent(events_1.CNAB_EVENTS.UPDATE_FOOTER_CONTENT);
                        }, 100);
                    },
                    [DataGrid_1.default.Event.ROW_UPDATE]: (args) => {
                        const { row } = args.arguments;
                        if (row) {
                            const fineCell = row.getCell(types_1.InstallmentsGridFields.Fine);
                            const interestCell = row.getCell(types_1.InstallmentsGridFields.Interest);
                            if (fineCell) {
                                const fineValue = (0, formatLib_1.parseCurrencyValue)((fineCell === null || fineCell === void 0 ? void 0 : fineCell._value) || 0);
                                fineCell.setValue((0, formatLib_1.formatCurrencyValue)(fineValue));
                            }
                            if (interestCell) {
                                const interestsValue = (0, formatLib_1.parseCurrencyValue)((interestCell === null || interestCell === void 0 ? void 0 : interestCell._value) || 0);
                                interestCell.setValue((0, formatLib_1.formatCurrencyValue)(interestsValue));
                            }
                        }
                    },
                    [DataGrid_1.default.Event.CELL_UPDATE]: (args) => {
                        var _a, _b, _c, _d, _e;
                        const cell = args.arguments.cell;
                        if (cell.column._name === types_1.InstallmentsGridFields.Fine || cell.column._name === types_1.InstallmentsGridFields.Interest) {
                            if (args.operation === "valueChanged") {
                                const transaction = ((_a = cell.row.getCell(types_1.InstallmentsGridFields.Transaction)) === null || _a === void 0 ? void 0 : _a._value) || null;
                                if (transaction) {
                                    const fine = ((_b = cell.row.getCell(types_1.InstallmentsGridFields.Fine)) === null || _b === void 0 ? void 0 : _b._value) || 0;
                                    const interest = ((_c = cell.row.getCell(types_1.InstallmentsGridFields.Interest)) === null || _c === void 0 ? void 0 : _c._value) || 0;
                                    const originalAmountRemaining = ((_d = cell.row.getCell(types_1.InstallmentsGridFields.OriginalAmountRemaining)) === null || _d === void 0 ? void 0 : _d._value) || 0;
                                    const hasInstallmentsSupport = ((_e = cell.row.getCell(types_1.InstallmentsGridFields.HasInstallmentsSupport)) === null || _e === void 0 ? void 0 : _e._value) || false;
                                    cell.enabled = hasInstallmentsSupport;
                                    cell.editMode = !hasInstallmentsSupport;
                                    cell.row
                                        .getCell(types_1.InstallmentsGridFields.AmountRemaining)
                                        .setValue((0, formatLib_1.formatCurrencyValue)((0, roundingLib_1.sum)((0, formatLib_1.parseCurrencyValue)(originalAmountRemaining), (0, formatLib_1.parseCurrencyValue)(fine), (0, formatLib_1.parseCurrencyValue)(interest))));
                                    this.fireEvent(events_1.CNAB_EVENTS.UPDATE_FOOTER_CONTENT);
                                }
                            }
                        }
                        this.handleRowSelection(args);
                        this.handleDueDateChanged(args);
                        if (args.operation === "valueChanged" && !this.isGridEdited) {
                            this.checkIfEditableColumnsChanged(args);
                        }
                    }
                }
            });
            this.addDataGridColumns();
            this.dataGridPagination = new Pagination_1.default({
                automationId: "data-grid-pagination",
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
                            this.fireEvent(events_1.CNAB_EVENTS.PAGE_CHANGED, { page: currentIndex, sort: this.sortOptions });
                            this.previousIndexPage = currentIndex;
                        }
                        this.dataGridPaginationBottom.setSelectedPageIndex(currentIndex, { reason: "topChanged" });
                        this.dataGrid.pageNumber = currentIndex;
                    }
                },
                rootStyle: {
                    "padding-right": "10px"
                }
            });
            this.dataGridPaginationBottom = new Pagination_1.default({
                automationId: "data-grid-pagination-bottom",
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
                            this.fireEvent(events_1.CNAB_EVENTS.PAGE_CHANGED, { page: currentIndex, sort: this.sortOptions });
                            this.previousIndexPage = currentIndex;
                        }
                        this.dataGridPagination.setSelectedPageIndex(currentIndex, { reason: "bottomChanged" });
                        this.dataGrid.pageNumber = currentIndex;
                    }
                },
                rootStyle: {
                    "padding-right": "10px"
                }
            });
            this.summaryTotals = new Heading_1.default({
                automationId: "total-text",
                content: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_TOTAL_SUMMARY, ["0", "0", "0"]),
                type: Heading_1.default.Type.SMALL_HEADING
            });
            this.summaryTotalsBottom = new Heading_1.default({
                automationId: "total-text",
                content: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_TOTAL_SUMMARY, ["0", "0", "0"]),
                type: Heading_1.default.Type.SMALL_HEADING
            });
            this.confirmButton = new Button_1.default({
                automationId: "confirm-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_CONFIRM_MODAL_YES),
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.PRIMARY
            });
            this.cancelButton = new Button_1.default({
                automationId: "cancel-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_CONFIRM_MODAL_NO),
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.SECONDARY
            });
            this.dataGridPanel = StackPanel_1.default.vertical({
                automationId: "data-grid-panel",
                items: [
                    StackPanel_1.default.horizontal({
                        automationId: "horizontal-grid-top-panel",
                        items: [
                            { component: this.summaryTotals },
                            { component: this.dataGridPagination, options: { selfAlignment: StackPanel_1.default.SelfAlignment.END } }
                        ],
                        alignment: StackPanel_1.default.Alignment.START,
                        justification: StackPanel_1.default.Justification.SPACE_BETWEEN,
                        rootStyle: {
                            "margin-left": "10px"
                        }
                    }),
                    new ContentPanel_1.default({
                        automationId: "data-grid-panel-content",
                        content: this.dataGrid
                    }),
                    StackPanel_1.default.horizontal({
                        automationId: "horizontal-grid-bottom-panel",
                        items: [
                            { component: this.summaryTotalsBottom },
                            { component: this.dataGridPaginationBottom, options: { selfAlignment: StackPanel_1.default.SelfAlignment.END } }
                        ],
                        alignment: StackPanel_1.default.Alignment.START,
                        justification: StackPanel_1.default.Justification.SPACE_BETWEEN,
                        rootStyle: {
                            "margin-left": "10px"
                        }
                    })
                ]
            });
            this.modalSortConfirm = Modal_1.default.createConfirm({
                owner: this.dataGridPanel,
                title: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SORT_CONFIRMATION_DIALOG_TITLE),
                size: Modal_1.default.Size.SMALL,
                content: StackPanel_1.default.vertical({
                    automationId: "confirm-modal-panel",
                    outerGap: StackPanel_1.default.GapSize.LARGE,
                    items: [
                        new Text_1.default({
                            automationId: "confirmation-dialog-text",
                            text: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SORT_CONFIRMATION_DIALOG_MSG)
                        })
                    ]
                }),
                buttons: [this.confirmButton, this.cancelButton]
            });
            this.confirmButton.action = () => {
                this.isGridEdited = false;
                this.fireEvent(events_1.CNAB_EVENTS.SET_GRID_EDITED_FLAG, this.isGridEdited);
                this.fireEvent(events_1.CNAB_EVENTS.SORT_DATAGRID, this.sortOptions);
                this.modalSortConfirm.close();
            };
            this.cancelButton.action = () => this.modalSortConfirm.close();
        }
        async handleRowSelection(args) {
            var _a, _b, _c;
            const cell = args.arguments.cell;
            if (args.operation === "valueChanged" && cell.column._name === types_1.InstallmentsGridFields.Selection && this.dueDateEditableImage.visible) {
                const selectionValue = (_a = cell.row.getCell(types_1.InstallmentsGridFields.Selection)) === null || _a === void 0 ? void 0 : _a._value;
                const originalDueDateValue = (_b = cell.row.getCell(types_1.InstallmentsGridFields.OriginalDueDate)) === null || _b === void 0 ? void 0 : _b._value;
                const dueDate = cell.row.getCell(types_1.InstallmentsGridFields.DueDate);
                dueDate.acceptChanges();
                if (!selectionValue && ((_c = dueDate === null || dueDate === void 0 ? void 0 : dueDate._value) === null || _c === void 0 ? void 0 : _c.toString()) != (originalDueDateValue === null || originalDueDateValue === void 0 ? void 0 : originalDueDateValue.toString())) {
                    const modalResult = await this.displayModalUnsetDateConfirmAsync();
                    if (modalResult) {
                        cell.row.getCell(types_1.InstallmentsGridFields.DueDate).setValue(originalDueDateValue);
                    }
                    else {
                        cell.row.getCell(types_1.InstallmentsGridFields.Selection).setValue(true);
                    }
                }
                else {
                    this.handleDueDateWarningStatus(cell);
                }
            }
        }
        displayModalUnsetDateConfirmAsync() {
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
                    owner: this.dataGridPanel,
                    title: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_UNSET_DATE_CONFIRMATION_DIALOG_TITLE),
                    size: Modal_1.default.Size.SMALL,
                    content: StackPanel_1.default.vertical({
                        automationId: "modal-unset-content-panel",
                        outerGap: StackPanel_1.default.GapSize.LARGE,
                        items: [
                            new Text_1.default({
                                automationId: "modal-unset-text",
                                text: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_UNSET_DATE_CONFIRMATION_DIALOG_MSG)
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
        handleDueDateChanged(args) {
            const cell = args.arguments.cell;
            if (args.operation !== "valueChanged" || cell.column._name !== types_1.InstallmentsGridFields.DueDate || !this.dueDateEditableImage.visible)
                return;
            this.fireEvent(events_1.CNAB_EVENTS.UPDATE_FOOTER_CONTENT);
            this.handleDueDateWarningStatus(cell);
        }
        handleDueDateWarningStatus(cell) {
            var _a, _b;
            const dueDateCell = cell.row.getCell(types_1.InstallmentsGridFields.DueDate);
            const originalDueDateCell = cell.row.getCell(types_1.InstallmentsGridFields.OriginalDueDate);
            const isSelected = cell.row.getCell(types_1.InstallmentsGridFields.Selection)._value;
            if (!(dueDateCell === null || dueDateCell === void 0 ? void 0 : dueDateCell._value) || (isSelected && ((_a = dueDateCell === null || dueDateCell === void 0 ? void 0 : dueDateCell._value) === null || _a === void 0 ? void 0 : _a.toString()) === ((_b = originalDueDateCell === null || originalDueDateCell === void 0 ? void 0 : originalDueDateCell._value) === null || _b === void 0 ? void 0 : _b.toString()))) {
                dueDateCell.status = GridCell_1.default.Status.WARNING;
                dueDateCell.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_EMPTY_DUE_DATE_CELL_TOOLTIP);
            }
            else {
                dueDateCell.status = GridCell_1.default.Status.NONE;
                dueDateCell.statusMessage = "";
            }
        }
        checkIfEditableColumnsChanged(args) {
            const cell = args.arguments.cell;
            const params = args.arguments;
            this.isGridEdited =
                (cell.column._name === types_1.InstallmentsGridFields.Selection && params.oldValue !== params.currentValue) ||
                    (cell.column._name === types_1.InstallmentsGridFields.DueDate &&
                        params.oldValue &&
                        (0, utils_1.formatUifDateToIso)(params.oldValue) !== (0, utils_1.formatUifDateToIso)(params.currentValue));
            this.fireEvent(events_1.CNAB_EVENTS.SET_GRID_EDITED_FLAG, this.isGridEdited);
        }
        addDataGridColumns() {
            this.dataGrid.addColumn({
                automationId: "grid-selection",
                name: types_1.InstallmentsGridFields.Selection,
                binding: types_1.InstallmentsGridFields.Selection,
                type: DataGrid_1.default.ColumnType.SELECTION,
                editable: true,
                sortable: false,
                stretchFactor: 1
            });
            this.dataGrid.addColumn({
                automationId: "grid-subsidiary",
                name: types_1.InstallmentsGridFields.Subsidiary,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SUBSIDIARY_COLUMN),
                binding: types_1.InstallmentsGridFields.Subsidiary,
                type: DataGrid_1.default.ColumnType.LINK,
                editable: false,
                visible: false,
                stretchFactor: 9
            });
            this.dataGrid.addColumn({
                automationId: "grid-banking-information",
                name: types_1.InstallmentsGridFields.BankingInformation,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_BANKING_INFORMATION_COLUMN),
                binding: types_1.InstallmentsGridFields.BankingInformation,
                type: DataGrid_1.default.ColumnType.LINK,
                editable: false,
                visible: false,
                stretchFactor: 6
            });
            this.dataGrid.addColumn({
                automationId: "grid-transaction",
                name: types_1.InstallmentsGridFields.Transaction,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_TRANSACTION_COLUMN),
                binding: types_1.InstallmentsGridFields.Transaction,
                type: DataGrid_1.default.ColumnType.LINK,
                editable: false,
                stretchFactor: 3
            });
            this.dataGrid.addColumn({
                automationId: "grid-transaction-type",
                name: types_1.InstallmentsGridFields.TransactionType,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_TRANSACTION_TYPE_COLUMN),
                binding: types_1.InstallmentsGridFields.TransactionType,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 3
            });
            this.dataGrid.addColumn({
                automationId: "grid-document-number",
                name: types_1.InstallmentsGridFields.DocumentNumber,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_DOC_NUMBER_COLUMN),
                binding: types_1.InstallmentsGridFields.DocumentNumber,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 3
            });
            this.dataGrid.addColumn({
                automationId: "grid-entity",
                name: types_1.InstallmentsGridFields.Entity,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_ENTITY_COLUMN),
                binding: types_1.InstallmentsGridFields.Entity,
                type: DataGrid_1.default.ColumnType.LINK,
                editable: false,
                stretchFactor: 4
            });
            this.dataGrid.addColumn({
                automationId: "grid-installment",
                name: types_1.InstallmentsGridFields.Installment,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_INSTALLMENT_COLUMN),
                binding: types_1.InstallmentsGridFields.Installment,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 3
            });
            this.dataGrid.addColumn({
                automationId: "grid-payment-method",
                name: types_1.InstallmentsGridFields.PaymentMethod,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PAYMENT_METHOD_COLUMN),
                binding: types_1.InstallmentsGridFields.PaymentMethod,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                sortable: false,
                stretchFactor: 4
            });
            this.dataGrid.addColumn({
                automationId: "grid-due-date",
                name: types_1.InstallmentsGridFields.DueDate,
                binding: types_1.InstallmentsGridFields.DueDate,
                type: DataGrid_1.default.ColumnType.DATE_PICKER,
                widgetOptions: {
                    startDate: Date_1.default.now()
                },
                editable: false,
                stretchFactor: 4,
                headerContent: () => {
                    return this.createDueDateStackPanel();
                }
            });
            this.dataGrid.addColumn({
                automationId: "grid-payment-date",
                name: types_1.InstallmentsGridFields.PaymentDate,
                binding: types_1.InstallmentsGridFields.PaymentDate,
                type: DataGrid_1.default.ColumnType.DATE_PICKER,
                editable: true,
                visible: false,
                sortable: false,
                stretchFactor: 3,
                headerContent: () => (0, utils_1.createEditableColumnHeader)(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_PAYMENTDATE_COLUMN), "grid-payment-date")
            });
            this.dataGrid.addColumn({
                automationId: "grid-fine",
                name: types_1.InstallmentsGridFields.Fine,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_FINE_AMOUNT_COLUMN),
                binding: types_1.InstallmentsGridFields.Fine,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: true,
                visible: false,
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
                headerContent: () => (0, utils_1.createEditableColumnHeader)(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_FINE_AMOUNT_COLUMN), "grid-fine")
            });
            this.dataGrid.addColumn({
                automationId: "grid-interest",
                name: types_1.InstallmentsGridFields.Interest,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_INTEREST_AMOUNT_COLUMN),
                binding: types_1.InstallmentsGridFields.Interest,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: true,
                visible: false,
                sortable: false,
                stretchFactor: 3,
                horizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                headerHorizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                decorator: {
                    onCellUpdate: (args) => (0, utils_1.formatCellValue)(args, types_1.InstallmentsGridFields.Interest, this.dataGrid)
                },
                widgetOptions: {
                    keyValidator: (args) => /\d|\./.test(args.char)
                },
                headerContent: () => (0, utils_1.createEditableColumnHeader)(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_INTEREST_AMOUNT_COLUMN), "grid-interest")
            });
            this.dataGrid.addColumn({
                automationId: "grid-amount",
                name: types_1.InstallmentsGridFields.AmountRemaining,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_AMOUNT_COLUMN),
                binding: types_1.InstallmentsGridFields.AmountRemaining,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 4,
                horizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT,
                headerHorizontalAlignment: GridColumn_1.default.HorizontalAlignment.RIGHT
            });
            // Hidden column to store the original amount remaining - Applicable on CNAB 240 when the amount is added with Fine plus Interest
            this.dataGrid.addColumn({
                automationId: "grid-original-amount",
                label: "hidden-original-amount",
                name: types_1.InstallmentsGridFields.OriginalAmountRemaining,
                binding: types_1.InstallmentsGridFields.OriginalAmountRemaining,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                visible: false
            });
            // Hidden column to store if the transaction has native support for installments
            this.dataGrid.addColumn({
                automationId: "grid-installments-support",
                label: "hidden-grid-installments-support",
                name: types_1.InstallmentsGridFields.HasInstallmentsSupport,
                binding: types_1.InstallmentsGridFields.HasInstallmentsSupport,
                type: DataGrid_1.default.ColumnType.CHECK_BOX,
                editable: false,
                visible: false
            });
            // Hidden column to store original due date value to check if value was changed
            this.dataGrid.addColumn({
                automationId: "grid-original-due-date",
                label: "hidden-original-due-date",
                name: types_1.InstallmentsGridFields.OriginalDueDate,
                binding: types_1.InstallmentsGridFields.OriginalDueDate,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                visible: false
            });
        }
        refreshGrid(installments) {
            if (installments.length === 0) {
                this.isGridEdited = false;
                this.fireEvent(events_1.CNAB_EVENTS.SET_GRID_EDITED_FLAG, this.isGridEdited);
                this.gridDataSource.clear();
            }
            this.gridDataSource.add({ items: installments });
        }
        setValidResultPlaceholder() {
            this.dataGrid.setPlaceholder(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_NO_RECORD_MESSAGE_GRID));
        }
        setInvalidResultPlaceholder() {
            this.dataGrid.setPlaceholder(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_SEARCH_NOT_EXECUTED_PLACEHOLDER));
        }
        setLoaderVisible(visible) {
            this.dataGrid.setLoaderVisible(visible);
        }
        setPaginationRowCount(rowCount) {
            this.dataGridPagination.setRowsCount(rowCount, { reason: null });
            this.dataGridPagination.rowsCounter = rowCount;
            this.dataGridPaginationBottom.setRowsCount(rowCount, { reason: null });
            this.dataGridPaginationBottom.rowsCounter = rowCount;
        }
        setPaginationPreviousIndex(paginationIndex) {
            this.previousIndexPage = paginationIndex;
        }
        setDataGridColumnVisibility(columns) {
            columns.forEach((column) => {
                this.dataGrid.columns[column.index].visible = column.isVisible;
            });
        }
        setDataGridColumnEditability(columns) {
            columns.forEach((column) => {
                this.dataGrid.columns[column.index].editable = column.isEditable;
                if (column.index == constants_1.CnabInstallmentsGridFieldsIndex.DueDate) {
                    this.dueDateEditableImage.setVisible(column.isEditable);
                    this.dueDateFormattedText.setVisible(column.isEditable);
                }
            });
        }
        createDueDateStackPanel() {
            return StackPanel_1.default.horizontal({
                automationId: "due-date-stack-panel",
                outerGap: StackPanel_1.default.GapSize.SMALL,
                itemGap: StackPanel_1.default.GapSize.SMALL,
                alignment: StackPanel_1.default.Alignment.CENTER,
                justification: StackPanel_1.default.Justification.CENTER,
                items: [
                    new Text_1.default({
                        automationId: "due-date-column-text",
                        text: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_DUE_DATE_COLUMN).toUpperCase(),
                        rootStyle: {
                            "font-size": "11px",
                            "font-weight": "600"
                        }
                    }),
                    this.dueDateFormattedText,
                    this.dueDateEditableImage
                ]
            });
        }
        changePageSize(pageSize) {
            this.dataGrid.setPageSize(pageSize);
            this.dataGridPagination.setRowsPerPage(pageSize, { reason: "pageSizeSelected" });
            this.dataGridPaginationBottom.setRowsPerPage(pageSize, { reason: "pageSizeSelected" });
        }
        updateSummaryContent(updateFooterData) {
            const summaryString = translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_CNAB_TOTAL_SUMMARY, [
                (0, formatLib_1.formatCurrencyValue)(updateFooterData.amountTotal),
                updateFooterData.selectedInstallments.toString(),
                updateFooterData.totalInstallments.toString()
            ]);
            this.summaryTotals.setContent(summaryString);
            this.summaryTotalsBottom.setContent(summaryString);
        }
        fireEvent(eventName, eventData) {
            this._fireEvent(eventName, eventData);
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
