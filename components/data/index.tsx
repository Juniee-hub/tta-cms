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
    { label: 'ICT 자문시스템', href: 'http://118.69.183.202:47103/' },
    { label: '표준화위원회', href: '/error' },
    { label: '사업참가자', href: '/error' },
    { label: 'ICT 표준화 포럼', href: '/error' },
    { label: '국제표준전문가', href: '/error' },
    { label: 'ISO/IEC/JTC1', href: '/error' },
    { label: '3GPP', href: '/error' },
    { label: '용어사전', href: '/error' },
];
