/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "n/ui/compounds/app/Presenter", "n/ui/widgets/toolkit/DataGrid", "n/ui/compounds/component/Pagination", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/ContentPanel", "n/ui/widgets/toolkit/Button", "n/ui/widgets/data/ArrayDataSource", "n/ui/classes/Comparator", "n/ui/widgets/toolkit/Modal", "n/ui/widgets/toolkit/Text", "n/ui/widgets/toolkit/datagrid/GridCell", "n/ui/widgets/tooltip/Tooltip", "../../services/translationService", "../../../../const/translationKeys", "../../types", "../../constants", "../../utils", "../enum/events", "./JustificationPresenter"], function (require, exports, tslib_1, Presenter_1, DataGrid_1, Pagination_1, StackPanel_1, ContentPanel_1, Button_1, ArrayDataSource_1, Comparator_1, Modal_1, Text_1, GridCell_1, Tooltip_1, translationService, translationKeys_1, types_1, constants_1, utils_1, events_1, JustificationPresenter_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PAGE_SIZE = void 0;
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    DataGrid_1 = tslib_1.__importDefault(DataGrid_1);
    Pagination_1 = tslib_1.__importDefault(Pagination_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    ContentPanel_1 = tslib_1.__importDefault(ContentPanel_1);
    Button_1 = tslib_1.__importDefault(Button_1);
    ArrayDataSource_1 = tslib_1.__importDefault(ArrayDataSource_1);
    Comparator_1 = tslib_1.__importDefault(Comparator_1);
    Modal_1 = tslib_1.__importDefault(Modal_1);
    Text_1 = tslib_1.__importDefault(Text_1);
    GridCell_1 = tslib_1.__importDefault(GridCell_1);
    Tooltip_1 = tslib_1.__importDefault(Tooltip_1);
    translationService = tslib_1.__importStar(translationService);
    exports.PAGE_SIZE = 100;
    class NumbersGridPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.dataGrid = null;
            this.dataGridPanel = null;
            this.dataGridColumns = [];
            this.dataGridPagination = null;
            this.confirmButton = null;
            this.cancelButton = null;
            this.modalConfirm = null;
            this.voidButton = null;
            this.numbers = [];
            this.createVoidButton();
            this.createNumbersGridPanel();
            this.dataGridPanel = StackPanel_1.default.vertical({
                automationId: "data-grid-stack-panel",
                items: [
                    { component: this.dataGridPagination, options: { selfAlignment: StackPanel_1.default.SelfAlignment.END } },
                    new ContentPanel_1.default({
                        automationId: "data-grid-content-panel",
                        content: this.dataGrid
                    }),
                    StackPanel_1.default.horizontal({
                        automationId: "void-button-horizontal-stack",
                        items: [
                            StackPanel_1.default.vertical({
                                automationId: "void-button-vertical-stack",
                                items: [this.voidButton],
                                alignment: StackPanel_1.default.Alignment.START,
                                justification: StackPanel_1.default.Justification.START,
                                itemGap: StackPanel_1.default.GapSize.MEDIUM,
                                outerGap: StackPanel_1.default.GapSize.MEDIUM
                            })
                        ],
                        rootStyle: {
                            "margin-left": "10px"
                        }
                    })
                ]
            });
        }
        createVoidButton() {
            this.voidButton = new Button_1.default({
                automationId: "void-button",
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_VOID_BUTTON),
                type: Button_1.default.Type.DEFAULT,
                hierarchy: Button_1.default.Hierarchy.PRIMARY,
                enabled: false,
                tooltip: new Tooltip_1.default({
                    content: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_INVALID_JUSTIFICATION_TOOLTIP)
                })
            });
            this.voidButton.action = () => this._fireEvent(events_1.EDOC_NUMBER_VOIDING_EVENTS.VOID_NUMBERS);
        }
        createNumbersGridPanel() {
            this.dataGrid = new DataGrid_1.default({
                automationId: "numbers-grid",
                columnStretch: true,
                resizableColumns: true,
                columns: this.dataGridColumns,
                editable: true,
                actionBarVisible: false,
                paging: true,
                pageSize: exports.PAGE_SIZE,
                pageNumber: 0,
                //@ts-ignore
                keepSelection: true,
                placeholder: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_NO_RECORD_MESSAGE_GRID),
                sortable: true,
                on: {
                    [DataGrid_1.default.Event.SORT]: (args) => {
                        const direction = args.currentDirections[0];
                        if (!direction) {
                            this.dataGrid.dataSource = new ArrayDataSource_1.default(this.numbers);
                        }
                        else {
                            const ascending = direction.direction === DataGrid_1.default.SortDirection.ASCENDING;
                            const comparator = Comparator_1.default.ofObjectProperty(direction.column.binding, Comparator_1.default.lessThan(ascending));
                            this.dataGrid.dataSource = new ArrayDataSource_1.default(this.numbers).sort(comparator);
                        }
                    },
                    [DataGrid_1.default.Event.CELL_UPDATE]: (update) => {
                        const cell = update.arguments.cell;
                        if (update.operation === GridCell_1.default.Event.VALUE_CHANGED && cell._column._index === constants_1.NumbersGridFieldsIndex.Justification) {
                            if (!cell._value || cell._value.length < JustificationPresenter_1.JUSTIFICATION_SIZE.MINIMUM) {
                                cell.status = GridCell_1.default.Status.ERROR;
                                cell.statusMessage = translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_INVALID_JUSTIFICATION);
                            }
                            else {
                                cell.status = GridCell_1.default.Status.NONE;
                            }
                            this.setVoidButtonEnabled(this.hasValidSelectedLines());
                        }
                    },
                    [DataGrid_1.default.Event.ROW_SELECTION_CHANGED]: () => {
                        setTimeout(() => {
                            const hasValidSelectedLine = this.hasValidSelectedLines();
                            const selectedLines = this.getSelectedLines();
                            this.setVoidButtonEnabled(hasValidSelectedLine);
                            this._fireEvent(events_1.EDOC_NUMBER_VOIDING_EVENTS.ROW_SELECTION_CHANGED, selectedLines.length > 0);
                        }, 100);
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
                rootStyle: { "padding-right": "10px" },
                on: {
                    [Pagination_1.default.Event.SELECTED_PAGE_CHANGED]: ({ currentIndex }) => {
                        this.dataGrid.pageNumber = currentIndex;
                    }
                }
            });
        }
        addDataGridColumns() {
            this.dataGrid.addColumn({
                automationId: "grid-selection",
                name: types_1.NumbersGridFields.Selection,
                binding: types_1.NumbersGridFields.Selection,
                type: DataGrid_1.default.ColumnType.SELECTION,
                sortable: false,
                stretchFactor: 1
            });
            this.dataGrid.addColumn({
                automationId: "grid-transaction",
                name: types_1.NumbersGridFields.Transaction,
                binding: types_1.NumbersGridFields.Transaction,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                sortable: false,
                visible: false
            });
            this.dataGrid.addColumn({
                automationId: "grid-series",
                name: types_1.NumbersGridFields.Series,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_SERIES_COLUMN),
                binding: types_1.NumbersGridFields.Series,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                sortable: false,
                stretchFactor: 3
            });
            this.dataGrid.addColumn({
                automationId: "grid-edoc-number",
                name: types_1.NumbersGridFields.EDocumentNumber,
                label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_EDOC_NUMBER_COLUMN),
                binding: types_1.NumbersGridFields.EDocumentNumber,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: false,
                stretchFactor: 3
            });
            this.dataGrid.addColumn({
                automationId: "grid-justification",
                name: types_1.NumbersGridFields.Justification,
                binding: types_1.NumbersGridFields.Justification,
                type: DataGrid_1.default.ColumnType.TEXT_BOX,
                editable: true,
                sortable: false,
                stretchFactor: 10,
                headerContent: () => (0, utils_1.createEditableColumnHeader)(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_JUSTIFICATION_COLUMN), "grid-justification", true),
                widgetOptions: {
                    maxLength: JustificationPresenter_1.JUSTIFICATION_SIZE.MAXIMUM,
                    maxLengthIndicator: true
                }
            });
        }
        refreshGrid(numbers) {
            this.numbers = numbers;
            this.dataGrid.setDataSource(new ArrayDataSource_1.default(this.numbers));
        }
        setLoaderVisible(visible) {
            this.dataGrid.setLoaderVisible(visible);
        }
        setPaginationRowCount(rowCount) {
            this.dataGridPagination.setRowsCount(rowCount, { reason: null });
            this.dataGridPagination.rowsCounter = rowCount;
        }
        setJustification(justificationText) {
            const hasJustificationText = this.numbers.some((number) => number.selection && number.justification);
            if (hasJustificationText) {
                this.confirmButton = new Button_1.default({
                    automationId: "confirm-button",
                    label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_CONFIRM_MODAL_YES),
                    type: Button_1.default.Type.DEFAULT,
                    hierarchy: Button_1.default.Hierarchy.PRIMARY
                });
                this.cancelButton = new Button_1.default({
                    automationId: "cancel-button",
                    label: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_CONFIRM_MODAL_NO),
                    type: Button_1.default.Type.DEFAULT,
                    hierarchy: Button_1.default.Hierarchy.SECONDARY
                });
                this.modalConfirm = Modal_1.default.createConfirm({
                    owner: this.dataGridPanel,
                    automationId: "confirm-modal",
                    title: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_CONFIRM_MODAL_TITLE),
                    size: Modal_1.default.Size.SMALL,
                    content: new StackPanel_1.default({
                        outerGap: StackPanel_1.default.GapSize.LARGE,
                        items: [new Text_1.default(translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_CONFIRM_MODAL_MSG))]
                    }),
                    buttons: [this.confirmButton, this.cancelButton]
                });
                this.confirmButton.action = () => {
                    this.assignJustification(justificationText);
                    this.modalConfirm.close();
                };
                this.cancelButton.action = () => this.modalConfirm.close();
                this.modalConfirm.open();
            }
            else {
                this.assignJustification(justificationText);
            }
        }
        assignJustification(justificationText) {
            this.numbers.forEach((number) => {
                if (number.selection) {
                    number.justification = justificationText;
                }
            });
            this.dataGrid.setDataSource(new ArrayDataSource_1.default(this.numbers));
            this.setVoidButtonEnabled(this.hasValidSelectedLines());
        }
        hasValidSelectedLines() {
            const selectedNumbers = this.getSelectedLines();
            return (selectedNumbers.length > 0 && selectedNumbers.every((number) => number.justification && number.justification.length >= JustificationPresenter_1.JUSTIFICATION_SIZE.MINIMUM));
        }
        getSelectedLines() {
            return this.numbers.filter((number) => number.selection);
        }
        setVoidButtonEnabled(enabled) {
            this.voidButton.setEnabled(enabled);
            if (enabled) {
                this.voidButton.tooltip = null;
            }
            else {
                this.voidButton.tooltip = new Tooltip_1.default({
                    automationId: "tooltip-invalid-justification",
                    content: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_INVALID_JUSTIFICATION_TOOLTIP)
                });
            }
        }
        render() {
            return this.dataGridPanel;
        }
        _onCreateView() {
            return this.render();
        }
    }
    exports.default = NumbersGridPresenter;
});
