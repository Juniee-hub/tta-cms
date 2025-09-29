export interface BreadcrumbNode {
    segment: string;
    label: string;
    filter?: { [key: string]: string }[];
    children?: BreadcrumbNode[];
}

export const bptTree: BreadcrumbNode[] = [
    {
        segment: 'manage',
        label: '사업참가자 관리',
        children: [
            {
                segment: 'current-situation',
                label: '사업참가자현황',
                children: [
                    { segment: 'list', label: '목록' },
                    { segment: 'detail', label: '상세' },
                ],
            },
            {
                segment: 'list-of-applications',
                label: '사업참가자 신청목록',
                children: [{ segment: 'application', label: '사업참가신청서_신청' }],
            },
            {
                segment: 'payment-management',
                label: '납입관리',
                children: [{ segment: 'detail', label: '상세(회원사 관리)' }],
            },
            {
                segment: 'qualification-management',
                label: '자격관리',
                filter: [{ all: '전체 회원 현황' }, { regular: '정회원' }, { associate: '준회원' }, { cooperation: '협력회원' }],
                children: [{ segment: 'member-company-management', label: '회원사 관리' }],
            },
        ],
    },
    {
        segment: 'contents',
        label: '컨텐츠',
        children: [
            { segment: 'site-introduce', label: '사이트 소개' },
            { segment: 'subscription-guide', label: '사업참가 가입안내' },
            { segment: 'organization-chart-of-tandardization-committee', label: '표준화위원회 조직도' },
            {
                segment: 'terms-conditions-management',
                label: '약관관리(개인정보 처리방침)',
            },
        ],
    },
    {
        segment: 'cs',
        label: '고객센터',
        children: [
            {
                segment: 'faq',
                label: 'FAQ',
                children: [
                    { segment: 'register', label: '등록' },
                    { segment: 'detail', label: '상세(수정)' },
                ],
            },
            {
                segment: 'notice',
                label: '공지사항',
                children: [
                    { segment: 'register', label: '등록' },
                    { segment: 'detail', label: '상세(수정)' },
                ],
            },
            {
                segment: 'participant-trends',
                label: '사업참가자 동향',
                children: [
                    { segment: 'register', label: '등록' },
                    { segment: 'detail', label: '상세(수정)' },
                ],
            },
            {
                segment: 'reference',
                label: '자료실',
                children: [
                    { segment: 'register', label: '등록' },
                    { segment: 'detail', label: '상세(수정)' },
                ],
            },
        ],
    },
    {
        segment: 'mail',
        label: '메일',
        children: [
            {
                segment: 'shipment-history',
                label: '발송이력',
                children: [{ segment: '', label: '' }], // 원본 유지
            },
            {
                segment: 'template-management',
                label: '템플릿 관리',
                children: [
                    { segment: 'register', label: '등록' },
                    { segment: 'detail', label: '상세(수정)' },
                ],
            },
        ],
    },
    {
        segment: 'personal-information-inquiry-history',
        label: '개인정보조회이력',
    },
];
export const stcTree: BreadcrumbNode[] = [
    {
        segment: 'standardizationDrive',
        label: '표준화 추진',
        children: [
            {
                segment: 'acceptanceAssignmentProposals',
                label: '과제제안접수처리',
                children: [
                    { segment: 'uploadAll', label: '과제 제안 일괄 업로드' },
                    { segment: 'detail', label: '상세' },
                ],
            },
            {
                segment: 'processTaskProposalReview',
                label: '과제제안검토처리',
                children: [{ segment: 'detail', label: '상세' }],
            },
            {
                segment: 'dealingTaskAdoption',
                label: '과제채택처리',
                children: [{ segment: 'detail', label: '상세' }],
            },
            {
                segment: 'draftingStandards',
                label: '표준초안작성',
                children: [{ segment: 'detail', label: '상세' }],
            },
            {
                segment: 'standardDraftCompletionProcessing',
                label: '표준초안완료처리',
                children: [{ segment: 'detail', label: '상세' }],
            },
            {
                segment: 'collectiveProcessing',
                label: '의견수렴처리',
                children: [
                    { segment: 'register', label: '등록' },
                    { segment: 'modify', label: '수정' },
                    {
                        segment: 'detail',
                        label: '상세',
                        children: [{ segment: 'detailRegister', label: '의견서등록' }],
                    },
                ],
            },
            {
                segment: 'standardDraftAdoptionProcessing',
                label: '표준안채택처리',
                children: [{ segment: 'detail', label: '상세' }],
            },
            {
                segment: 'deliberationCollectiveStandards',
                label: '단체표준안심의처리',
                children: [{ segment: 'detail', label: '상세' }],
            },
            {
                segment: 'standardAdoptionProcessing',
                label: '표준채택처리',
                children: [{ segment: 'adopt', label: '채택' }],
            },
            {
                segment: 'taskHandling',
                label: '과제 처리',
            },
            {
                segment: 'manageTaskStatus',
                label: '과제추진현황관리',
                children: [{ segment: 'detail', label: '상세' }],
            },
            {
                segment: 'standardsInformationCommunicationOrganizations',
                label: '정보통신단체표준',
                children: [{ segment: 'detail', label: '상세' }],
            },
            {
                segment: 'standardStatistics',
                label: '표준통계',
                children: [{ segment: 'detail', label: '상세' }],
            },
            {
                segment: 'maintenanceDefault',
                label: '유지보수',
            },
            {
                segment: 'maintenanceResult',
                label: '유지보수 결과',
            },
            {
                segment: 'maintenanceReviewYear',
                label: '유지보수 검토년도',
            },
        ],
    },

    {
        segment: 'iprProcessing',
        label: 'IPR 처리',
        children: [
            {
                segment: 'writtenCommitment',
                label: 'IPR 확약서',
                children: [{ segment: 'detail', label: '상세' }],
            },
            {
                segment: 'writtenManageSubmissions',
                label: 'IPR 확약서 제출관리',
                children: [
                    { segment: 'detail', label: '제안서 상세' },
                    { segment: 'draftDetail', label: '제안서/표준초안 상세' },
                ],
            },
            {
                segment: 'noticeRecognition',
                label: 'IPR 인지통보서',
                children: [
                    { segment: 'detail', label: '상세' },
                    { segment: 'draftDetail', label: '표준초안상세' },
                ],
            },
        ],
    },
    {
        segment: 'committeeMeeting',
        label: '위원회회의',
        children: [
            {
                segment: 'registerMeetingSchedule',
                label: '회의일정등록',
                children: [
                    { segment: 'register', label: '등록' },
                    { segment: 'modify', label: '수정' },
                ],
            },
            {
                segment: 'enterParticipants',
                label: '참가자입력',
                children: [{ segment: 'detail', label: '상세' }],
            },
        ],
    },
    {
        segment: 'committeeMember',
        label: '위원회/위원',
        children: [
            {
                segment: 'registerNewCommittee',
                label: '위원회등록(신규등록)',
            },
            {
                segment: 'modifyCommittee',
                label: '위원회 변경(수정)',
            },
            {
                segment: 'manageCommitteeHistory',
                label: '위원회 조직이력 관리',
                children: [
                    { segment: 'search', label: '검색' },
                    { segment: 'list', label: '검색목록' },
                    { segment: 'detail', label: '상세' },
                ],
            },
            {
                segment: 'registerNewMember',
                label: '위원등록',
            },
        ],
    },
    {
        segment: 'memberApproval',
        label: '위원승인',
        children: [
            {
                segment: 'memberApplicationList',
                label: '위원 신청 목록',
            },
        ],
    },
    {
        segment: 'managePersonalHistory',
        label: '개인이력관리',
        children: [
            {
                segment: 'detail',
                label: '상세',
            },
        ],
    },
    {
        segment: 'report',
        label: '리포트',
        children: [
            {
                segment: 'standardizationTasks',
                label: '표준화과제',
                children: [
                    { segment: `yearlyCurrent`, label: `연도별 표준화과제 추진현황` },
                    { segment: `current`, label: `표준화과제 추진 현황` },
                    { segment: `pgCurrent`, label: `위원회(PG)별 표준화과제추진현황` },
                    { segment: `reviewTasks`, label: `의견수렴 대상 과제` },
                ],
            },
            {
                segment: 'standard',
                label: '표준',
                children: [
                    { segment: `standardList`, label: `표준목록(국가/단체)` },
                    { segment: `tasks`, label: `표준 및 표준화과제` },
                    { segment: `summaryList`, label: `국영문요약목록` },
                    { segment: `application`, label: `과제 실적용` },
                ],
            },
            {
                segment: 'committee',
                label: '위원회',
                children: [
                    { segment: `currentParticipation`, label: `위원회별 위원 및 위원회 참여 현황` },
                    { segment: `currentActivation`, label: `전체 위원회 회의 활동 현황` },
                    { segment: `tor`, label: `위원회 ToR` },
                ],
            },
            {
                segment: 'member',
                label: '위원',
                children: [
                    { segment: `committeeMemberList`, label: `위원회별 위원명단` },
                    { segment: `attendanceList`, label: `위원회 출석 명부` },
                    { segment: `chairmanList`, label: `위원회 의장단 명단` },
                    { segment: `secretariatList`, label: `위원회 사무국 명단` },
                    { segment: `activateMemberList`, label: `활동중인 전체 위원 명단` },
                    { segment: `includeCommittee`, label: `활동중인 전체 위원 명단(위원회명 포함)` },
                    { segment: `currentParticipant`, label: `위원회별 참석 현황` },
                    { segment: `businessMemberList`, label: `사업참가자별 위원 명단` },
                ],
            },
            {
                segment: 'businessParticipants',
                label: '사업참가자',
                children: [
                    { segment: `list`, label: `사업참가자 명단` },
                    { segment: `classificationCurrentParticipant`, label: `참가구분별/업체구분별 참가현황` },
                    { segment: `address`, label: `참가구분별 연락실무자 주소` },
                    { segment: `company`, label: `회사별 참여위원회` },
                ],
            },
            {
                segment: 'board',
                label: '게시판 등',
                children: [{ segment: `currentDocs`, label: `위원회 회의관련 자료 등록 현황` }],
            },
        ],
    },
    {
        segment: 'manageContents',
        label: '컨텐츠 관리',
        children: [
            {
                segment: 'proposalWritingTip',
                label: '표준 제안 작성요령',
            },
            {
                segment: 'personalInfo',
                label: '개인정보보 처리방침',
            },
        ],
    },
    {
        segment: 'openSourceBoard',
        label: '오픈소스 게시판',
        children: [
            {
                segment: 'register',
                label: '등록',
            },
            {
                segment: 'modify',
                label: '수정',
            },
        ],
    },
    {
        segment: 'dataYard',
        label: '자료마당',
        children: [
            {
                segment: 'notice',
                label: '공지사항',
                children: [
                    {
                        segment: 'register',
                        label: '등록',
                    },
                    {
                        segment: 'modify',
                        label: '수정',
                    },
                ],
            },
            {
                segment: 'documentForm',
                label: '관련문서양식',
                children: [
                    {
                        segment: 'register',
                        label: '등록',
                    },
                    {
                        segment: 'modify',
                        label: '수정',
                    },
                ],
            },
            {
                segment: 'qna',
                label: 'Q&A',
                children: [
                    {
                        segment: 'registerReply',
                        label: '등록',
                    },
                    {
                        segment: 'modifyReply',
                        label: '수정',
                    },
                ],
            },
        ],
    },
    {
        segment: 'archive',
        label: '아카이브',
    },
];
