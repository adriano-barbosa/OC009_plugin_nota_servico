/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "n/ui/compounds/app/Presenter", "n/ui/widgets/toolkit/StackPanel", "./HeaderPresenter", "./FiltersPresenter", "../enum/events", "./InstallmentsGridPresenter", "./FooterPresenter", "../services/salesDiscountServices", "../../utils", "../../../../lib/formatLib", "../../../../types/salesDiscountCreationRequest"], function (require, exports, tslib_1, Presenter_1, StackPanel_1, HeaderPresenter_1, FiltersPresenter_1, events_1, InstallmentsGridPresenter_1, FooterPresenter_1, salesDiscountServices_1, utils_1, formatLib_1, salesDiscountCreationRequest_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    HeaderPresenter_1 = tslib_1.__importDefault(HeaderPresenter_1);
    FiltersPresenter_1 = tslib_1.__importDefault(FiltersPresenter_1);
    InstallmentsGridPresenter_1 = tslib_1.__importDefault(InstallmentsGridPresenter_1);
    FooterPresenter_1 = tslib_1.__importDefault(FooterPresenter_1);
    class MainPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.mainPanel = null;
            this.headerPresenter = null;
            this.filtersPresenter = null;
            this.installmentsGridPresenter = null;
            this.footerPresenter = null;
            this.installments = [];
            this.headerPresenter = this._createChild(HeaderPresenter_1.default);
            this.filtersPresenter = this._createChild(FiltersPresenter_1.default, {
                presenterOptions: {
                    on: {
                        [events_1.SALES_DISCOUNT_EVENTS.SEARCH_STARTED]: () => this.initGridLoader(),
                        [events_1.SALES_DISCOUNT_EVENTS.SEARCH_FINISHED]: (installmentsData) => this.updateInstallments(installmentsData),
                        [events_1.SALES_DISCOUNT_EVENTS.CLEAR_INSTALLMENTS_GRID]: () => this.clearInstallmentsGrid(),
                        [events_1.SALES_DISCOUNT_EVENTS.CLEAR_PAGINATION_STATE]: () => this.clearPaginationState()
                    }
                }
            });
            this.installmentsGridPresenter = this._createChild(InstallmentsGridPresenter_1.default, {
                presenterOptions: {
                    on: {
                        [events_1.SALES_DISCOUNT_EVENTS.PAGE_CHANGED]: (params) => this.searchInstallments(params.page, params.sort),
                        [events_1.SALES_DISCOUNT_EVENTS.SORT_DATAGRID]: (sort) => {
                            this.filtersPresenter.setCurrentSortOption(sort);
                            this.clearInstallmentsGrid();
                            this.searchInstallments(0, sort, false);
                        },
                        [events_1.SALES_DISCOUNT_EVENTS.UPDATE_TOTAL]: () => this.updateTotal(),
                        [events_1.SALES_DISCOUNT_EVENTS.SET_GRID_EDITED_FLAG]: (editedValue) => this.setGridEditedFlag(editedValue)
                    }
                }
            });
            this.footerPresenter = this._createChild(FooterPresenter_1.default, {
                presenterOptions: {
                    on: { [events_1.SALES_DISCOUNT_EVENTS.APPLY_DISCOUNTS]: () => this.applyDiscounts() }
                }
            });
            this.mainPanel = StackPanel_1.default.vertical({
                items: [
                    this.headerPresenter.createView(),
                    this.filtersPresenter.createView(),
                    this.installmentsGridPresenter.createView(),
                    this.footerPresenter.createView()
                ]
            });
        }
        async searchInstallments(page, sort, generalSearch = true) {
            this.filtersPresenter.searchInstallments(page, sort, generalSearch);
        }
        clearInstallmentsGrid() {
            this.clearPaginationState();
        }
        clearPaginationState() {
            this.installments = [];
            this.installmentsGridPresenter.refreshGrid(this.installments);
            this.installmentsGridPresenter.setPaginationPreviousIndex(0);
            this.setPaginationRowCount(0);
            this.footerPresenter.updateTotal([]);
        }
        setPaginationRowCount(rowsCount) {
            this.installmentsGridPresenter.setPaginationRowCount(rowsCount);
        }
        initGridLoader() {
            this.installmentsGridPresenter.setLoaderVisible(true);
        }
        updateInstallments(installmentsData) {
            this.installments = [...this.installments, ...installmentsData.installments];
            this.refreshDataGrid(installmentsData.installments);
            this.setPaginationRowCount(installmentsData.total);
            this.finishGridLoader();
            this.updateTotal();
        }
        refreshDataGrid(installments) {
            this.installmentsGridPresenter.refreshGrid(installments);
        }
        finishGridLoader() {
            this.installmentsGridPresenter.setLoaderVisible(false);
        }
        updateTotal() {
            this.footerPresenter.updateTotal(this.installments);
        }
        setGridEditedFlag(editedValue) {
            this.filtersPresenter.setGridEditedFlag(editedValue);
        }
        async applyDiscounts() {
            if (this.installments.length > 0) {
                const selectedInstallments = this.installments.filter((installment) => installment.selection);
                try {
                    this.mainPanel.loaderVisible = true;
                    const response = await (0, salesDiscountServices_1.createSalesDiscountRequest)({
                        installments: this.formatInstallmentsAndInvoiceIds(selectedInstallments),
                        discountData: this.formatDiscountData(selectedInstallments),
                        subsidiaryId: this.filtersPresenter.subsidiary.selectedItem.id,
                        startDate: this.filtersPresenter.selectedDateRange.startDate,
                        endDate: this.filtersPresenter.selectedDateRange.endDate
                    });
                    (0, utils_1.redirectToRecord)(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, response.id);
                }
                catch (e) {
                    console.error(e);
                }
                finally {
                    this.mainPanel.loaderVisible = false;
                }
            }
        }
        formatInstallmentsAndInvoiceIds(selectedInstallments) {
            return selectedInstallments.map((installment) => `${installment.invoiceId}-${installment.installment}`).join("|");
        }
        formatDiscountData(selectedInstallments) {
            const discountData = selectedInstallments.reduce((previous, current) => {
                return {
                    ...previous,
                    [`${current.invoiceId}-${current.installment}`]: {
                        discount: (0, formatLib_1.parseCurrencyValue)(current.discount),
                        amountAfterDiscount: (0, formatLib_1.parseCurrencyValue)(current.amountAfterDiscount),
                        customerId: current.customerId
                    }
                };
            }, {});
            return JSON.stringify(discountData);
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
