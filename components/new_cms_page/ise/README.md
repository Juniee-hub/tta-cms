# ISE CMS API 모듈

ISE CMS의 API 및 React Query Hooks를 제공하는 모듈입니다.

## 📁 폴더 구조

```
ise/
├── common/                    # 공통 API
│   ├── api.ts                # 공통 API 함수
│   ├── hooks/
│   │   └── useCommonQueries.ts
│   └── index.ts
├── Statistics/                # 통계관리
│   ├── api/
│   │   ├── statistics.ts     # 통계 API 함수
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useStatisticsQueries.ts
│   │   └── index.ts
│   └── index.ts
├── Member/                    # 회원관리
│   ├── api/
│   │   ├── member.ts         # 회원 API 함수
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useMemberQueries.ts
│   │   └── index.ts
│   └── index.ts
└── Board/                     # 알림마당
    ├── api/
    │   ├── board.ts          # 게시판 API 함수
    │   └── index.ts
    ├── hooks/
    │   ├── useBoardQueries.ts
    │   └── index.ts
    └── index.ts
```

## 🚀 사용 방법

### 1. 공통 API 사용

```typescript
import { 
  useGetCMSCommonCodeList, 
  useGetCMSFileList,
  useDownCMSFile,
  useInsertRejectReason 
} from '@/components/new_cms_page/ise/common';

function MyComponent() {
  // 공통 코드 목록 조회
  const { data: codes, isLoading } = useGetCMSCommonCodeList({
    codeGroup: 'EXPERT_STATUS',
    useYn: 'Y'
  });

  // 파일 목록 조회
  const { data: files } = useGetCMSFileList({
    groupId: 'group123'
  });

  // 파일 다운로드
  const { mutate: downloadFile } = useDownCMSFile();
  
  const handleDownload = () => {
    downloadFile({
      fileId: 'file123',
      fileName: 'document.pdf'
    });
  };

  // 반려 사유 삽입
  const { mutate: insertReject } = useInsertRejectReason();
  
  const handleReject = () => {
    insertReject({
      targetId: 'target123',
      targetType: 'EXPERT',
      rejectReason: '서류 미비'
    });
  };

  return (
    // JSX...
  );
}
```

### 2. 통계관리 API 사용

```typescript
import {
  useGetCmsYearList,
  useGetDemandGraph,
  useGetExpenseGraph,
  useGetExpertGraph,
  useGetExpertSupportGraph,
  useGetMentoringGraph,
  useGetResultGraph
} from '@/components/new_cms_page/ise/Statistics';

function StatisticsPage() {
  // 년도 목록 조회
  const { data: years } = useGetCmsYearList();

  // 수요조사 통계
  const { data: demandData } = useGetDemandGraph({
    year: '2024'
  });

  // 출장 경비 통계
  const { data: expenseData } = useGetExpenseGraph({
    startDate: '2024-01-01',
    endDate: '2024-12-31'
  });

  // 전문가 통계
  const { data: expertData } = useGetExpertGraph({
    year: '2024'
  });

  // 전문가 지원 통계
  const { data: supportData } = useGetExpertSupportGraph({
    year: '2024'
  });

  // 멘토링 통계
  const { data: mentoringData } = useGetMentoringGraph({
    year: '2024'
  });

  // 결과 보고서 통계
  const { data: resultData } = useGetResultGraph({
    year: '2024'
  });

  return (
    // JSX...
  );
}
```

### 3. 회원관리 API 사용

```typescript
import {
  useGetAdminList,
  useGetCMSExpertList,
  useGetCMSExpertDetail,
  useGetCMSExpertHistoryList,
  useUpdateCMSExpertList,
  useDownExcelCMSExpertList
} from '@/components/new_cms_page/ise/Member';

function MemberManagementPage() {
  // 관리자 목록 조회
  const { data: admins } = useGetAdminList({
    page: 0,
    size: 20
  });

  // 전문가 목록 조회
  const { data: experts } = useGetCMSExpertList({
    searchKeyword: 'expertName',
    searchValue: '홍길동',
    page: 0,
    size: 20
  });

  // 전문가 상세 조회
  const { data: expertDetail } = useGetCMSExpertDetail({
    expertId: 'expert123'
  });

  // 전문가 이력 목록 조회
  const { data: histories } = useGetCMSExpertHistoryList({
    expertId: 'expert123',
    page: 0,
    size: 10
  });

  // 전문가 정보 수정
  const { mutate: updateExpert } = useUpdateCMSExpertList();
  
  const handleUpdate = () => {
    updateExpert({
      expertId: 'expert123',
      expertName: '홍길동',
      expertEmail: 'hong@example.com',
      expertStatus: 'ACTIVE'
    });
  };

  // 전문가 목록 엑셀 다운로드
  const { mutate: downloadExcel } = useDownExcelCMSExpertList();
  
  const handleExcelDownload = () => {
    downloadExcel({
      expertStatus: 'ACTIVE'
    });
  };

  return (
    // JSX...
  );
}
```

### 4. 알림마당 API 사용

```typescript
import {
  useGetBoardList,
  useGetBoardDetail,
  useCreateBoardPost,
  useUpdateCmsBoard,
  useInsertAnswer,
  useUpdateAnswer,
  useDownloadBoardFile
} from '@/components/new_cms_page/ise/Board';

function BoardPage() {
  // 게시판 목록 조회
  const { data: boards } = useGetBoardList({
    boardType: 'NOTICE',
    page: 0,
    size: 20
  });

  // 게시판 상세 조회
  const { data: boardDetail } = useGetBoardDetail({
    boardId: 'board123'
  });

  // 게시판 내용 삽입
  const { mutate: createPost } = useCreateBoardPost();
  
  const handleCreate = (files: File[]) => {
    createPost({
      boardType: 'NOTICE',
      boardTitle: '공지사항 제목',
      boardContent: '공지사항 내용',
      files: files
    });
  };

  // 게시판 수정
  const { mutate: updateBoard } = useUpdateCmsBoard();
  
  const handleUpdate = () => {
    updateBoard({
      boardId: 'board123',
      boardTitle: '수정된 제목',
      boardContent: '수정된 내용'
    });
  };

  // 답변 삽입
  const { mutate: insertAnswer } = useInsertAnswer();
  
  const handleAnswer = () => {
    insertAnswer({
      boardId: 'board123',
      answerContent: '답변 내용'
    });
  };

  // 답변 수정
  const { mutate: updateAnswer } = useUpdateAnswer();
  
  const handleUpdateAnswer = () => {
    updateAnswer({
      answerId: 'answer123',
      answerContent: '수정된 답변 내용'
    });
  };

  // 파일 다운로드
  const { mutate: downloadFile } = useDownloadBoardFile();
  
  const handleDownload = () => {
    downloadFile({
      fileId: 'file123',
      fileName: 'attachment.pdf'
    });
  };

  return (
    // JSX...
  );
}
```

## 📋 API 목록

### 공통 API (`/api/v1/ISE/cms/iseCmsCommon/`)

- `GET /DownCMSFile` - 파일 다운로드
- `GET /GetCMSCommonCodeList` - 공통 코드 목록 조회
- `GET /GetCMSFileList` - 파일 목록 조회
- `POST /InsertRejectReason` - 반려 사유 삽입

### 통계관리 API (`/api/v1/ISE/cms/graphMng/`)

- `GET /GetCmsYearList` - 년도 목록 조회
- `GET /GetDemandGraph` - 수요조사 통계
- `GET /GetExpenssGraph` - 출장 경비 사전사후 통계
- `GET /GetExpertGraph` - 전문가 통계
- `GET /GetExpertSupportGraph` - 전문가 지원 통계
- `GET /GetMentoringGraph` - 멘토링 통계
- `GET /GetResultGraph` - 결과 보고서 통계

### 회원관리 API (`/api/v1/ISE/cms/memberManage/`)

- `GET /GetAdminList` - 관리자 목록 조회
- `GET /GetCMSExpertList` - 전문가 목록 조회
- `GET /GetCMSExpertDetail` - 전문가 상세 조회
- `GET /GetCMSExpertHistoryList` - 전문가 이력 목록 조회
- `PUT /UpdateCMSExpertList` - 전문가 목록 수정
- `GET /DownExcelCMSExpertList` - 전문가 목록 엑셀 다운로드

### 알림마당 API (`/api/v1/ISE/cms/board/`)

- `GET /GetBoardList` - 게시판 목록 조회
- `GET /GetBoardDetail` - 게시판 상세 조회
- `POST /CreateBoardPost` - 게시판 내용 삽입
- `PUT /updateCmsBoard` - 게시판 수정
- `POST /InsertAnswer` - 답변 삽입
- `PUT /UpdateAnswer` - 답변 수정
- `GET /DownloadBoardFile` - 게시판 파일 다운로드

## 🔧 기술 스택

- **React Query** (TanStack Query): 서버 상태 관리
- **Axios**: HTTP 클라이언트
- **TypeScript**: 타입 안전성

## 💡 주요 특징

1. **타입 안전성**: 모든 API 파라미터와 응답에 대한 TypeScript 타입 정의
2. **자동 캐싱**: React Query를 통한 자동 캐싱 및 재검증
3. **낙관적 업데이트**: Mutation 성공 시 자동으로 관련 쿼리 무효화
4. **파일 다운로드**: Blob 응답 자동 처리 및 다운로드
5. **에러 처리**: 일관된 에러 처리 방식

## 📝 참고사항

- 모든 API는 `/api/v1/ISE/cms/` 경로를 기본으로 사용합니다.
- React Query의 `staleTime`과 `gcTime`은 API 특성에 맞게 조정되었습니다.
- 파일 업로드/다운로드는 `FormData`와 `Blob` 형식으로 처리됩니다.




