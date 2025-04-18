# TTA CMS

## 프로젝트 개요
TTA CMS(TTA Content Management System)은 TTA 서비스의 컨텐츠 관리를 위한 웹 애플리케이션입니다. 이 시스템은 TTA 서비스의 컨텐츠 전반에 대한 관리를 목표로 하고 있습니다.

## 기술 스택
- **프레임워크**:
  - Next.js 14.2.24 (App Router)
- **언어**:
  - TypeScript 5.6.3
- **상태관리**:
  - Redux (@reduxjs/toolkit 1.9.1, react-redux 8.1.3)
- **스타일링**: 
  - TailwindCSS 3.4.1
  - @tailwindcss/forms 0.5.3
  - @tailwindcss/typography 0.5.8
  - @tailwindcss/line-clamp 0.4.4
- **UI 컴포넌트**: 
  - Radix UI (@radix-ui/react-dialog 1.1.6, @radix-ui/react-toast 1.2.2)
  - Mantine Core 7.13.4 (@mantine/core, @mantine/dates, @mantine/hooks)
  - Headless UI 2.2.0
- **폼 관리**: 
  - React Hook Form 7.54.2
  - Zod 3.24.2
  - Yup 0.32.11
  - @hookform/resolvers 4.1.0
- **HTTP 클라이언트**:
  - Axios 1.7.9
- **차트**: 
  - Recharts 2.15.1
  - ApexCharts 3.37.1
- **날짜 관리**: 
  - date-fns 4.1.0
  - dayjs 1.11.13
  - react-flatpickr 3.10.13
- **캘린더**: 
  - FullCalendar 6.1.15 (@fullcalendar/core, @fullcalendar/daygrid, @fullcalendar/interaction, @fullcalendar/react, @fullcalendar/timegrid)
- **테이블**: 
  - Mantine Datatable 7.12.4
  - Mantine React Table 1.3.4
- **인증**: NextAuth 4.24.10
- **국제화**: 
  - i18next 22.4.10
  - react-i18next 12.1.5
  - ni18n 1.0.5
- **에디터**: 
  - React Quill 2.0.0
  - DEXT5 Editor (dext5editor-react 1.0.11)
- **기타 유틸리티**:
  - class-variance-authority 0.7.0
  - clsx 2.1.1
  - tailwind-merge 2.5.4
  - papaparse 5.5.2
  - react-select 5.7.0
  - react-sortablejs 6.1.4
  - react-spinners 0.15.0
  - react-to-print 3.0.5
  - jspdf

## 디렉토리 구조
```
.
├── app/                            # Next.js App Router 페이지 및 라우팅
│   ├── (auth)/                     # 인증 관련 페이지
│   ├── (defaults)/                 # 기본 페이지 구성
│   └── api/                        # API 라우트
├── components/                     # 재사용 가능한 컴포넌트
│   ├── apps/                       # 애플리케이션 관련 컴포넌트
│   ├── auth/                       # 인증 관련 컴포넌트
│   ├── bulletin-board-management/  # 게시판 관리 컴포넌트
│   ├── common/                     # 공통 컴포넌트
│   ├── dashboard/                  # 대시보드 컴포넌트
│   ├── layouts/                    # 레이아웃 컴포넌트
│   ├── publications-management/    # 출판물 관리 컴포넌트
│   └── ui/                         # UI 컴포넌트
├── hooks/                          # 커스텀 React Hooks
├── lib/                            # 유틸리티 라이브러리 및 설정
├── services/                       # API 서비스 및 백엔드 통신
├── store/                          # Redux를 이용한 상태관리
├── styles/                         # CSS 및 스타일 관련 파일
├── types/                          # TypeScript 타입 정의
├── utils/                          # 유틸리티 함수
└── public/                         # 정적 자산 파일 (이미지, dext5 등)
```

## 개발 가이드

### 로컬 개발 환경 설정
```bash
# 의존성 설치
yarn install

# 개발 서버 실행 (기본 포트: 5009)
yarn dev

# 프로덕션 빌드
yarn build

# 프로덕션 서버 실행 (기본 포트: 5009)
yarn start
```

### 도커를 통한 실행
```bash
# 컨테이너 빌드 및 실행
./docker-compose-up.sh

# 또는 직접 명령어 실행
docker-compose build
docker-compose up -d
```

## 인증 및 보안
- **토큰 기반 인증**: 쿠키에 저장된 토큰을 사용 (nookies 2.5.2, universal-cookie 6.1.1)
- **미들웨어**: Next.js 미들웨어를 통한 라우트 보호
  - 보호된 라우트: /user-guide, /edit-member-info, /register 등
  - 인증되지 않은 사용자는 /login 페이지로 리디렉션

## 네트워크 구성
- **Domain**
  - 개발 : http://211.253.241.175:5009/
  - 운영 : http://211.253.241.27:5009/
- **API**
  - 개발
    - 포탈 : http://211.253.241.175:8090/
    - 전략 : http://211.253.241.175:8090/
    - 자문 : http://211.253.241.175:8080/
  - 개발
    - 포탈 : http://211.253.241.27:8090/
    - 전략 : http://211.253.241.27:8090/
    - 자문 : http://211.253.241.27:8080/

## 주요 컴포넌트
- **레이아웃**: components/layouts 디렉토리에 구현
- **인증**: components/auth 디렉토리에 구현
- **공통 UI**: components/ui, components/common 디렉토리에 구현
- **대시보드**: components/dashboard 디렉토리에 구현

## 공통 컴포넌트 구조
```
├── common/                             # 공통 컴포넌트
│   ├── button/                         # 버튼 관련 컴포넌트
│   │   ├── file.tsx                    # 파일 업로드 관련 버튼 (파일선택, 파일변경, 파일삭제)
│   │   └── form.tsx                    # 폼 관련 버튼 (등록, 수정, 삭제, 목록 등)
│   ├── color/                          # 색상 관련 컴포넌트
│   │   ├── color.tsx                   # 전체 애플리케이션 색상 팔레트
│   │   └── form-color.tsx              # 폼 요소 색상 상수
│   ├── datatable/                      # 데이터 테이블 관련 컴포넌트
│   │   ├── data-table.tsx              # 기본 데이터 테이블 폼
│   │   ├── button.tsx                  # 테이블 내 버튼 (등록, 수정, 삭제)
│   │   └── register-button.tsx         # 데이터 등록 버튼
│   ├── datepicker/                     # 날짜 선택 관련 컴포넌트
│   │   ├── UTC-to-KTC.tsx              # UTC-KTC 시간 변환
│   │   └── date-picker.tsx             # 날짜 선택 컴포넌트
│   ├── download/                       # 다운로드 관련 컴포넌트
│   │   └── download-controller.tsx     # 파일 다운로드 컨트롤러
│   ├── form/                           # 폼 관련 컴포넌트
│   │   ├── FormField.tsx               # 기본 폼 필드
│   │   ├── BaseForm.tsx                # 기본 폼 구조
│   │   ├── ErrorMessage.tsx            # 에러 메시지
│   │   ├── FileAttachment.tsx          # 파일 첨부
│   │   ├── FileAttachmentForm.tsx      # 파일 첨부 폼
│   │   ├── Loading.tsx                 # 로딩 상태
│   │   └── data-room/                  # 자료실 폼
│   ├── graph/                          # 그래프/차트 관련 컴포넌트
│   │   ├── date-change.tsx             # 날짜 변경 유틸리티
│   │   ├── line-chart-option.tsx       # 라인 차트 옵션
│   ├── htmlContent/                    # HTML 콘텐츠 관련 컴포넌트
│   │   └── utils.tsx                   # HTML 콘텐츠 처리 유틸리티
│   ├── icon/                           # 아이콘 관련 컴포넌트
│   │   ├── icon-filter.tsx             # 필터 아이콘
│   │   └── icon-selector.tsx           # 아이콘 선택 컴포넌트
│   ├── modal/                          # 모달 관련 컴포넌트
│   │   ├── check-modal.tsx             # 확인 모달
│   │   └── form-modal.tsx              # 폼 모달
│   ├── PDFViewer/                      # PDF 뷰어 관련 컴포넌트
│   │   └── PdfViewer.tsx               # PDF 문서 뷰어
│   ├── search/                         # 검색 관련 컴포넌트
│   │   ├── select-filter.tsx           # 선택 필터
│   │   ├── button-filter.tsx           # 버튼 필터
│   │   ├── datepicker-filter.tsx       # 날짜 선택 필터
│   │   ├── search-form.tsx             # 검색 폼
│   │   ├── searchtype-filter.tsx       # 검색 타입 필터
│   │   └── text-filter.tsx             # 텍스트 필터
│   ├── title/                          # 제목 관련 컴포넌트
│   │   └── modal-title.tsx             # 모달 제목
│   └── validation/                     # 유효성 검사 관련 컴포넌트
```

## 배포 프로세스
1. Dockerfile을 사용하여 Node.js Alpine 이미지 기반 컨테이너 빌드
2. docker-compose.yml을 통해 서비스 구성 및 포트 매핑
3. 배포 스크립트: `docker-compose-up.sh`

## 환경 설정
- 개발 환경: `.env.local` 및 `.env` 파일 사용
- 프로덕션 환경: `.env` 파일 사용
