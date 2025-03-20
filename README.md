# TTA CMS

## 프로젝트 개요
TTA CMS(TTA Cotnent Management System)은 TTA 서비스의 컨텐츠 관리를 위한 웹 애플리케이션입니다. 이 시스템은 TTA 서비스의 컨텐츠 전반에 대한 관리를 목표로 하고 있습니다.

## 기술 스택
- **프레임워크**: Next.js 14.2.24 (App Router)
- **언어**: TypeScript 5.6.3
- **상태관리**: Redux (@reduxjs/toolkit)
- **스타일링**: TailwindCSS 3.4.1
- **UI 컴포넌트**: Radix UI, Mantine Core, Headless UI
- **폼 관리**: React Hook Form 7.54.2, Zod 3.24.2, Yup
- **HTTP 클라이언트**: Axios 1.7.9
- **차트**: Recharts 2.15.1, ApexCharts 3.37.1
- **날짜 관리**: date-fns 4.1.0, dayjs
- **캘린더**: FullCalendar 6.1.15
- **테이블**: Mantine Datatable 7.12.4, Mantine React Table 1.3.4
- **인증**: NextAuth 4.24.10
- **국제화**: i18next, react-i18next, ni18n
- **에디터**: React Quill, DEXT5 Editor

## 디렉토리 구조
```
.
├── app/                # Next.js App Router 페이지 및 라우팅
│   ├── (auth)/         # 인증 관련 페이지
│   ├── (defaults)/     # 기본 페이지 구성
│   └── api/            # API 라우트
├── components/         # 재사용 가능한 컴포넌트
│   ├── apps/           # 애플리케이션 관련 컴포넌트
│   ├── auth/           # 인증 관련 컴포넌트
│   ├── bulletin-board-management/ # 게시판 관리 컴포넌트
│   ├── common/         # 공통 컴포넌트
│   ├── dashboard/      # 대시보드 컴포넌트
│   ├── layouts/        # 레이아웃 컴포넌트
│   ├── publications-management/ # 출판물 관리 컴포넌트
│   └── ui/             # UI 컴포넌트
├── hooks/              # 커스텀 React Hooks
├── lib/                # 유틸리티 라이브러리 및 설정
├── services/           # API 서비스 및 백엔드 통신
├── store/              # Redux를 이용한 상태관리
├── styles/             # CSS 및 스타일 관련 파일
├── types/              # TypeScript 타입 정의
├── utils/              # 유틸리티 함수
└── public/             # 정적 자산 파일 (이미지 등)
```

## 개발 가이드

### 로컬 개발 환경 설정
```bash
# 의존성 설치
yarn install

# 개발 서버 실행 (기본 포트: 47117)
yarn dev

# 프로덕션 빌드
yarn build

# 프로덕션 서버 실행 (기본 포트: 47101)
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
- **토큰 기반 인증**: 쿠키에 저장된 토큰을 사용
- **미들웨어**: Next.js 미들웨어를 통한 라우트 보호
  - 보호된 라우트: /user-guide, /edit-member-info, /register 등
  - 인증되지 않은 사용자는 /login 페이지로 리디렉션

## 네트워크 구성
- **Domain**: http://211.253.241.175:5002/
- **API**: http://211.253.241.175:8090/

## 주요 컴포넌트
- **레이아웃**: components/layouts 디렉토리에 구현
- **인증**: components/auth 디렉토리에 구현
- **공통 UI**: components/ui, components/common 디렉토리에 구현
- **대시보드**: components/dashboard 디렉토리에 구현

## 배포 프로세스
1. Dockerfile을 사용하여 Node.js Alpine 이미지 기반 컨테이너 빌드
2. docker-compose.yml을 통해 서비스 구성 및 포트 매핑
3. 배포 스크립트: `docker-compose-up.sh`

## 환경 설정
- 개발 환경: `.env.local` 및 `.env` 파일 사용
- 프로덕션 환경: `.env` 파일 사용
