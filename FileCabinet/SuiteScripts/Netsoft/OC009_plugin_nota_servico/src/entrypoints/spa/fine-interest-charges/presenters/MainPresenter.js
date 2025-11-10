/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../enum/events", "n/ui/compounds/app/Presenter", "n/ui/widgets/toolkit/StackPanel", "./HeaderPresenter", "./FiltersPresenter", "./FooterPresenter", "./InstallmentsGridPresenter", "n/ui/classes/Date", "n/ui/widgets/Service", "n/ui/compounds/notification/UserMessageService", "../../../../lib/roundingLib", "../../../../const/translationKeys", "../services/financeChargeServices", "../../../../lib/formatLib", "N/log", "../../types", "../../utils", "../../services/translationService", "../../../../lib/arrayLib", "../../../../types/fineInterestCreationRequest"], function (require, exports, tslib_1, events_1, Presenter_1, StackPanel_1, HeaderPresenter_1, FiltersPresenter_1, FooterPresenter_1, InstallmentsGridPresenter_1, Date_1, Service_1, UserMessageService_1, roundingLib_1, translationKeys_1, financeChargeServices_1, formatLib_1, log, types_1, utils_1, translationService, arrayLib_1, fineInterestCreationRequest_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    HeaderPresenter_1 = tslib_1.__importDefault(HeaderPresenter_1);
    FiltersPresenter_1 = tslib_1.__importDefault(FiltersPresenter_1);
    FooterPresenter_1 = tslib_1.__importDefault(FooterPresenter_1);
    InstallmentsGridPresenter_1 = tslib_1.__importDefault(InstallmentsGridPresenter_1);
    Date_1 = tslib_1.__importDefault(Date_1);
    Service_1 = tslib_1.__importDefault(Service_1);
    UserMessageService_1 = tslib_1.__importDefault(UserMessageService_1);
    log = tslib_1.__importStar(log);
    translationService = tslib_1.__importStar(translationService);
    class MainPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.bannerPanel = null;
            this.mainPanel = null;
            this.headerPresenter = null;
            this.messagingService = null;
            this.financeChargeType = (0, financeChargeServices_1.getFinanceChargeType)();
            this.filtersPresenter = null;
            this.footerPresenter = null;
            this.installmentsGridPresenter = null;
            this.installments = [];
            this.messagingService = this.context.services.get(Service_1.default.MESSAGING);
            this.createComponents();
        }
        createComponents() {
            this.bannerPanel = StackPanel_1.default.horizontal({
                automationId: "banner-panel",
                alignment: StackPanel_1.default.Alignment.START
            });
            this.headerPresenter = this._createChild(HeaderPresenter_1.default);
            this.filtersPresenter = this._createChild(FiltersPresenter_1.default, {
                presenterOptions: {
                    on: {
                        [events_1.FINANCE_CHARGE_EVENTS.SEARCH_STARTED]: () => this.initGridLoader(),
                        [events_1.FINANCE_CHARGE_EVENTS.SEARCH_FINISHED]: (installmentsData) => this.updateInstallments(installmentsData),
                        [events_1.FINANCE_CHARGE_EVENTS.CLEAR_INSTALLMENTS_GRID]: () => this.clearInstallmentsGrid()
                    }
                }
            });
            this.installmentsGridPresenter = this._createChild(InstallmentsGridPresenter_1.default, {
                presenterOptions: {
                    on: {
                        [events_1.FINANCE_CHARGE_EVENTS.PAGE_CHANGED]: (params) => this.searchInstallments(params.page, params.sort),
                        [events_1.FINANCE_CHARGE_EVENTS.SORT_DATAGRID]: (sort) => {
                            this.filtersPresenter.setCurrentSortOption(sort);
                            this.clearInstallmentsGrid();
                            this.searchInstallments(0, sort, false);
                        },
                        [events_1.FINANCE_CHARGE_EVENTS.UPDATE_TOTAL]: () => this.updateTotal()
                    }
                }
            });
            this.footerPresenter = this._createChild(FooterPresenter_1.default, {
                presenterOptions: {
                    on: { [events_1.FINANCE_CHARGE_EVENTS.CREATE_FINANCE_CHARGES]: () => this.applyCharges() }
                }
            });
            this.mainPanel = StackPanel_1.default.vertical({
                automationId: "main-panel",
                items: [
                    this.bannerPanel,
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
        updateInstallments(installmentsData) {
            const newInstallments = this.setPaymentDate(installmentsData.installments);
            this.installments = [...this.installments, ...newInstallments];
            this.refreshDataGrid(newInstallments);
            this.setPaginationRowCount(installmentsData.total);
            this.finishGridLoader();
            this.updateTotal();
        }
        setPaymentDate(installments) {
            return installments.map((installment) => {
                return {
                    ...installment,
                    paymentDate: Date_1.default.now()
                };
            });
        }
        async applyCharges() {
            this.mainPanel.setLoaderVisible(true);
            const invalidInstallments = this.getInvalidInstallments();
            if (invalidInstallments.length > 0) {
                this.messagingService.error({
                    displayType: UserMessageService_1.default.DisplayType.BANNER,
                    showCloseButton: true,
                    title: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_INVALID_INSTALLMENT_TITLE),
                    content: translationService.getTranslation(this.getErrorMessageByFinanceChargeType(), [
                        (0, arrayLib_1.getUniqueValues)(invalidInstallments, "installment").join(", "),
                        (0, arrayLib_1.getUniqueValues)(invalidInstallments, "transaction").join(", ")
                    ])
                });
                this.mainPanel.setLoaderVisible(false);
                return;
            }
            const filteredInstallments = this.installments.filter((installment) => installment.selection);
            if (filteredInstallments && filteredInstallments.length > 0) {
                const creationRequest = filteredInstallments.map((installment) => this.buildRequestParameter(installment));
                if (creationRequest.length > 0) {
                    try {
                        const response = await (0, financeChargeServices_1.createFineInterestCreationRequest)(creationRequest);
                        (0, utils_1.redirectToRecord)(fineInterestCreationRequest_1.FineInterestCreationRequestRecordType, response.id);
                    }
                    catch (e) {
                        log.error("Error occurred on Fine and Interest Creation Request", e);
                    }
                    finally {
                        this.mainPanel.setLoaderVisible(false);
                    }
                }
            }
            this.mainPanel.setLoaderVisible(false);
        }
        buildRequestParameter(installment) {
            const paymentDate = (0, utils_1.formatUifDateToIso)(installment.paymentDate);
            const requestParameters = {
                subsidiaryId: installment.subsidiaryId,
                installmentNumber: Number(installment.installment),
                paymentDate: paymentDate,
                fine: (0, formatLib_1.parseCurrencyValue)(installment.fine.toString()),
                interest: (0, formatLib_1.parseCurrencyValue)(installment.interest.toString()),
                startDate: this.filtersPresenter.selectedDateRange.startDate,
                endDate: this.filtersPresenter.selectedDateRange.endDate
            };
            if (this.isFinanceChargeSale()) {
                requestParameters.invoiceId = installment.transactionId;
                requestParameters.customerId = installment.entityId;
            }
            else {
                requestParameters.vendorBillId = installment.transactionId;
                requestParameters.vendorId = installment.entityId;
            }
            return requestParameters;
        }
        getInvalidInstallments() {
            const invalidInstallments = [];
            this.installments.forEach((installment) => {
                if (installment.selection &&
                    this.convertToNumber(installment.fine.toString()) === 0 &&
                    this.convertToNumber(installment.interest.toString()) === 0) {
                    invalidInstallments.push({
                        installment: installment.installment,
                        transaction: installment.transaction.label
                    });
                }
            });
            return invalidInstallments;
        }
        convertToNumber(value) {
            return Number(value.replace(",", ""));
        }
        initGridLoader() {
            this.installmentsGridPresenter.setLoaderVisible(true);
        }
        finishGridLoader() {
            this.installmentsGridPresenter.setLoaderVisible(false);
        }
        refreshDataGrid(installments) {
            this.installmentsGridPresenter.refreshGrid(installments);
        }
        setPaginationRowCount(rowsCount) {
            this.installmentsGridPresenter.setPaginationRowCount(rowsCount);
        }
        clearInstallmentsGrid() {
            this.installments = [];
            this.installmentsGridPresenter.refreshGrid(this.installments);
            this.installmentsGridPresenter.setPaginationPreviousIndex(0);
            this.setPaginationRowCount(0);
            this.footerPresenter.updateTotal(0);
        }
        updateTotal() {
            const total = this.installments
                .filter((installment) => installment.selection)
                .reduce((previous, current) => (0, roundingLib_1.sum)(previous, (0, formatLib_1.parseCurrencyValue)(current.fine.toString()), (0, formatLib_1.parseCurrencyValue)(current.interest.toString())), 0);
            this.footerPresenter.updateTotal(total);
        }
        isFinanceChargeSale() {
            return this.financeChargeType === types_1.FinanceChargeType.Sales;
        }
        getErrorMessageByFinanceChargeType() {
            return this.isFinanceChargeSale()
                ? translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_SALE_INVALID_INSTALLMENT_MESSSAGE
                : translationKeys_1.TranslationKeys.SPA_FINANCE_CHARGES_PURCHASE_INVALID_INSTALLMENT_MESSSAGE;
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
