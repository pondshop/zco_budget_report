sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zcobudgetreport/test/integration/pages/ZC_CO_BudgetTrackingReportList",
	"zcobudgetreport/test/integration/pages/ZC_CO_BudgetTrackingReportObjectPage"
], function (JourneyRunner, ZC_CO_BudgetTrackingReportList, ZC_CO_BudgetTrackingReportObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zcobudgetreport') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_CO_BudgetTrackingReportList: ZC_CO_BudgetTrackingReportList,
			onTheZC_CO_BudgetTrackingReportObjectPage: ZC_CO_BudgetTrackingReportObjectPage
        },
        async: true
    });

    return runner;
});

