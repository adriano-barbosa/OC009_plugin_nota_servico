/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "n/ui/compounds/app/Presenter", "./HeaderPresenter", "n/ui/widgets/toolkit/StackPanel", "./FiltersPresenter", "./JustificationPresenter", "./NumbersGridPresenter", "../enum/events", "../services/eDocumentSeriesVoidingServices", "../../utils", "../../../../types/numberVoidingRequest"], function (require, exports, tslib_1, Presenter_1, HeaderPresenter_1, StackPanel_1, FiltersPresenter_1, JustificationPresenter_1, NumbersGridPresenter_1, events_1, eDocumentSeriesVoidingServices_1, utils_1, numberVoidingRequest_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    HeaderPresenter_1 = tslib_1.__importDefault(HeaderPresenter_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    FiltersPresenter_1 = tslib_1.__importDefault(FiltersPresenter_1);
    JustificationPresenter_1 = tslib_1.__importDefault(JustificationPresenter_1);
    NumbersGridPresenter_1 = tslib_1.__importDefault(NumbersGridPresenter_1);
    class MainPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.headerPresenter = null;
            this.mainPanel = null;
            this.filtersPresenter = null;
            this.justificationPresenter = null;
            this.numbersGridPresenter = null;
            this.numbers = [];
            this.headerPresenter = this._createChild(HeaderPresenter_1.default);
            this.filtersPresenter = this._createChild(FiltersPresenter_1.default, {
                presenterOptions: {
                    on: {
                        [events_1.EDOC_NUMBER_VOIDING_EVENTS.SEARCH_STARTED]: () => this.initGridLoader(),
                        [events_1.EDOC_NUMBER_VOIDING_EVENTS.SEARCH_FINISHED]: (eDocNumbers) => this.updateNumbers(eDocNumbers),
                        [events_1.EDOC_NUMBER_VOIDING_EVENTS.CLEAR_NUMBERS_GRID]: () => this.clearNumbersGrid()
                    }
                }
            });
            this.justificationPresenter = this._createChild(JustificationPresenter_1.default, {
                presenterOptions: {
                    on: {
                        [events_1.EDOC_NUMBER_VOIDING_EVENTS.SET_JUSTIFICATION]: (justificationText) => this.setJustification(justificationText)
                    }
                }
            });
            this.numbersGridPresenter = this._createChild(NumbersGridPresenter_1.default, {
                presenterOptions: {
                    on: {
                        [events_1.EDOC_NUMBER_VOIDING_EVENTS.ROW_SELECTION_CHANGED]: (hasSelectedLine) => this.setJustifySelectedButtonEnabled(hasSelectedLine),
                        [events_1.EDOC_NUMBER_VOIDING_EVENTS.VOID_NUMBERS]: () => this.voidNumbers()
                    }
                }
            });
            this.mainPanel = StackPanel_1.default.vertical({
                automationId: "main-panel",
                items: [
                    this.headerPresenter.createView(),
                    this.filtersPresenter.createView(),
                    this.justificationPresenter.createView(),
                    this.numbersGridPresenter.createView()
                ]
            });
        }
        initGridLoader() {
            this.numbersGridPresenter.setLoaderVisible(true);
            this.setJustifySelectedButtonEnabled(false);
        }
        updateNumbers(eDocNumbers) {
            this.numbers = [...eDocNumbers.numbers];
            this.refreshDataGrid();
            this.setPaginationRowCount(eDocNumbers.total);
            this.finishGridLoader();
        }
        refreshDataGrid() {
            this.numbersGridPresenter.refreshGrid(this.numbers);
        }
        setPaginationRowCount(rowsCount) {
            this.numbersGridPresenter.setPaginationRowCount(rowsCount);
        }
        finishGridLoader() {
            this.numbersGridPresenter.setLoaderVisible(false);
        }
        clearNumbersGrid() {
            this.clearPaginationState();
        }
        clearPaginationState() {
            this.numbers = [];
            this.numbersGridPresenter.refreshGrid(this.numbers);
            this.setPaginationRowCount(0);
        }
        setJustification(justificationText) {
            this.numbersGridPresenter.setJustification(justificationText);
        }
        setJustifySelectedButtonEnabled(hasSelectedLine) {
            this.justificationPresenter.setJustifySelectedButtonEnabled(hasSelectedLine);
        }
        async voidNumbers() {
            const selectedNumbers = this.numbers
                .filter((number) => number.selection)
                .map((number) => ({ number: number.eDocumentNumber, justification: number.justification, transaction: number.transaction }));
            if (selectedNumbers.length > 0) {
                try {
                    this.mainPanel.loaderVisible = true;
                    const response = await (0, eDocumentSeriesVoidingServices_1.createNumberVoidingRequest)({
                        eDocumentSeries: this.filtersPresenter.series.selectedItem.name,
                        subsidiary: this.filtersPresenter.subsidiary.selectedItem.id,
                        numbersToVoid: JSON.stringify(selectedNumbers)
                    });
                    (0, utils_1.redirectToRecord)(numberVoidingRequest_1.NumberVoidingRequestRecordType, response.id);
                }
                catch (e) {
                    console.error(e);
                }
                finally {
                    this.mainPanel.loaderVisible = false;
                }
            }
        }
        render() {
            return this.mainPanel;
        }
        _onCreateView() {
            return this.render();
        }
    }
    exports.default = MainPresenter;
});
