import { FFW, THREE_GPP, TDC, ISO } from '@/constants/routes';

export const menuData = [
    {
        label: '홈 (대시보드)',
        href: '/',
        activeCondition: '/',
    },
    {
        label: '표준화포탈',
        submenu: [
            {
                label: '시스템 관리',
                subSubmenu: [
                    { label: '메인배너 관리', href: '/apps/mainbannerManager' },
                    { label: '팝업 관리', href: '/apps/popups' },
                    { label: '주요 행사 관리', href: '/apps/majorEvent' },
                    { label: '사이트 관리', href: '/apps/siteManager' },
                    { label: '메뉴 관리', href: '/apps/menuManager' },
                    { label: '약관 관리', href: '/apps/termsManager' },
                    { label: '코드 관리', href: '/apps/codeManager' },
                    { label: 'IP 관리', href: '/apps/IPblockManager' },
                ],
            },
            {
                label: '사용자 관리',
                subSubmenu: [
                    { label: '회원 관리', href: '/apps/memberManager' },
                    { label: 'TTA 직원 관리', href: '/apps/TTAStaffManager' },
                    { label: '개인정보처리이력', href: '/apps/infoProcessingLog' },
                ],
            },
            {
                label: '권한 관리',
                subSubmenu: [
                    { label: '최고관리자 관리', href: '/apps/topManager' },
                    { label: '직원 권한 관리', href: '/apps/employeeAccess' },
                    { label: '권한 관리', href: '/apps/permissionsManager' },
                ],
            },
            {
                label: '발간물 관리',
                subSubmenu: [
                    {
                        label: '정기간행물 관리',
                        sub2Submenu: [
                            { label: 'TTA저널', href: '/apps/periodicals-management/tta-journal' },
                            { label: 'ICT Standard Weekly', href: '/apps/periodicals-management/ict-standard-weekly' },
                            { label: '해외 ICT 표준화 동향정보', href: '/apps/periodicals-management/ict-standard-trend-information' },
                        ],
                    },
                    {
                        label: '권한 관리',
                        sub2Submenu: [
                            { label: '최고관리자 관리', href: '/apps/topManager' },
                            { label: '직원 권한 관리', href: '/apps/employeeAccess' },
                            { label: '권한 관리', href: '/apps/permissionsManager' },
                        ],
                    },

                    {
                        label: '단행본 관리',
                        sub2Submenu: [
                            { label: '표준해설서/자문사례집', href: '/apps/single-volume-management/advisory-casebook' },
                            { label: 'ICT 표준화 추진체계 분석서', href: '/apps/single-volume-management/promotion-system-analysis-report' },
                            { label: '이슈리포트', href: '/apps/single-volume-management/issue-report' },
                            { label: 'ICT 융합 표준 프레임워크', href: '/apps/single-volume-management/convergence-standard-framework' },
                            { label: 'ICT 우수표준/핫이슈', href: '/apps/single-volume-management/hot-issues' },
                            { label: '표준 동영상 관리', href: '/apps/single-volume-management/standard-video-management' },
                        ],
                    },
                ],
            },
            {
                label: '게시판 관리',
                subSubmenu: [
                    { label: '공지사항 관리', href: '/apps/bulletin-board-management/announcements' },
                    { label: 'FAQ 관리', href: '/apps/bulletin-board-management/faq' },
                    { label: 'Q&A 관리', href: '/apps/bulletin-board-management/q&a' },
                    { label: '자료실 관리', href: '/apps/bulletin-board-management/data-room' },
                ],
            },
        ],
    },
    {
        label: 'ICT 표준화 전략',
        subSubmenu: [
            {
                label: '로드맵/전략맵',
                href: '/apps/roadmap-strategymap',
            },
            {
                label: '활용맵',
                href: '/apps/utilization-map',
            },
            {
                label: '표준구조모델',
                href: '/apps/ict-strategy/standard-structure',
            },
            // {
            //     label: '표준구조모델',
            //     sub2Submenu: [
            //         { label: '데이터 대시보드', href: '/apps/ict-strategy/standard-structure' },
            //         { label: '데이터관리', href: '/apps/ict-strategy/standard-structure' },
            //         { label: '융합서비스 키워드 관리', href: '/apps/ict-strategy/standard-structure' },
            //         { label: '데이터 이용현황', href: '/apps/ict-strategy/standard-structure' },
            //         { label: '접속자 통계', href: '/apps/ict-strategy/standard-structure' },
            //         { label: '시스템 관리', href: '/apps/ict-strategy/standard-structure' },
            //     ],
            // },
            {
                label: '설문조사 관리',
                href: '/apps/survey-manager',
            },
            {
                label: '코드 관리',
                href: '/apps/code-manager-ict',
            },
        ],
    },
    {
        // label: 'ICT 자문시스템', href: 'http://118.69.183.202:47103/'
        label: 'ICT 자문시스템',
        submenu: [
            {
                label: '회원관리',
                subSubmenu: [
                    { label: '기업', href: '/apps/ict-advisory-system/manage-member/enterprise' },
                    { label: '기업담당자', href: '/apps/ict-advisory-system/manage-member/corporate-manager' },
                    { label: '전문가', href: '/apps/ict-advisory-system/manage-member/expert' },
                    { label: '관리자', href: '/apps/ict-advisory-system/manage-member/manager' },
                    { label: '개인정보열람이력관리', href: '/apps/ict-advisory-system/manage-member/personal-info-access-history' },
                ],
            },
            {
                label: '자문관리',
                subSubmenu: [
                    { label: '자문일정', href: '/apps/ict-advisory-system/consult-schedule' },
                    { label: '신청자문관리', href: '/apps/ict-advisory-system/app-consult-manager' },
                    { label: '자문결과관리', href: '/apps/ict-advisory-system/consult-results-manager' },
                    { label: '중단자문관리', href: '/apps/ict-advisory-system/consult-stop-manager' },
                    { label: '기술분류관리', href: '/apps/ict-advisory-system/technology-classify-manager' },
                    { label: '설문관리', href: '/apps/ict-advisory-system/survey-manager' },
                    { label: '데이터관리', href: '/apps/ict-advisory-system/data-manager' },
                ],
            },
            {
                label: '정보관리',
                subSubmenu: [
                    // { label: 'ICT 표준자문', href: '/apps/ict-advisory-system/advisory-standard' },
                    { label: '자문사례관리', href: '/apps/ict-advisory-system/advisory-case-manager' },
                    { label: '공지사항', href: '/apps/ict-advisory-system/announcement' },
                    { label: '자료실', href: '/apps/ict-advisory-system/data-room' },
                    { label: '팝업창관리', href: '/apps/ict-advisory-system/popup-windown-manager' },
                    { label: '서브배너관리', href: '/apps/ict-advisory-system/subbanner-manager' },
                    { label: '통계관리', href: '/apps/ict-advisory-system/statistical-manager' },
                ],
            },
            {
                label: '상담/메일관리',
                subSubmenu: [
                    { label: 'FAQ관리', href: '/apps/ict-advisory-system/FAQ' },
                    { label: 'Q&A관리', href: '/apps/ict-advisory-system/QnA-manager' },
                    { label: '메일발송', href: '/apps/ict-advisory-system/sending-mail' },
                    { label: '수신거부관리', href: '/apps/ict-advisory-system/rejection-manager' },
                    { label: '자동발송메일내역', href: '/apps/ict-advisory-system/auto-send-email-history' },
                ],
            },
            {
                label: '콘텐츠관리',
                subSubmenu: [
                    { label: '메뉴 관리', href: '/apps/ict-advisory-system/manage-menu-list' },
                    { label: '약관관리', href: '/apps/ict-advisory-system/terms-conditions-manager' },
                    { label: '메인관리', href: '/apps/ict-advisory-system/main-manager' },
                ],
            },
            {
                label: '시스템관리',
                subSubmenu: [
                    { label: '공통코드관리', href: '/apps/ict-advisory-system/system-admin' },
                    { label: '공통상세코드', href: '/apps/ict-advisory-system/common-detail-code' },
                ],
            },
            {
                label: '로그아웃',
            },
        ],
    },
    {
        label: 'ICT 표준화 포럼',
        submenu: [
            {
                label: 'ICT 표준화 포럼 관리',
                subSubmenu: [
                    { label: '포럼소식', href: FFW.FORUM.NEWS },
                    { label: '포럼관리', href: FFW.FORUM.BOARD },
                ],
            },
            {
                label: '게시판 관리',
                subSubmenu: [
                    { label: '공지사항', href: FFW.BOARD.NOTICE },
                    { label: '자료실', href: FFW.BOARD.LIBRARY },
                    { label: 'FAQ', href: FFW.BOARD.FAQ },
                ],
            },
            {
                label: '회의일정(국내)',
                href: FFW.MEETING,
            },
            {
                label: '기술분야 관리',
                href: FFW.TECH_FIELD,
            },
            {
                label: '기구명 관리',
                href: FFW.ORGANIZATION,
            },
            {
                label: '관리자 관리',
                href: FFW.ADMIN_MANAGEMENT,
            },
        ],
    },
    { label: '사업참가자', href: '/error' },
    {
        label: '3GPP',
        submenu: [
            {
                label: '3GPP 회원 관리',
                subSubmenu: [
                    { label: '운영자 관리', href: THREE_GPP.MEMBER.OPERATOR },
                    { label: '회원 관리', href: THREE_GPP.MEMBER.LIST },
                    { label: '회원승인 관리', href: THREE_GPP.MEMBER.APPROVAL },
                    { label: '소속기관변경 관리', href: THREE_GPP.MEMBER.AFFILIATION_CHANGE },
                ],
            },
            {
                label: '컨텐츠 관리',
                subSubmenu: [
                    { label: '메인 컨텐츠 관리', href: THREE_GPP.CONTENTS.MAIN_CONTENT },
                    { label: '메인 배너 관리', href: THREE_GPP.CONTENTS.MAIN_BANNER },
                ],
            },
            {
                label: 'About 3GPP',
                subSubmenu: [
                    { label: 'Introduction', href: THREE_GPP.ABOUT.INTRODUCTION },
                    { label: 'Specification', href: THREE_GPP.ABOUT.SPECIFICATION },
                    { label: 'Working Procedure', href: THREE_GPP.ABOUT.WORKING_PROCEDURE },
                ],
            },
            {
                label: '3GPP Members',
                subSubmenu: [
                    { label: 'Introduction', href: THREE_GPP.MEMBERS.INTRODUCTION },
                    { label: '3GPP IM of TTA', href: THREE_GPP.MEMBERS.IM_TTA },
                    { label: 'How to join', href: THREE_GPP.MEMBERS.JOIN },
                ],
            },
            {
                label: 'TTA FFG',
                subSubmenu: [
                    { label: '위원관리', href: THREE_GPP.FFG.COMMITTEE_MEMBER_MANAGEMENT },
                    { label: '재정분담특별회의', href: THREE_GPP.FFG.SPECIAL_BUDGET_MEETING },
                    { label: '분담금 운영관리', href: THREE_GPP.FFG.CONTRIBUTION_MANAGEMENT },
                    { label: 'TTA FFG 위원명단', href: THREE_GPP.FFG.COMMITTEE_MEMBERS },
                    { label: 'TTA FFG 회의일정', href: THREE_GPP.FFG.COMMITTEE_MEETING },
                    { label: '메일 전송', href: THREE_GPP.FFG.SEND_EMAIL },
                ],
            },
            {
                label: 'Technologies',
                subSubmenu: [
                    { label: 'Overview', href: THREE_GPP.TECHNOLOGIES.OVERVIEW },
                    { label: 'Release Timeline', href: THREE_GPP.TECHNOLOGIES.RELEASE_TIMELINE },
                    { label: 'Release Category', href: THREE_GPP.TECHNOLOGIES.RELEASE_CATEGORY },
                    { label: 'Release Management', href: THREE_GPP.TECHNOLOGIES.RELEASE_TIMELINE },
                    { label: 'Ongoing Projects', href: THREE_GPP.TECHNOLOGIES.ONGOING_PROJECTS },
                    { label: '주요 작업항목 진행 현황', hred: THREE_GPP.TECHNOLOGIES.TASK_PROGRESS },
                ],
            },
            {
                label: 'News / Notice',
                subSubmenu: [
                    { label: '3GPP Meetings', href: THREE_GPP.NEWS_NOTICE.MEETINGS },
                    { label: '3GPP News', href: THREE_GPP.NEWS_NOTICE.NEWS },
                ],
            },
            {
                label: 'Archive',
                subSubmenu: [
                    { label: 'White Papers', href: THREE_GPP.ARCHIVE.WHITE_PAPERS },
                    { label: '5G Simulators', href: THREE_GPP.ARCHIVE.SIMULATORS },
                    { label: '자료실', href: THREE_GPP.ARCHIVE.LIBRARY },
                ],
            },
            {
                label: '3GPP 기술문서',
                subSubmenu: [
                    { label: '3GPP 기술문서', href: THREE_GPP.TECH_DOCUMENT.DOCUMENT },
                    { label: '압축파일 등록', href: THREE_GPP.TECH_DOCUMENT.UPLOAD_ZIP },
                    { label: 'XML파일 등록', href: THREE_GPP.TECH_DOCUMENT.UPLOAD_XML },
                ],
            },
            {
                label: '고객센터',
                subSubmenu: [
                    { label: '공지사항', href: THREE_GPP.CUSTOMER_SERVICE.NOTICE },
                    { label: 'FAQ', href: THREE_GPP.CUSTOMER_SERVICE.FAQ },
                ],
            },
            {
                label: 'TDOC Search 키워드',
                href: THREE_GPP.TDOC_SEARCH_KEYWORD,
            },
        ],
    },
    {
        label: '용어사전',
        submenu: [
            {
                label: '용어',
                subSubmenu: [
                    { label: '용어 목록', href: TDC.TERM.LIST },
                    { label: '용어 집필', href: TDC.TERM.WRITE },
                    { label: '용어 발굴', href: TDC.TERM.DISCOVER },
                    { label: '용어 추출', href: TDC.TERM.EXTRACT },
                ],
            },
            {
                label: '설정',
                subSubmenu: [
                    { label: '용어 상태', href: TDC.SETTINGS.TERM_STATE },
                    { label: '용어 대분류', href: TDC.SETTINGS.TERM_MAIN_CATEGORY },
                    { label: '용어 소분류', href: TDC.SETTINGS.TERM_SUB_CATEGORY },
                    { label: '사용자 분류코드', href: TDC.SETTINGS.USER_CATEGORY_CODE },
                    { label: '카테고리 관리', href: TDC.SETTINGS.CATEGORY },
                    { label: '집필위원', href: TDC.SETTINGS.AUTHORS },
                    { label: '통계현황', href: TDC.SETTINGS.USAGE_STATISTICS },
                ],
            },
            {
                label: '관리',
                subSubmenu: [
                    {
                        label: '게시판 관리',
                        sub2Submenu: [
                            { label: '공지사항', href: TDC.MANAGEMENT.BOARD.NOTICE },
                            { label: '자료실', href: TDC.MANAGEMENT.BOARD.POPUP },
                        ],
                    },
                    {
                        label: '문의 관리',
                        sub2Submenu: [
                            { label: '템플릿 관리', href: TDC.MANAGEMENT.INQUIRY.TEMPLATE },
                            {
                                label: '수신',
                                sub3Submenu: [
                                    { label: '서비스 사용법 문의', href: TDC.MANAGEMENT.INQUIRY.RECEIVE.SERVICE },
                                    { label: '용어 제안', href: TDC.MANAGEMENT.INQUIRY.RECEIVE.TERM_SUGGESTIONS },
                                    { label: '수정 문의', href: TDC.MANAGEMENT.INQUIRY.RECEIVE.EDIT },
                                ],
                            },
                            { label: '발신', href: TDC.MANAGEMENT.INQUIRY.SEND },
                        ],
                    },
                    {
                        label: 'Open API 관리',
                        sub2Submenu: [{ label: '신청 목록', href: TDC.OPENAPI_APPLICATIONS }],
                    },
                ],
            },
        ],
    },
    {
        label: 'ISO/IEC/JTC1',
        submenu: [
            { label: '회원 관리', href: ISO.MEMBER },
            { label: '소속기관변경신청 관리', href: ISO.AFFILIATION_CHANGE_REQUEST },
            { label: '전문위원회 관리', href: ISO.SPECIALIZED_COMMITTEE },
            { label: 'GD 관리', href: ISO.GD },
            { label: '개요 관리', href: ISO.OUTLINE },
            { label: '전체 국내회의', href: ISO.DOMESTIC_CONFERENCE },
            { label: '전체 국제회의', href: ISO.INTERNATIONAL_CONFERENCE },
            { label: '국가표준관리', href: ISO.DOMESTIC_STANDARD },
            { label: '통계 관리', href: ISO.STATISTICS },
            { label: '사이트 관리', href: ISO.SITE_MANAGEMENT.CAROUSEL_TEXT },
            { label: '위원회 소개 관리', href: ISO.COMMITTEE_INTRODUCTION },
            {
                label: '알림마당',
                subSubmenu: [
                    { label: '공지사항', href: ISO.NOTIFICATION_CENTER.NOTICE },
                    { label: '보도자료/행사', href: ISO.NOTIFICATION_CENTER.PRESS_RELEASE },
                    { label: '자료실', href: ISO.NOTIFICATION_CENTER.LIBRARY },
                    { label: 'FAQ', href: ISO.NOTIFICATION_CENTER.FAQ },
                    { label: 'Q&A', href: ISO.NOTIFICATION_CENTER.QNA },
                ],
            },
            { label: '관리자 관리', href: ISO.ADMIN_MANAGEMENT },
            { label: '코드 관리', href: ISO.CODE_MANAGEMENT.CODE_GROUP },
            { label: '메일 발송', href: ISO.MAIL_SENDER.SEND },
            { label: '개인정보조회 이력', href: ISO.PRIVACY_HISTORY },
        ],
    },
    { label: '국제표준전문가', href: '/error' },
    { label: '표준화위원회', href: '/error' },
];
