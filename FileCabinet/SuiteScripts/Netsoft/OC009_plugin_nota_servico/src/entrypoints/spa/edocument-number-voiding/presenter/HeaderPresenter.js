/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "n/ui/widgets/toolkit/StackPanel", "n/ui/widgets/toolkit/Heading", "n/ui/widgets/toolkit/Image", "n/ui/widgets/image/SystemIcon", "n/ui/compounds/app/Presenter", "n/ui/widgets/toolkit/Link", "../../../../lib/urlLib", "../../../../const/translationKeys", "../../services/translationService", "../../../../types/numberVoidingRequest"], function (require, exports, tslib_1, StackPanel_1, Heading_1, Image_1, SystemIcon_1, Presenter_1, Link_1, urlLib_1, translationKeys_1, translationService, numberVoidingRequest_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    StackPanel_1 = tslib_1.__importDefault(StackPanel_1);
    Heading_1 = tslib_1.__importDefault(Heading_1);
    Image_1 = tslib_1.__importDefault(Image_1);
    SystemIcon_1 = tslib_1.__importDefault(SystemIcon_1);
    Presenter_1 = tslib_1.__importDefault(Presenter_1);
    Link_1 = tslib_1.__importDefault(Link_1);
    translationService = tslib_1.__importStar(translationService);
    class HeaderPresenter extends Presenter_1.default {
        constructor(options) {
            super(options);
            this.headerPanel = null;
            this.createHeaderPanel();
        }
        createHeaderPanel() {
            this.headerPanel = StackPanel_1.default.horizontal({
                automationId: "header-panel",
                items: [
                    StackPanel_1.default.horizontal({
                        automationId: "left-panel",
                        items: [
                            new Image_1.default({ automationId: "list-image", image: SystemIcon_1.default.LIST, presentation: true }),
                            new Heading_1.default({
                                automationId: "heading-title",
                                content: translationService.getTranslation(translationKeys_1.TranslationKeys.SPA_EDOC_NUMBER_VOIDING_TITLE),
                                type: Heading_1.default.Type.PAGE_TITLE
                            })
                        ],
                        alignment: StackPanel_1.default.Alignment.CENTER,
                        justification: StackPanel_1.default.Justification.START,
                        itemGap: StackPanel_1.default.GapSize.SMALL,
                        outerGap: StackPanel_1.default.GapSize.MEDIUM,
                        rootStyle: { width: "70%" }
                    }),
                    StackPanel_1.default.horizontal({
                        automationId: "right-panel",
                        items: [
                            new Link_1.default({
                                automationId: "list-link",
                                content: "List",
                                url: (0, urlLib_1.resolveRecordListUrl)({ recordType: numberVoidingRequest_1.NumberVoidingRequestRecordType, params: {} }),
                                rootStyle: {
                                    "font-size": "14px"
                                }
                            }),
                            new Link_1.default({
                                automationId: "search-link",
                                content: "Search",
                                url: (0, urlLib_1.resolveRecordSearchUrl)(numberVoidingRequest_1.NumberVoidingRequestRecordType),
                                rootStyle: {
                                    "font-size": "14px"
                                }
                            })
                        ],
                        alignment: StackPanel_1.default.Alignment.CENTER,
                        justification: StackPanel_1.default.Justification.END,
                        itemGap: StackPanel_1.default.GapSize.MEDIUM,
                        outerGap: StackPanel_1.default.GapSize.LARGE,
                        rootStyle: { width: "30%" }
                    })
                ],
                rootStyle: {
                    "margin-left": "8px"
                }
            });
        }
        render() {
            return this.headerPanel;
        }
        _onCreateView() {
            return this.render();
        }
    }
    exports.default = HeaderPresenter;
});
