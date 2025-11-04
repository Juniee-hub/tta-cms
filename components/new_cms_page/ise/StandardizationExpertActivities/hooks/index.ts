/**
 * ISE CMS 표준화 전문가 활동 Hooks
 */

// 전문가 활동 쿼리
export {
    useGetExpertsOrganMngList,
    useGetExpertsOrganMngDetail,
    useUpdateExpertsOrganMngList,
    useGetAnnualApplicationPeriod,
    useInsertAnnualApplicationPeriod,
    useGetMandatoryPerformanceList,
    useGetMandatoryPerformanceDetail,
    useDownExcelMandatoryPerformanceList,
    useUpdateMandatoryPerformanceList,
    useGetActStopList,
    useGetActStopDetail,
    useDownExcelActStopList,
    useUpdateActStopList,
    // 충돌 방지를 위한 별칭 export
    useGetActResultReportList as useGetExpertActResultReportList,
    useGetActResultReportDetail as useGetExpertActResultReportDetail,
    useDownExcelActResultReportList as useDownExcelExpertActResultReportList,
    useGetTripChangeApplicationList as useGetExpertTripChangeApplicationList,
    useUpdateTripChangeApplicationList as useUpdateExpertTripChangeApplicationList,
} from './useExpertActivitiesQueries';

// 추가 활동 쿼리
export {
    useGetAnnualActivityPlanList,
    useGetAnnualActivityPlanDetail,
    useGetDemandSurveyScheduleMngList,
    useGetDemandSurveyScheduleMngDetail,
    useInsertDemandSurveyScheduleMng,
    useUpdateDemandSurveyScheduleMng,
    useDeleteDemandSurveyScheduleMngList,
    useDownExcelDemandSurveyScheduleMngList,
    useGetDemandSurveyActMngList,
    useGetDemandSurveyActMngDetail,
    useUpdateDemandSurveyActMngList,
    useDownExcelDemandSurveyActMngList,
    useGetTripExpensesApplicationList,
    useGetTripExpensesApplicationDetail,
    useUpdateTripExpensesApplicationList,
    useDownExcelTripExpensesApplicationList,
    // 충돌 방지를 위한 별칭 export
    useGetActResultReportList as useGetAdditionalActResultReportList,
    useGetActResultReportDetail as useGetAdditionalActResultReportDetail,
    useDownExcelActResultReportList as useDownExcelAdditionalActResultReportList,
    useGetTripChangeApplicationList as useGetAdditionalTripChangeApplicationList,
    useUpdateTripChangeApplicationList as useUpdateAdditionalTripChangeApplicationList,
    useGetTripChangeApplicationDetail,
} from './useAdditionalActivitiesQueries';


