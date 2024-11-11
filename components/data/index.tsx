export const menuData = [
    {
        label: '홈 (대시보드)',
        href: '/',
        activeCondition: '/',
    },
    {
        label: '표준화포털',
        submenu: [
            {
                label: '시스템 관리',
                subSubmenu: [
                    { label: '메인배너 관리', href: '/apps/mainbannerManager/list' },
                    { label: '팝업 관리', href: '/apps/popups/list' },
                    { label: '주요행사 관리', href: '/apps/majorEvent/list' },
                    { label: '사이트 관리', href: '/apps/siteManager/list' },
                    { label: '메뉴 관리', href: '/apps/menuManager/list' },
                    { label: '약관 관리', href: '/apps/termsManager/list' },
                    { label: '코드 관리', href: '/apps/codeManager/list' },
                    { label: 'IP 차단 관리', href: '/apps/IPblockManager/list' },
                ],
            },
            {
                label: '사용자 관리',
                subSubmenu: [
                    { label: '회원관리', href: '/apps/memberManager/list' },
                    { label: 'TTA직원관리', href: '/apps/TTAStaffManager/list' },
                    { label: '개인정보처리이력', href: '/apps/infoProcessingLog/list' },
                ],
            },
            {
                label: '권한관리',
                subSubmenu: [
                    { label: '최고관리자 관리', href: '/apps/topManager/list' },
                    { label: '권한 관리', href: '/apps/permissionsManager/list' },
                    { label: '직원권한 관리', href: '/apps/employeeAccess/list' },
                ],
            },
            {
                label: '발간물 관리',
                subSubmenu: [
                    {
                        label: '정기간행물 관리',
                        sub2Submenu: [
                            { label: 'TTA 저널', href: '/apps/periodicals-management/tta-journal' },
                            { label: 'ICT Standard Weekly', href: '/apps/periodicals-management/ict-standard-weekly' },
                            { label: '해외 ICT표준화 동향정보', href: '/apps/periodicals-management/ict-standard-trend-information' },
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
                            { label: '표준동영상 관리', href: '/apps/single-volume-management/standard-video-management' },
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
    { label: 'ICT표준화전략', href: '/' },
    { label: '표준화위원회', href: '/' },
    { label: '사업참가자', href: '/' },
    { label: 'ICT 표준화 포럼', href: '/' },
    { label: 'ICT 자문시스템', href: '/' },
    { label: '국제표준전문가', href: '/' },
    { label: 'ISO/IEC/JTC1', href: '/' },
    { label: '3GPP', href: '/' },
    { label: '용어사전', href: '/' },
];
