sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zcobudgetreport',
            componentId: 'ZC_CO_BudgetTrackingReportList',
            contextPath: '/ZC_CO_BudgetTrackingReport'
        },
        CustomPageDefinitions
    );
});