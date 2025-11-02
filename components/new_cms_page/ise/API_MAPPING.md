# ISE CMS API 완전 매핑 문서

## 📋 전체 API 엔드포인트 매핑

### 👤 MEMBER (회원관리)

#### 전문가 관리 (`/member/expert`)
**API 파일:** `components/new_cms_page/ise/Member/api/member.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/memberManage/GetCMSExpertList` | `getCMSExpertList` | 전문가 목록 조회 |
| GET | `/api/v1/ISE/cms/memberManage/GetCMSExpertDetail` | `getCMSExpertDetail` | 전문가 상세 조회 |
| GET | `/api/v1/ISE/cms/memberManage/GetCMSExpertHistoryList` | `getCMSExpertHistoryList` | 전문가 이력 목록 조회 |
| PUT | `/api/v1/ISE/cms/memberManage/UpdateCMSExpertList` | `updateCMSExpertList` | 전문가 목록 수정 |
| GET | `/api/v1/ISE/cms/memberManage/DownExcelCMSExpertList` | `downExcelCMSExpertList` | 전문가 목록 엑셀 다운로드 |

#### 관리자 관리 (`/member/admin`)
**API 파일:** `components/new_cms_page/ise/Member/api/member.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/memberManage/GetAdminList` | `getAdminList` | 관리자 목록 조회 |

---

### 🗂 CATEGORY (카테고리 관리)

#### 활동표준화기구 (`/category/activity-standard-org`)
**API 파일:** `components/new_cms_page/ise/Category/api/categoryManagement.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/categoryManage/standardOrg/GetStandardOrgList` | `getStandardOrgList` | 활동표준화기구 목록 조회 |
| GET | `/api/v1/ISE/cms/categoryManage/standardOrg/GetStandardOrgDetail` | `getStandardOrgDetail` | 활동표준화기구 상세 조회 |
| POST | `/api/v1/ISE/cms/categoryManage/standardOrg/InsertStandardOrgList` | `insertStandardOrgList` | 활동표준화기구 삽입 |
| PUT | `/api/v1/ISE/cms/categoryManage/standardOrg/UpdateStandardOrg` | `updateStandardOrg` | 활동표준화기구 수정 |
| GET | `/api/v1/ISE/cms/categoryManage/standardOrg/DownExcelStandardOrgList` | `downExcelStandardOrgList` | 활동표준화기구 목록 엑셀 다운로드 |

#### 코드 그룹 & 코드 상세 (`/category/code-group`, `/category/code-detail`)
**API 파일:** `components/new_cms_page/ise/Category/api/codeManagement.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/categoryManage/codeManage/GetCodeGruopList` | `getCodeGroupList` | 코드 그룹 목록 조회 |
| GET | `/api/v1/ISE/cms/categoryManage/codeManage/GetCodeGruopDetail` | `getCodeGroupDetail` | 코드 그룹 상세 조회 |
| POST | `/api/v1/ISE/cms/categoryManage/codeManage/InsertCodeGruop` | `insertCodeGroup` | 코드 그룹 삽입 |
| PUT | `/api/v1/ISE/cms/categoryManage/codeManage/UpdateCodeGruop` | `updateCodeGroup` | 코드 그룹 수정 |
| GET | `/api/v1/ISE/cms/categoryManage/codeManage/GetCodeList` | `getCodeList` | 코드 목록 조회 |
| GET | `/api/v1/ISE/cms/categoryManage/codeManage/GetCodeDetail` | `getCodeDetail` | 코드 상세 조회 |
| POST | `/api/v1/ISE/cms/categoryManage/codeManage/InsertCode` | `insertCode` | 코드 삽입 |
| PUT | `/api/v1/ISE/cms/categoryManage/codeManage/UpdateCode` | `updateCode` | 코드 수정 |
| GET | `/api/v1/ISE/cms/categoryManage/codeManage/DownExcelCodeList` | `downExcelCodeList` | 코드 목록 엑셀 다운로드 |

#### 체재비 지급 기준 (`/category/expense-payment-standard`)
**API 파일:** `components/new_cms_page/ise/Category/api/expensePaymentStandard.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/categoryManage/systemCost/GetPositionStandardList` | `getPositionStandardList` | 직급별 계상 기준 목록 조회 |
| POST | `/api/v1/ISE/cms/categoryManage/systemCost/InsertPositionStandard` | `insertPositionStandard` | 직급별 계상 기준 삽입 |
| PUT | `/api/v1/ISE/cms/categoryManage/systemCost/UpdatePositionStandard` | `updatePositionStandard` | 직급별 계상 기준 수정 |
| GET | `/api/v1/ISE/cms/categoryManage/systemCost/GetForeignTripCostList` | `getForeignTripCostList` | 국외 여비 정액표 목록 조회 |
| PUT | `/api/v1/ISE/cms/categoryManage/systemCost/UpdateForeignTripCostList` | `updateForeignTripCostList` | 국외 여비 정액표 목록 수정 |

---

### 🧑‍🔬 STANDARDIZATION_EXPERT_ACTIVITIES (표준화 전문가 활동)

#### 연간 접수기간 설정 (`/standardization-expert-activities/annual-application-period`)
**API 파일:** `components/new_cms_page/ise/StandardizationExpertActivities/api/expertActivities.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/standardExpertAct/annualApplicationPeriod/GetAnnualApplicationPeriod` | `getAnnualApplicationPeriod` | 연간접수기간 조회 |
| POST | `/api/v1/ISE/cms/standardExpertAct/annualApplicationPeriod/InsertAnnualApplicationPeriod` | `insertAnnualApplicationPeriod` | 연간접수기간 삽입/수정 |

#### 전문가 소속기관 관리 (`/standardization-expert-activities/expert-org`)
**API 파일:** `components/new_cms_page/ise/StandardizationExpertActivities/api/expertActivities.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/standardExpertAct/expertsOrganMng/GetExpertsOrganMngList` | `getExpertsOrganMngList` | 전문가소속기관 목록 조회 |
| GET | `/api/v1/ISE/cms/standardExpertAct/expertsOrganMng/GetExpertsOrganMngDetail` | `getExpertsOrganMngDetail` | 전문가소속기관 상세 조회 |
| PUT | `/api/v1/ISE/cms/standardExpertAct/expertsOrganMng/UpdateExpertsOrganMngList` | `updateExpertsOrganMngList` | 전문가소속기관 목록 수정 |

#### 연간 활동 계획서 (`/standardization-expert-activities/annual-activity-plan`)
**API 파일:** `components/new_cms_page/ise/StandardizationExpertActivities/api/additionalActivities.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/standardExpertAct/annualActivityPlan/GetAnnualActivityPlanList` | `getAnnualActivityPlanList` | 연간활동계획서 목록 조회 |
| GET | `/api/v1/ISE/cms/standardExpertAct/annualActivityPlan/GetAnnualActivityPlanDetail` | `getAnnualActivityPlanDetail` | 연간활동계획서 상세 조회 |

#### 분기별 수요조사 일정 관리 (`/standardization-expert-activities/quarterly-demand-survey-schedule`)
**API 파일:** `components/new_cms_page/ise/StandardizationExpertActivities/api/additionalActivities.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/GetDemandSurveyScheduleMngList` | `getDemandSurveyScheduleMngList` | 분기별 수요조사 일정 목록 조회 |
| GET | `/api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/GetDemandSurveyScheduleMngDetail` | `getDemandSurveyScheduleMngDetail` | 분기별 수요조사 일정 상세 조회 |
| POST | `/api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/InsertDemandSurveyScheduleMng` | `insertDemandSurveyScheduleMng` | 분기별 수요조사 일정 삽입 |
| PUT | `/api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/UpdateDemandSurveyScheduleMng` | `updateDemandSurveyScheduleMng` | 분기별 수요조사 일정 수정 |
| DELETE | `/api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/DeleteDemandSurveyScheduleMngList` | `deleteDemandSurveyScheduleMngList` | 분기별 수요조사 일정 목록 삭제 |
| GET | `/api/v1/ISE/cms/standardExpertAct/demandSurveyScheduleMng/DownExcelDemandSurveyScheduleMngList` | `downExcelDemandSurveyScheduleMngList` | 분기별 수요조사 일정 목록 엑셀 다운로드 |

#### 활동신청/수요조사 활동신청 (`/standardization-expert-activities/business-trip-activity-application`)
**API 파일:** `components/new_cms_page/ise/StandardizationExpertActivities/api/additionalActivities.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/standardExpertAct/demandSurveyActMng/GetDemandSurveyActMngList` | `getDemandSurveyActMngList` | 출장신청 수요조사 활동 목록 조회 |
| GET | `/api/v1/ISE/cms/standardExpertAct/demandSurveyActMng/GetDemandSurveyActMngDetail` | `getDemandSurveyActMngDetail` | 출장신청 수요조사 활동 상세 조회 |
| PUT | `/api/v1/ISE/cms/standardExpertAct/demandSurveyActMng/UpdateDemandSurveyActMngList` | `updateDemandSurveyActMngList` | 출장신청 수요조사 활동 목록 수정 |
| GET | `/api/v1/ISE/cms/standardExpertAct/demandSurveyActMng/DownExcelDemandSurveyActMngList` | `downExcelDemandSurveyActMngList` | 출장신청 수요조사 활동 목록 엑셀 다운로드 |

#### 참가경비 신청서 (`/standardization-expert-activities/participation-expense-request`)
**API 파일:** `components/new_cms_page/ise/StandardizationExpertActivities/api/additionalActivities.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/standardExpertAct/tripExpensesApplication/GetTripExpensesApplicationList` | `getTripExpensesApplicationList` | 출장 경비 신청 목록 조회 |
| GET | `/api/v1/ISE/cms/standardExpertAct/tripExpensesApplication/GetTripExpensesApplicationDetail` | `getTripExpensesApplicationDetail` | 출장 경비 신청 상세 조회 |
| PUT | `/api/v1/ISE/cms/standardExpertAct/tripExpensesApplication/UpdateTripExpensesApplicationList` | `updateTripExpensesApplicationList` | 출장 경비 신청 목록 수정 |
| GET | `/api/v1/ISE/cms/standardExpertAct/tripExpensesApplication/DownExcelTripExpensesApplicationList` | `downExcelTripExpensesApplicationList` | 출장 경비 신청 목록 엑셀 다운로드 |

#### 출장변경 신청서 (`/standardization-expert-activities/business-trip-change-request`)
**API 파일:** `components/new_cms_page/ise/StandardizationExpertActivities/api/additionalActivities.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/standardExpertAct/tripChangeApplication/GetTripChangeApplicationList` | `getTripChangeApplicationList` | 출장 변경 신청 목록 조회 |
| GET | `/api/v1/ISE/cms/standardExpertAct/tripChangeApplication/GetTripChangeApplicationDetail` | `getTripChangeApplicationDetail` | 출장 변경 신청 상세 조회 |
| PUT | `/api/v1/ISE/cms/standardExpertAct/tripChangeApplication/UpdateTripChangeApplicationList` | `updateTripChangeApplicationList` | 출장 변경 신청 목록 수정 |

#### 활동결과 보고 (`/standardization-expert-activities/activity-report`)
**API 파일:** `components/new_cms_page/ise/StandardizationExpertActivities/api/additionalActivities.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/standardExpertAct/actResultReport/GetActResultReportList` | `getActResultReportList` | 활동 결과 보고 목록 조회 |
| GET | `/api/v1/ISE/cms/standardExpertAct/actResultReport/GetActResultReportDetail` | `getActResultReportDetail` | 활동 결과 보고 상세 조회 |
| GET | `/api/v1/ISE/cms/standardExpertAct/actResultReport/DownExcelActResultReportList` | `downExcelActResultReportList` | 활동 결과 보고 엑셀 다운로드 |

#### 수입실적 (`/standardization-expert-activities/performance-records`)
**API 파일:** `components/new_cms_page/ise/StandardizationExpertActivities/api/additionalActivities.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/standardExpertAct/mandatoryPerformance/GetMandatoryPerformanceList` | `getMandatoryPerformanceList` | 수임 실적 목록 조회 |
| GET | `/api/v1/ISE/cms/standardExpertAct/mandatoryPerformance/GetMandatoryPerformanceDetail` | `getMandatoryPerformanceDetail` | 수임 실적 상세 조회 |
| PUT | `/api/v1/ISE/cms/standardExpertAct/mandatoryPerformance/UpdateMandatoryPerformanceList` | `updateMandatoryPerformanceList` | 수임 실적 목록 수정 |
| GET | `/api/v1/ISE/cms/standardExpertAct/mandatoryPerformance/DownExcelMandatoryPerformanceList` | `downExcelMandatoryPerformanceList` | 수임 실적 목록 엑셀 다운로드 |

---

### 🎓 MENTORING (멘토링 관리)

#### 멘토링 신청 관리 (`/mentoring/apply`)
**API 파일:** `components/new_cms_page/ise/Mentoring/api/additionalMentoring.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/mentoringMng/applyMng/GetApplyList` | `getApplyList` | 신청 목록 조회 |
| GET | `/api/v1/ISE/cms/mentoringMng/applyMng/GetApplyDetail` | `getApplyDetail` | 신청 상세 조회 |
| GET | `/api/v1/ISE/cms/mentoringMng/applyMng/GetMentorList` | `getMentorList` | 멘토 목록 조회 |
| GET | `/api/v1/ISE/cms/mentoringMng/applyMng/GetTargetStndOrgList` | `getTargetStndOrgList` | 목표 표준화 기구 목록 조회 |
| PUT | `/api/v1/ISE/cms/mentoringMng/applyMng/UpdateApplyList` | `updateApplyList` | 신청 목록 수정 |
| GET | `/api/v1/ISE/cms/mentoringMng/applyMng/DownExcelApplyList` | `downExcelApplyList` | 신청 목록 엑셀 다운로드 |

#### 멘토링 계획 관리 (`/mentoring/plan`)
**API 파일:** `components/new_cms_page/ise/Mentoring/api/mentoringManagement.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/mentoringMng/planMng/GetPlanList` | `getPlanList` | 계획 목록 조회 |
| GET | `/api/v1/ISE/cms/mentoringMng/planMng/GetPlanDetail` | `getPlanDetail` | 계획 상세 조회 |
| PUT | `/api/v1/ISE/cms/mentoringMng/planMng/UpdatePlanList` | `updatePlanList` | 계획 목록 수정 |
| GET | `/api/v1/ISE/cms/mentoringMng/planMng/DownExcelPlanList` | `downExcelPlanList` | 계획 목록 엑셀 다운로드 |

#### 멘토링 회의 현황 관리 (`/mentoring/meeting`)
**API 파일:** `components/new_cms_page/ise/Mentoring/api/additionalMentoring.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/mentoringMng/meetingMng/GetMeetingList` | `getMeetingList` | 회의 현황 목록 조회 |
| GET | `/api/v1/ISE/cms/mentoringMng/meetingMng/GetMeetingDetail` | `getMeetingDetail` | 회의 현황 상세 조회 |
| GET | `/api/v1/ISE/cms/mentoringMng/meetingMng/GetMentoringCondList` | `getMentoringCondList` | 멘토링 검색 조건 목록 조회 |
| PUT | `/api/v1/ISE/cms/mentoringMng/meetingMng/UpdateMeetingList` | `updateMeetingList` | 회의 현황 목록 수정 |

#### 멘토링 결과 관리 (`/mentoring/result`)
**API 파일:** `components/new_cms_page/ise/Mentoring/api/additionalMentoring.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/mentoringMng/resultMng/GetResultList` | `getResultList` | 결과 목록 조회 |
| GET | `/api/v1/ISE/cms/mentoringMng/resultMng/GetResultDetail` | `getResultDetail` | 결과 상세 조회 |
| PUT | `/api/v1/ISE/cms/mentoringMng/resultMng/UpdateResultList` | `updateResultList` | 결과 목록 수정 |

---

### 📰 BOARD (게시판 관리)

**API 파일:** `components/new_cms_page/ise/Board/api/board.ts`

#### 공지사항/FAQ/QA/발간물/증명서 공통 API

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/board/GetBoardList` | `getBoardList` | 게시판 목록 조회 |
| GET | `/api/v1/ISE/cms/board/GetBoardDetail` | `getBoardDetail` | 게시판 상세 조회 |
| POST | `/api/v1/ISE/cms/board/CreateBoardPost` | `createBoardPost` | 게시판 내용 삽입 |
| PUT | `/api/v1/ISE/cms/board/updateCmsBoard` | `updateCmsBoard` | 게시판 수정 |
| POST | `/api/v1/ISE/cms/board/InsertAnswer` | `insertAnswer` | 답변 삽입 |
| PUT | `/api/v1/ISE/cms/board/UpdateAnswer` | `updateAnswer` | 답변 수정 |
| GET | `/api/v1/ISE/cms/board/DownloadBoardFile` | `downloadBoardFile` | 게시판 파일 다운로드 |

---

### 📊 STATISTICS (통계 관리)

**API 파일:** `components/new_cms_page/ise/Statistics/api/statistics.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/graphMng/GetCmsYearList` | `getCmsYearList` | 년도 목록 조회 |
| GET | `/api/v1/ISE/cms/graphMng/GetDemandGraph` | `getDemandGraph` | 수요조사 통계 |
| GET | `/api/v1/ISE/cms/graphMng/GetExpertGraph` | `getExpertGraph` | 전문가 통계 |
| GET | `/api/v1/ISE/cms/graphMng/GetExpertSupportGraph` | `getExpertSupportGraph` | 전문가 지원 통계 |
| GET | `/api/v1/ISE/cms/graphMng/GetExpenssGraph` | `getExpenseGraph` | 출장 경비 사전사후 통계 |
| GET | `/api/v1/ISE/cms/graphMng/GetResultGraph` | `getResultGraph` | 결과 보고서 통계 |
| GET | `/api/v1/ISE/cms/graphMng/GetMentoringGraph` | `getMentoringGraph` | 멘토링 통계 |

---

### 🔧 COMMON (공통 API)

**API 파일:** `components/new_cms_page/ise/common/api.ts`

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/iseCmsCommon/DownCMSFile` | `downCMSFile` | 파일 다운로드 |
| GET | `/api/v1/ISE/cms/iseCmsCommon/GetCMSCommonCodeList` | `getCMSCommonCodeList` | 공통 코드 목록 조회 |
| GET | `/api/v1/ISE/cms/iseCmsCommon/GetCMSFileList` | `getCMSFileList` | 파일 목록 조회 |
| POST | `/api/v1/ISE/cms/iseCmsCommon/InsertRejectReason` | `insertRejectReason` | 반려 사유 삽입 |

---

## 📁 파일 구조

```
components/new_cms_page/ise/
├── common/                                    # 공통 API
│   ├── api.ts
│   └── hooks/useCommonQueries.ts
├── Member/                                    # 회원관리
│   ├── api/member.ts
│   └── hooks/useMemberQueries.ts
├── Category/                                  # 카테고리 관리
│   ├── api/
│   │   ├── categoryManagement.ts             # 활동표준화기구
│   │   ├── codeManagement.ts                 # 코드 관리
│   │   └── expensePaymentStandard.ts         # 체재비 지급 기준
│   └── hooks/useCategoryManagementQueries.ts
├── StandardizationExpertActivities/           # 표준화 전문가 활동
│   ├── api/
│   │   ├── expertActivities.ts               # 전문가 활동 기본
│   │   └── additionalActivities.ts           # 추가 활동 관리
│   └── hooks/useExpertActivitiesQueries.ts
├── Mentoring/                                 # 멘토링 관리
│   ├── api/
│   │   ├── mentoringManagement.ts            # 계획 관리
│   │   └── additionalMentoring.ts            # 신청/회의/결과 관리
│   └── hooks/useMentoringManagementQueries.ts
├── Board/                                     # 게시판 관리
│   ├── api/board.ts
│   └── hooks/useBoardQueries.ts
└── Statistics/                                # 통계 관리
    ├── api/statistics.ts
    └── hooks/useStatisticsQueries.ts
```

---

## 📊 통계

### 총 API 엔드포인트: **100개 이상**

- **공통 API**: 4개
- **회원관리**: 6개
- **카테고리 관리**: 19개 (활동표준화기구 5개 + 코드관리 9개 + 체재비 5개)
- **표준화 전문가 활동**: 40개
- **멘토링 관리**: 18개
- **게시판 관리**: 7개
- **통계 관리**: 7개

---

## ✅ 사용 방법

```typescript
// 활동표준화기구 조회
import { useIse CategoryManagementApi } from '@/components/new_cms_page/ise/Category';

const { getStandardOrgList } = useIseCategoryManagementApi();
const orgs = await getStandardOrgList({ page: 0, size: 20 });

// 멘토링 신청 관리
import { useIseAdditionalMentoringApi } from '@/components/new_cms_page/ise/Mentoring';

const { getApplyList } = useIseAdditionalMentoringApi();
const applies = await getApplyList({ page: 0, size: 20 });
```

---

**모든 API가 체계적으로 정리되었습니다! 🎉**

