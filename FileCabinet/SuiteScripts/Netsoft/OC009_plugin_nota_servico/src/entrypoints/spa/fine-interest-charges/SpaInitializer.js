/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "./reducers/MainReducer", "n/ui/compounds/app/Presenter", "./presenters/MainPresenter", "n/ui/classes/app/Store", "../services/translationService", "./translationKeys"], function (require, exports, tslib_1, MainReducer_1, Presenter_1, MainPresenter_1, Store_1, translationService, translationKeys_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FinanceChargesPage = void 0;
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    MainPresenter_1 = tslib_1.__importDefault(MainPresenter_1);
    Store_1 = tslib_1.__importDefault(Store_1);
    translationService = tslib_1.__importStar(translationService);
    class FinanceChargesPage {
        initialize(context) {
            try {
                translationService.getTranslations(translationKeys_1.FinanceChargesTranslationKeys);
                const appContext = this.createAppContext(context.uifContext);
                const view = Presenter_1.default.create(MainPresenter_1.default, {
                    parentContext: appContext
                }).createView();
                context.setContent(view);
            }
            catch (e) {
                console.log(e);
            }
        }
        createAppContext(uifContext) {
            const storeOptions = {
                state: MainReducer_1.MainReducer.initialState,
                reducer: MainReducer_1.MainReducer
            };
            const store = new Store_1.default(storeOptions);
            const appContext = uifContext.createChild({
                name: "root",
                state: store.state,
                actionDispatch: (action) => {
                    store.dispatch(action);
                }
            });
            store.on(Store_1.default.Event.STATE_CHANGED, (args) => {
                appContext.state = args.currentState;
            });
            appContext.state = store.state;
            return appContext;
        }
    }
    exports.FinanceChargesPage = FinanceChargesPage;
});
