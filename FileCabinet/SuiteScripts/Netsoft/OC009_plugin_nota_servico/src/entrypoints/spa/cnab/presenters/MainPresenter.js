/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "n/ui/widgets/toolkit/StackPanel", "./HeaderPresenter", "./FiltersPresenter", "./PaymentInformationPresenter", "./FooterPresenter", "./InstallmentsGridPresenter", "n/ui/compounds/app/Presenter", "n/ui/widgets/toolkit/BannerMessage", "n/ui/classes/Date", "../../services/translationService", "../services/cnabServices", "../enum/events", "../../../../lib/roundingLib", "../../../../lib/formatLib", "../../constants", "../../utils", "../../../../entity/bankingInformationEntity", "../../../../lib/arrayLib", "../../../../const/translationKeys", "n/ui/widgets/toolkit/FormattedText"], function (require, exports, tslib_1, StackPanel_1, HeaderPresenter_1, FiltersPresenter_1, PaymentInformationPresenter_1, FooterPresenter_1, InstallmentsGridPresenter_1, Presenter_1, BannerMessage_1, Date_1, translationService, cnabServices_1, events_1, roundingLib_1, formatLib_1, constants_1, utils_1, bankingInformationEntity_1, arrayLib_1, translationKeys_1, FormattedText_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    HeaderPresenter_1 = tslib_1.__importDefault(HeaderPresenter_1);
    FiltersPresenter_1 = tslib_1.__importDefault(FiltersPresenter_1);
    PaymentInformationPresenter_1 = tslib_1.__importDefault(PaymentInformationPresenter_1);
    FooterPresenter_1 = tslib_1.__importDefault(FooterPresenter_1);
    InstallmentsGridPresenter_1 = tslib_1.__importDefault(InstallmentsGridPresenter_1);
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    BannerMessage_1 = tslib_1.__importDefault(BannerMessage_1);
    Date_1 = tslib_1.__importDefault(Date_1);
    translationService = tslib_1.__importStar(translationService);
    FormattedText_1 = tslib_1.__importDefault(FormattedText_1);
    var Type = BannerMessage_1.default.Type;
    class MainPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.bannerPanel = null;
            this.bannerMessage = null;
            this.mainPanel = null;
            this.headerPresenter = null;
            this.filtersPresenter = null;
            this.paymentInformationPresenter = null;
            this.footerPresenter = null;
            this.installmentsGridPresenter = null;
            this.installments = [];
            this.pageTotal = 0;
            this.bannerPanel = StackPanel_1.default.horizontal({
                automationId: "banner-panel",
                alignment: StackPanel_1.default.Alignment.START
            });
            this.headerPresenter = this._createChild(HeaderPresenter_1.default);
            this.filtersPresenter = this._createChild(FiltersPresenter_1.default, {
                presenterOptions: {
                    on: {
                        [events_1.CNAB_EVENTS.SEARCH_STARTED]: () => this.initGridLoader(),
                        [events_1.CNAB_EVENTS.SEARCH_FINISHED]: (installmentsData) => this.updateInstallments(installmentsData),
                        [events_1.CNAB_EVENTS.CLEAR_INSTALLMENTS_GRID]: () => this.clearInstallmentsGrid(),
                        [events_1.CNAB_EVENTS.CLEAR_PAGINATION_STATE]: () => this.clearPaginationState(),
                        [events_1.CNAB_EVENTS.CHANGE_DATA_GRID_COLUMN_VISIBILITY]: (columns) => this.setDataGridColumnVisibility(columns),
                        [events_1.CNAB_EVENTS.CHANGE_DATA_GRID_COLUMN_EDITABILITY]: (columns) => this.setDataGridColumnEditability(columns),
                        [events_1.CNAB_EVENTS.SHOW_PAYMENT_INFORMATION]: (visible) => this.showPaymentInformation(visible),
                        [events_1.CNAB_EVENTS.SET_PAYING_SUBSIDIARY]: (selectedSubsidiary) => this.setPayingSubsidiary(selectedSubsidiary),
                        [events_1.CNAB_EVENTS.SET_PAYING_BANKING_INFORMATION]: (selectedSubsidiary) => this.setPayingBankingInformation(selectedSubsidiary),
                        [events_1.CNAB_EVENTS.CLEAR_PAYMENT_INFORMATION]: () => this.clearPaymentInformation(),
                        [events_1.CNAB_EVENTS.ENABLE_PAYMENT_INFORMATION_FIELDS]: (enabled) => this.enablePaymentInformationFields(enabled),
                        [events_1.CNAB_EVENTS.CHANGE_PAGE_SIZE]: (pageSize) => this.changePageSize(pageSize)
                    }
                }
            });
            this.paymentInformationPresenter = this._createChild(PaymentInformationPresenter_1.default, {
                presenterOptions: {
                    on: {
                        [events_1.CNAB_EVENTS.UPDATE_FOOTER_CONTENT]: () => this.updateFooterContent()
                    }
                }
            });
            this.installmentsGridPresenter = this._createChild(InstallmentsGridPresenter_1.default, {
                presenterOptions: {
                    on: {
                        [events_1.CNAB_EVENTS.PAGE_CHANGED]: (params) => this.searchInstallments(params.page, params.sort),
                        [events_1.CNAB_EVENTS.UPDATE_FOOTER_CONTENT]: () => this.updateFooterContent(),
                        [events_1.CNAB_EVENTS.SET_GRID_EDITED_FLAG]: (editedValue) => this.setGridEditedFlag(editedValue),
                        [events_1.CNAB_EVENTS.SORT_DATAGRID]: (sort) => {
                            this.filtersPresenter.setCurrentSortOption(sort);
                            this.clearInstallmentsGrid();
                            this.searchInstallments(0, sort, false);
                        }
                    }
                }
            });
            this.footerPresenter = this._createChild(FooterPresenter_1.default, {
                presenterOptions: {
                    on: {
                        [events_1.CNAB_EVENTS.GENERATE_FILE]: () => this.generateFile(),
                        [events_1.CNAB_EVENTS.CREATE_BANNER_MESSAGE]: (params) => this.createBannerMessage(params.title, params.content, params.type)
                    }
                }
            });
            this.mainPanel = StackPanel_1.default.vertical({
                automationId: "main-panel",
                items: [
                    this.bannerPanel,
                    this.headerPresenter.createView(),
                    this.filtersPresenter.createView(),
                    this.paymentInformationPresenter.createView(),
                    this.installmentsGridPresenter.createView(),
                    this.footerPresenter.createView()
                ]
            });
            this.paymentInformationPresenter.view.setVisible(false);
        }
        initGridLoader() {
            this.installmentsGridPresenter.setLoaderVisible(true);
        }
        updateInstallments(installmentsData) {
            this.pageTotal = installmentsData.total;
            const newInstallments = this.setPaymentAndDueDate(installmentsData.installments);
            this.installments = [...this.installments, ...newInstallments];
            this.installmentsGridPresenter.setValidResultPlaceholder();
            this.refreshDataGrid(newInstallments);
            this.setPaginationRowCount(installmentsData.total);
            this.finishGridLoader();
            this.updateFooterContent();
        }
        setPaymentAndDueDate(installments) {
            return installments.map((installment) => {
                const dueDate = this.formatDueDate(installment.dueDate);
                const originalDueDate = this.formatDueDate(installment.originalDueDate);
                const paymentDate = this.paymentInformationPresenter.scheduledDateOfPayment.date || dueDate;
                return {
                    ...installment,
                    paymentDate: paymentDate,
                    originalDueDate: originalDueDate,
                    dueDate: dueDate
                };
            });
        }
        formatDueDate(dueDate) {
            return Date_1.default.fromDate((0, formatLib_1.parseDateValue)(dueDate));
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
        async searchInstallments(page, sort, generalSearch = true) {
            this.filtersPresenter.searchInstallments(page, sort, generalSearch);
        }
        updateFooterContent() {
            const selectedInstallments = this.installments.filter((installment) => installment.selection);
            const hasInvalidDueDates = this.hasInvalidDueDates(selectedInstallments);
            const selectedAmount = selectedInstallments.reduce((previous, current) => (0, roundingLib_1.sum)(previous, (0, formatLib_1.parseCurrencyValue)(current.amountRemaining)), 0);
            this.footerPresenter.generateButton.setEnabled(this.shouldEnableGenerateButton(selectedInstallments.length, hasInvalidDueDates));
            const updateFooterContentData = {
                totalInstallments: this.pageTotal,
                selectedInstallments: selectedInstallments.length,
                amountTotal: selectedAmount,
                hasInvalidDueDates: hasInvalidDueDates,
                currentCnabStandard: this.filtersPresenter.getCurrentCnabStandard(),
                bankingInfo: this.getCurrentBankingInformation()
            };
            this.footerPresenter.updateFooterContent(updateFooterContentData);
            this.installmentsGridPresenter.updateSummaryContent(updateFooterContentData);
        }
        shouldEnableGenerateButton(selectedInstallmentsLength, hasInvalidDueDates) {
            const defaultGenerateButtonConditions = selectedInstallmentsLength > 0 && !hasInvalidDueDates;
            if (this.filtersPresenter.getCurrentCnabStandard() === constants_1.CnabStandard[240]) {
                return (!!this.paymentInformationPresenter.payingBankInfo.selectedItem &&
                    !!this.paymentInformationPresenter.payingSubsidiary.selectedItem &&
                    defaultGenerateButtonConditions);
            }
            return defaultGenerateButtonConditions;
        }
        hasInvalidDueDates(installments) {
            if (this.filtersPresenter.getCurrentCnabStandard() !== constants_1.CnabStandard[400] || !this.filtersPresenter.isPurposeChangeDueDate())
                return false;
            return installments.some((installment) => {
                var _a, _b;
                return !installment.dueDate || ((_a = installment.dueDate) === null || _a === void 0 ? void 0 : _a.toString()) === ((_b = installment.originalDueDate) === null || _b === void 0 ? void 0 : _b.toString());
            });
        }
        clearInstallmentsGrid() {
            this.clearPaginationState();
        }
        clearPaginationState() {
            this.installments = [];
            this.pageTotal = 0;
            this.installmentsGridPresenter.setInvalidResultPlaceholder();
            this.refreshDataGrid([]);
            this.installmentsGridPresenter.setPaginationPreviousIndex(0);
            this.setPaginationRowCount(0);
            this.footerPresenter.updateFooterContent({
                totalInstallments: 0,
                selectedInstallments: 0,
                amountTotal: 0,
                hasInvalidDueDates: false,
                currentCnabStandard: this.filtersPresenter.getCurrentCnabStandard()
            });
        }
        createBannerMessage(title, content, type) {
            if (this.bannerMessage) {
                this.bannerPanel.remove(this.bannerMessage);
            }
            this.bannerMessage = new BannerMessage_1.default({
                automationId: "banner-message",
                showCloseButton: true,
                title: title,
                content: content,
                on: {
                    [BannerMessage_1.default.Event.CLOSED]: () => {
                        this.bannerPanel.remove(this.bannerMessage);
                        this.bannerMessage = null;
                    }
                },
                type: type,
                rootStyle: { width: "100%" }
            });
            this.bannerPanel.add({ component: this.bannerMessage });
        }
        setGridEditedFlag(editedValue) {
            this.filtersPresenter.setGridEditedFlag(editedValue);
        }
        async generateFile() {
            if (this.installments.length > 0) {
                const selectedInstallments = this.installments.filter((installment) => installment.selection);
                const totalAmount = selectedInstallments.reduce((previous, current) => (0, roundingLib_1.sum)(previous, (0, formatLib_1.parseCurrencyValue)(current.amountRemaining)), 0);
                try {
                    this.mainPanel.loaderVisible = true;
                    const deliveryLayout = await this.footerPresenter.getDeliveryLayout();
                    if (!deliveryLayout) {
                        this.footerPresenter.createMissingLayoutErrorMessage();
                        return;
                    }
                    const bankingInformationId = this.getCurrentBankingInformation().id;
                    let selectedSubsidiaryIds = (0, arrayLib_1.getUniqueValues)(selectedInstallments, "subsidiaryId");
                    const payingSubsidiaryId = this.getCurrentSubsidiaryId();
                    selectedSubsidiaryIds = selectedSubsidiaryIds.filter((subsidiaryID) => subsidiaryID != payingSubsidiaryId);
                    const subsidiariesWithoutSubaccount = (0, bankingInformationEntity_1.getSubsidiariesWithoutSubaccountMapping)(bankingInformationId, selectedSubsidiaryIds);
                    if (subsidiariesWithoutSubaccount.length > 0) {
                        this.createSubsidiariesWithoutSubaccountErrorMessage(subsidiariesWithoutSubaccount);
                        return;
                    }
                    const response = await (0, cnabServices_1.createCnabDeliveryFileRequest)({
                        subsidiaryId: payingSubsidiaryId,
                        bankInfoId: bankingInformationId,
                        cnabStandard: this.filtersPresenter.getCurrentCnabStandard(),
                        generationPurpose: this.filtersPresenter.getCurrentCnabPurposeGeneration(),
                        totalAmount: totalAmount,
                        fileLayout: deliveryLayout,
                        installments: selectedInstallments.map((installment) => `${installment.transactionId}-${installment.installment}`).join("|"),
                        startDate: this.filtersPresenter.selectedDateRange.startDate,
                        endDate: this.filtersPresenter.selectedDateRange.endDate,
                        ...this.formatInstallmentsPaymentData(selectedInstallments)
                    });
                    (0, utils_1.redirectToRecord)(constants_1.CnabDeliveryFileRecordType, response.id);
                }
                catch (e) {
                    console.error(e);
                }
                finally {
                    this.mainPanel.loaderVisible = false;
                }
            }
        }
        formatInstallmentsPaymentData(selectedInstallments) {
            if (this.filtersPresenter.getCurrentCnabStandard() === constants_1.CnabStandard[240]) {
                return {
                    paymentData: JSON.stringify(selectedInstallments.reduce((previous, current) => {
                        return {
                            ...previous,
                            [`${current.transactionId}-${current.installment}`]: {
                                paymentDate: (0, utils_1.formatUifDateToIso)(current.paymentDate),
                                interest: current.interest,
                                fine: current.fine
                            }
                        };
                    }, {}))
                };
            }
            else if (this.filtersPresenter.getCurrentCnabStandard() === constants_1.CnabStandard[400] &&
                this.filtersPresenter.getCurrentCnabPurposeGeneration() === constants_1.PurposeOfGeneration.ChangeDueDate) {
                return {
                    paymentData: JSON.stringify(selectedInstallments.reduce((previous, current) => {
                        return {
                            ...previous,
                            [`${current.transactionId}-${current.installment}`]: {
                                dueDate: (0, utils_1.formatUifDateToIso)(this.formatDueDate(current.dueDate))
                            }
                        };
                    }, {}))
                };
            }
            return { paymentData: "" };
        }
        setDataGridColumnVisibility(columns) {
            this.installmentsGridPresenter.setDataGridColumnVisibility(columns);
        }
        setDataGridColumnEditability(columns) {
            this.installmentsGridPresenter.setDataGridColumnEditability(columns);
        }
        showPaymentInformation(visible) {
            this.paymentInformationPresenter.view.setVisible(visible);
            if (!visible) {
                this.enablePaymentInformationFields(false);
            }
        }
        enablePaymentInformationFields(enabled) {
            this.paymentInformationPresenter.payingBankInfoField.setEnabled(enabled);
            this.paymentInformationPresenter.payingSubsidiaryField.setEnabled(enabled);
            this.paymentInformationPresenter.scheduledDateOfPaymentField.setEnabled(enabled);
        }
        getCurrentBankingInformation() {
            var _a, _b, _c, _d;
            if (this.filtersPresenter.getCurrentCnabStandard() === constants_1.CnabStandard[240]) {
                return {
                    name: (_a = this.paymentInformationPresenter.payingBankInfo.selectedItem) === null || _a === void 0 ? void 0 : _a.name,
                    id: (_b = this.paymentInformationPresenter.payingBankInfo.selectedItem) === null || _b === void 0 ? void 0 : _b.id
                };
            }
            else {
                return { name: (_c = this.filtersPresenter.bankInfo.selectedItem) === null || _c === void 0 ? void 0 : _c.name, id: (_d = this.filtersPresenter.bankInfo.selectedItem) === null || _d === void 0 ? void 0 : _d.id };
            }
        }
        getCurrentSubsidiaryId() {
            var _a;
            if (this.filtersPresenter.getCurrentCnabStandard() === constants_1.CnabStandard[240]) {
                return (_a = this.paymentInformationPresenter.payingSubsidiary.selectedItem) === null || _a === void 0 ? void 0 : _a.id;
            }
            else {
                return this.filtersPresenter.subsidiary.selectedItem.id;
            }
        }
        clearPaymentInformation() {
            this.paymentInformationPresenter.clearPaymentInformation();
        }
        setPayingSubsidiary(selectedSubsidiary) {
            this.paymentInformationPresenter.setPayingSubsidiary(selectedSubsidiary);
        }
        setPayingBankingInformation(selectedBankingInformation) {
            this.paymentInformationPresenter.setPayingBankingInformation(selectedBankingInformation);
            this.updateFooterContent();
        }
        createSubsidiariesWithoutSubaccountErrorMessage(subsidiaryNames) {
            let formattedSubsidiary = subsidiaryNames[0];
            let messageKey = translationKeys_1.TranslationKeys.BANKGL_MISSING_BANK_GL_SUBACCOUNT_MSG;
            if (subsidiaryNames.length > 1) {
                formattedSubsidiary = subsidiaryNames.join("\n- ");
                messageKey = translationKeys_1.TranslationKeys.BANKGL_MISSING_BANK_GL_SUBACCOUNT_LIST_MSG;
            }
            const bannerContent = new FormattedText_1.default({
                text: translationService.getTranslation(messageKey, [formattedSubsidiary, this.getCurrentBankingInformation().name]),
                whitespace: true
            });
            this.createBannerMessage(translationService.getTranslation(translationKeys_1.TranslationKeys.BANKGL_MISSING_BANK_GL_SUBACCOUNT_TITLE), bannerContent, Type.ERROR);
        }
        changePageSize(pageSize) {
            this.installmentsGridPresenter.changePageSize(pageSize);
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
