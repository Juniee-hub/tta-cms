# ISE CMS API 구조 설명

## 📦 생성된 파일 구조

```
components/new_cms_page/ise/
├── common/                           # 공통 API 모듈
│   ├── api.ts                       # 공통 API 함수 (파일 다운로드, 공통코드 조회 등)
│   ├── hooks/
│   │   └── useCommonQueries.ts      # 공통 API React Query Hooks
│   └── index.ts                     # Export 파일
│
├── Statistics/                       # 통계관리 모듈
│   ├── api/
│   │   ├── statistics.ts            # 통계 API 함수 (7개 API)
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useStatisticsQueries.ts  # 통계 React Query Hooks
│   │   └── index.ts
│   └── index.ts
│
├── Member/                          # 회원관리 모듈
│   ├── api/
│   │   ├── member.ts                # 회원 API 함수 (6개 API)
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useMemberQueries.ts      # 회원 React Query Hooks
│   │   └── index.ts
│   └── index.ts
│
├── Board/                           # 알림마당 모듈
│   ├── api/
│   │   ├── board.ts                 # 게시판 API 함수 (7개 API)
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useBoardQueries.ts       # 게시판 React Query Hooks
│   │   └── index.ts
│   └── index.ts
│
├── examples/                        # 사용 예제
│   ├── StatisticsExample.tsx        # 통계관리 사용 예제
│   ├── MemberExample.tsx            # 회원관리 사용 예제
│   ├── BoardExample.tsx             # 알림마당 사용 예제
│   └── index.ts
│
├── README.md                        # 사용 가이드
└── API_STRUCTURE.md                 # 이 파일

```

## 🎯 API 엔드포인트 매핑

### 1. 공통 API (`components/new_cms_page/ise/common`)

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/iseCmsCommon/DownCMSFile` | `downCMSFile` | 파일 다운로드 |
| GET | `/api/v1/ISE/cms/iseCmsCommon/GetCMSCommonCodeList` | `getCMSCommonCodeList` | 공통 코드 목록 조회 |
| GET | `/api/v1/ISE/cms/iseCmsCommon/GetCMSFileList` | `getCMSFileList` | 파일 목록 조회 |
| POST | `/api/v1/ISE/cms/iseCmsCommon/InsertRejectReason` | `insertRejectReason` | 반려 사유 삽입 |

**React Query Hooks:**
- `useGetCMSCommonCodeList()` - Query
- `useGetCMSFileList()` - Query
- `useDownCMSFile()` - Mutation
- `useInsertRejectReason()` - Mutation

---

### 2. 통계관리 API (`components/new_cms_page/ise/Statistics`)

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/graphMng/GetCmsYearList` | `getCmsYearList` | 년도 목록 조회 |
| GET | `/api/v1/ISE/cms/graphMng/GetDemandGraph` | `getDemandGraph` | 수요조사 통계 |
| GET | `/api/v1/ISE/cms/graphMng/GetExpenssGraph` | `getExpenseGraph` | 출장 경비 사전사후 통계 |
| GET | `/api/v1/ISE/cms/graphMng/GetExpertGraph` | `getExpertGraph` | 전문가 통계 |
| GET | `/api/v1/ISE/cms/graphMng/GetExpertSupportGraph` | `getExpertSupportGraph` | 전문가 지원 통계 |
| GET | `/api/v1/ISE/cms/graphMng/GetMentoringGraph` | `getMentoringGraph` | 멘토링 통계 |
| GET | `/api/v1/ISE/cms/graphMng/GetResultGraph` | `getResultGraph` | 결과 보고서 통계 |

**React Query Hooks:**
- `useGetCmsYearList()` - Query
- `useGetDemandGraph()` - Query
- `useGetExpenseGraph()` - Query
- `useGetExpertGraph()` - Query
- `useGetExpertSupportGraph()` - Query
- `useGetMentoringGraph()` - Query
- `useGetResultGraph()` - Query

---

### 3. 회원관리 API (`components/new_cms_page/ise/Member`)

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/memberManage/GetAdminList` | `getAdminList` | 관리자 목록 조회 |
| GET | `/api/v1/ISE/cms/memberManage/GetCMSExpertList` | `getCMSExpertList` | 전문가 목록 조회 |
| GET | `/api/v1/ISE/cms/memberManage/GetCMSExpertDetail` | `getCMSExpertDetail` | 전문가 상세 조회 |
| GET | `/api/v1/ISE/cms/memberManage/GetCMSExpertHistoryList` | `getCMSExpertHistoryList` | 전문가 이력 목록 조회 |
| PUT | `/api/v1/ISE/cms/memberManage/UpdateCMSExpertList` | `updateCMSExpertList` | 전문가 목록 수정 |
| GET | `/api/v1/ISE/cms/memberManage/DownExcelCMSExpertList` | `downExcelCMSExpertList` | 전문가 목록 엑셀 다운로드 |

**React Query Hooks:**
- `useGetAdminList()` - Query
- `useGetCMSExpertList()` - Query
- `useGetCMSExpertDetail()` - Query
- `useGetCMSExpertHistoryList()` - Query
- `useUpdateCMSExpertList()` - Mutation
- `useDownExcelCMSExpertList()` - Mutation

---

### 4. 알림마당 API (`components/new_cms_page/ise/Board`)

| HTTP Method | Endpoint | 함수명 | 설명 |
|------------|----------|--------|------|
| GET | `/api/v1/ISE/cms/board/GetBoardList` | `getBoardList` | 게시판 목록 조회 |
| GET | `/api/v1/ISE/cms/board/GetBoardDetail` | `getBoardDetail` | 게시판 상세 조회 |
| POST | `/api/v1/ISE/cms/board/CreateBoardPost` | `createBoardPost` | 게시판 내용 삽입 |
| PUT | `/api/v1/ISE/cms/board/updateCmsBoard` | `updateCmsBoard` | 게시판 수정 |
| POST | `/api/v1/ISE/cms/board/InsertAnswer` | `insertAnswer` | 답변 삽입 |
| PUT | `/api/v1/ISE/cms/board/UpdateAnswer` | `updateAnswer` | 답변 수정 |
| GET | `/api/v1/ISE/cms/board/DownloadBoardFile` | `downloadBoardFile` | 게시판 파일 다운로드 |

**React Query Hooks:**
- `useGetBoardList()` - Query
- `useGetBoardDetail()` - Query
- `useCreateBoardPost()` - Mutation
- `useUpdateCmsBoard()` - Mutation
- `useInsertAnswer()` - Mutation
- `useUpdateAnswer()` - Mutation
- `useDownloadBoardFile()` - Mutation

---

## 💡 주요 기능

### 1. TypeScript 타입 정의
- 모든 API 요청/응답에 대한 타입 정의 제공
- IDE 자동완성 및 타입 체크 지원

### 2. React Query 통합
- 서버 상태 관리 자동화
- 자동 캐싱 및 재검증
- 낙관적 업데이트

### 3. 파일 처리
- 파일 다운로드 자동 처리 (Blob → 다운로드)
- 파일 업로드 FormData 자동 변환
- 엑셀 다운로드 지원

### 4. 에러 처리
- 일관된 에러 응답 구조
- 콘솔 로깅을 통한 디버깅 지원

---

## 🔄 데이터 흐름

```
컴포넌트
    ↓ (Hook 호출)
React Query Hook
    ↓ (API 함수 호출)
API 함수
    ↓ (axios 요청)
백엔드 서버
    ↓ (응답)
API 함수 (타입 변환)
    ↓ (데이터 반환)
React Query (캐싱)
    ↓ (상태 업데이트)
컴포넌트 (리렌더링)
```

---

## 📝 코딩 컨벤션

### API 함수 네이밍
- GET: `get{리소스명}` (예: `getAdminList`)
- POST: `create{리소스명}` 또는 `insert{리소스명}`
- PUT: `update{리소스명}`
- DELETE: `delete{리소스명}`
- 다운로드: `down{리소스명}` 또는 `download{리소스명}`

### Hook 네이밍
- Query: `useGet{리소스명}` (예: `useGetAdminList`)
- Mutation: `use{동사}{리소스명}` (예: `useUpdateCMSExpertList`)

### 파일 구조
```
모듈/
  ├── api/
  │   ├── {모듈명}.ts      # API 함수와 타입 정의
  │   └── index.ts         # Export
  ├── hooks/
  │   ├── use{모듈명}Queries.ts  # React Query Hooks
  │   └── index.ts         # Export
  └── index.ts             # 모듈 전체 Export
```

---

## ✅ 체크리스트

- [x] 공통 API 구현 (4개)
- [x] 통계관리 API 구현 (7개)
- [x] 회원관리 API 구현 (6개)
- [x] 알림마당 API 구현 (7개)
- [x] React Query Hooks 구현
- [x] TypeScript 타입 정의
- [x] 사용 예제 컴포넌트 작성
- [x] README 작성
- [x] 린트 에러 없음

**총 24개의 API 엔드포인트가 구현되었습니다.**

---

## 🚀 다음 단계

1. **실제 백엔드 연동 테스트**
   - API 응답 구조 확인 및 타입 조정
   - 에러 응답 처리 추가

2. **추가 모듈 구현**
   - 다른 ISE CMS 모듈들도 동일한 패턴으로 구현

3. **공통 컴포넌트 개발**
   - 테이블, 폼, 검색 등 재사용 가능한 컴포넌트

4. **테스트 코드 작성**
   - API 함수 단위 테스트
   - Hook 테스트

5. **문서화**
   - Storybook 추가
   - API 문서 자동 생성




