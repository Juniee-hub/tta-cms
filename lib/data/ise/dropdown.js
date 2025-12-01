const MEMBER = {
    SORT_COUNT: ['10개', '20개', '40개'],
    SORT_TYPE: ['이름', '아이디'],
    SORT_ADMIN_TYPE: ['등록일시', '관리자아이디'],
    SORT_OPTION: ['내림차순', '오름차순'],
    MEMBER_TYPE: ['전체', '전문가', '명장', '준명장'],
    ADMIN_ROLE: ['전체', '최고 관리자', '일반 관리자', '기본 관리자', '테스트 역할', '게시판 관리자'],
    STATE: ['전체', '활성', '비활성'],
    TYPE: ['전체', '아이디', '이름', '이메일'],
};

const CATEGORY = {
    SORT_COUNT: ['10개', '20개', '40개'],
    SORT_OPTION: ['내림차순', '오름차순'],
    STATE: ['사용', '미사용'],
    EXENSE_PAYMENT_STANDARD: {
        REGION: ['아시아주, 대양주', '남북아메리카주', '유럽주', '중동, 아프리카주'],
        GRADE: ['가', '나', '다'],
    },
    CODE_GROUP: {
        SORT_TYPE: ['등록일시', '코드그룹명'],
        TYPE: ['전체', '코드그룹명'],
    },
    CODE_DETAIL: {
        SORT_TYPE: ['등록일시', '코드명'],
        TYPE: ['전체', '코드그룹명'],
        CODE_GROUP_LIST: [
            'QQ',
            '공문상태',
            '관련과제지원여부',
            '급',
            '기고서 종류',
            '대면_비대면',
            '등급',
            '메일발송상태',
            '메일발송종류',
            '메일발송타입',
            '멘토링 계획서 상태',
            '멘토링 구분',
            '멘토링자문비 개인정보수집이용동의여부',
            '멘토링자문비 고유식별번호 수집 이용 동의여부',
            '멘토링 자문비 상태',
            '반영여부',
            '분기수요조사 상태',
            '분야1',
            '서식빌더 종류',
            '성격',
            '세계지역',
            '세부활동분야',
            '소속기관구분',
            '수요조사결과 상태값',
            '업종',
            '이메일목록',
            '저자타입',
            '전문가 멘토링 상태',
            '전문가(명장)신청상태',
            '전문가명장구분',
            '전문가탈퇴상태',
            '주저자/공동저자',
            '지역번호',
            '지원분야-대분류',
            '직인타입',
            '참가경비신청 상태값',
            '출장경비신청 상태',
            '출장신청수요조사상태',
            '출장일정변경구분',
            '특허유무',
            '표준화기구',
        ],
        CODE_OLD_NAME_LIST: ['개별발송', '변경', '철회', '02', '053', '032', '062'],
    },
    ACTIVITY_STANDARD_ORG: {
        OLD_NAME_LIST: [
            'APEC',
            'APT',
            'AUTOSAR',
            'Bluetooth',
            'ETSI',
            'FIDO',
            'GSMA',
            'HL7',
            'ICAO',
            'MPAI',
            'O-RAN',
            'RTCA',
            'TPC',
            'WPC',
            'IEEE',
            'ITU-T',
            'ITU-R',
            '3GPP',
            '2333',
            'ITU-D',
            'IEC',
            'ISO',
            'JTC1',
            'IETF',
            'oneM2M',
            'W3C',
            'OCF',
            '기타',
            '테스트',
        ],
    },
};

const STANDARDIZATION_EXPERT_ACTIVITIES = {
    SORT_COUNT: ['10개', '20개', '40개'],
    SORT_OPTION: ['내림차순', '오름차순'],
    ANNUAL_APPLICATION_PERIOD: {
        YEAR: ['2023', '2024', '2025', '2026', '2027', '2028'],
    },
    EXPERT_ORG: {
        SORT_TYPE: ['등록일', '이름', '소속', '상태'],
        TYPE: ['전체', '이름', '소속'],
    },
    ANNUAL_ACTIVITY_PLAN: {
        SORT_TYPE: ['등록일시', '이름'],
        TYPE: ['전체', '아이디', '이름', '소속', '년도'],
    },
    QUARTERLY_DEMAND_SURVEY_SCHEDULE: {
        SORT_TYPE: ['수요조사명'],
        TYPE: ['전체', '수요조사명'],
        STATE: ['진행전', '수요조사이메일발송', '진행중', '접수시작', '접수완료', '평가시작', '평가완료', '선정시작', '선정마감', '결과메일발송'],
    },
    BUSINESS_TRIP_ACTIVITY_APPLICATION: {
        SORT_TYPE: ['등록일시', '전문가 이름'],
        TYPE: ['전체', '전문가 이름'],
    },
    PARTICIPATION_EXPENSE_REQUEST: {
        SORT_TYPE: ['등록일시', '수요조사명'],
        TYPE: ['전체', '수요조사명', '전문가', '회의명', '회의장소'],
    },
    ACTIVITY_SUSPENSION: {
        SORT_TYPE: ['등록일시', '이름', '소속', '상태'],
        TYPE: ['전체', '이름', '소속'],
        TYPE_DETAIL: ['전체', '년도'],
    },
    PERFORMANCE_RECORDS: {
        SORT_TYPE: ['등록일시', '세부그룹', '이름'],
        TYPE: ['전체', '세부그룹', '이름'],
        DETAIL_TYPE: ['전체', '공식표준화', '사실표준화', '기타'],
    },
};

const MENTORING = {
    SORT_COUNT: ['10개', '20개', '40개'],
    SORT_OPTION: ['내림차순', '오름차순'],
    APPLY: {
        SORT_TYPE: ['등록일시', '이름'],
        FIELD_TYPE: ['AI', 'ICT융합', 'SW컴퓨팅', '네트워크'],
        TARGET_STANDARDIZATION_ORG: ['JTC1', 'ISO', 'IEC'],
        MENTORING_TYPE: ['Level 1 회의참가 준비', 'Level 2 기고서작성', 'Level 3 에디터 양성', 'Level 4 표준특허 발굴', 'Level 5 라포처 발굴'],
        SEARCH_TYPE: ['전체', '이름', '대분류', '소분류'],
    },
    PLAN: {
        SORT_TYPE: ['등록일시', '이름'],
        FIELD_TYPE: ['미래통신·전파', 'SW·AI', '방송-콘텐츠'],
        TARGET_STANDARDIZATION_ORG: ['공식 표준화', '사실 표준화', '기타 표준화', '미정 '],
        MENTORING_TYPE: ['Level 1 회의참가 준비', 'Level 2 기고서 작성', 'Level 3 에디터 양성', 'Level 4 표준특허 발굴', 'Level 5 라포처 발굴'],
    },
    MEETING: {
        SORT_TYPE: ['등록일시', '제목', '작성자'],
        MENTORING_TYPE: ['멘토링', '멘토테스트', '-멘티2', '+멘토링'],
        TYPE: ['전체', '제목', '작성자'],
    },
    RESULT: {
        SORT_TYPE: ['전문가 이름', '멘토링 활동 내역'],
        TYPE: ['전체', '전문가 이름', '멘토링 활동 내역'],
    },
};

const MAIL = {
    SORT_COUNT: ['10개', '20개', '40개'],
    SORT_OPTION: ['내림차순', '오름차순'],
    SEND: {
        SORT_TYPE: ['가입일시', '아이디', '성명'],
        TYPE: ['전체', '아이디', '성명', '권한'],
    },
    SEND_MANAGEMENT: {
        SORT_TYPE: ['발송일시'],
        TYPE: ['전체', '발송폼', '이메일'],
    },
    RESERVATION: {
        SORT_TYPE: ['발송일시'],
        STATE: ['전체', '발송대기', '발송완료', '발송취소'],
        TYPE: ['전체', '발송폼'],
    },
    FORM: {
        TYPE: ['등록일시'],
        SEARCH_TYPE: ['전체', '제목'],
        DETAIL_TYPE: [
            '전문가 모집 안내',
            '전문가 선정 결과 안내',
            '전문가 미선정 결과 안내',
            '명장 모집 안내',
            '명장 선정 결과 안내',
            '명장 미선정 결과 안내',
            '전문가(명장) 탈퇴 완료',
            '분기별 수요조사 안내메일',
            '분기별 수요조사 선정 결과 안내',
            '분기별 수요조사 부분선정 결과 안내',
            '분기별 수요조사 미선정 결과 안내',
            '참가경비신청서 접수 안내',
            '공문 신청 접수',
            '공문 신청 발급',
        ],
    },
};

const BOARD = {
    SORT_COUNT: ['10개', '20개', '40개'],
    SORT_OPTION: ['내림차순', '오름차순'],
    SORT_TYPE: ['등록일시', '제목', '조회순'],
    TYPE: ['전체', '제목', '작성자'],
};

const STATISTICS = {
    YEAR: ['2021', '2022', '2023', '2024', '2025'],
};

export { MEMBER, CATEGORY, STANDARDIZATION_EXPERT_ACTIVITIES, MENTORING, MAIL, BOARD, STATISTICS };
