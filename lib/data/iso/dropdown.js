const MEMBER = {
    STATE: ['전체', '승인대기', '승인', '미승인', '반려', '탈퇴', '정지'],
    MEMBER_TYPE: ['전체', '전문위원', '대표전문위원'],
    SPECIALIZED_COMMITTEE_TYPE: ['전체', 'SC1', 'SC2', 'SC3'],
    AFFILIATED_COMMITTEE_TYPE: ['전체', 'JTC1', 'ISO', 'IEC'],
    KEYWORD: ['전체', '이름', '소속', '직위'],
};

const AFFILIATION_CHANGE_REQUEST = {
    STATE: ['전체', '승인대기', '승인', '미승인', '반려', '탈퇴', '정지'],
    MEMBER_TYPE: ['전체', '전문위원', '대표전문위원'],
    KEYWORD: ['전체', '이름', '소속', '직급', 'ID'],
    EMAIL: ['직접입력', 'naver.com', 'gmail.com', 'daum.net'],
};

const SPECIALIZED_COMMITTEE = {
    STATE: ['전체', '운영', '정지', '폐지'],
    KEYWORD: ['전체', 'SC약어', 'WG약어', '간사국', '대표전문위원'],
    TS_SC_STATE: ['운영', '정지', '폐지'],
    TS_SC_TYPE: ['JTC1', 'ISO', 'IEC'],
};

const GD = {
    COMMITTEE_TYPE: ['전체', 'JTC1', 'ISO', 'IEC'],
    SPECIALIZED_COMMITTEE_TYPE: ['전체', 'SC1', 'SC2'],
    WG: ['전체', 'WG1', 'WG2'],
    STATE: ['전체', '등록', '해제'],
    KEYWORD: ['전체', '회원 구분', '소속', '회원명'],
    STAKEHOLDER_TYPE: ['A - Industry and commerce', 'B - Government', 'C - Consumers', 'D - Labour', 'E - Academic and research bodies', 'F - Standards application', 'G - NGO'],
    SEARCH_KEYWORD: ['전체', 'ID', '회원명', '소속'],
};

const OUTLINE = {
    SPECIALIZED_COMMITTEE_TYPE: ['전체', 'SC1', 'SC2'],
};

const DOMESTIC_CONFERENCE = {
    COMMITTEE_TYPE: ['전체', 'JTC1', 'ISO', 'IEC'],
    SPECIALIZED_COMMITTEE_TYPE: ['전체', 'SC1', 'SC2', 'SC3'],
    KEYWORD: ['전체', '회의명', '회의장소', '첨부파일명', '회의내용'],
    WG: ['WG1', 'WG2'],
    CONFERENCE_TYPE: ['대면', '원격', '서면'],
    STATE: ['사용', '미사용'],
    CONTRIBUTION_ARTICLE_STATE: ['전체'],
    CONTRIBUTION_ARTICLE_AFFILIATION_FIELD: ['산업계', '연구기관', '학계', '협회단체', '시험인증기관'],
    CONTRIBUTION_ARTICLE_TYPE: ['KBN', 'EXP'],
    CONTRIBUTION_ARTICLE_CHARACTER: ['보고서', '코멘트', 'NP제안', '정책전략'],
    SEARCH_KEYWORD: ['전체', '회원명', '소속'],
};

const INTERNATIONAL_CONFERENCE = {
    COMMITTEE_TYPE: ['전체', 'JTC1', 'ISO', 'IEC'],
    SPECIALIZED_COMMITTEE_TYPE: ['전체', 'SC1', 'SC2', 'SC3'],
    KEYWORD: ['전체', '회의명', '회의장소', '첨부파일명', '회의내용'],
    WG: ['WG1', 'WG2'],
    COUNTRY: ['국가1', '국가2'],
    CITY: ['도시1', '도시2'],
    IS_REPRESENTATIVE: ['YES', 'NO'],
    HOD: ['소속 대표전문위원회 검색'],
    STATE: ['사용', '미사용'],
};

const DOMESTIC_STANDARD = {
    COMMITTEE_TYPE: ['전체', 'JTC1', 'ISO', 'IEC'],
    SPECIALIZED_COMMITTEE_TYPE: ['전체', 'SC1', 'SC2', 'SC3'],
    STATE: ['전체', '제정', '개정', '확인', '폐지', '이관'],
    VERSION: ['1.0', '2.0'],
};

const SITE_MANAGEMENT = {
    CAROUSEL_TEXT_STATE: ['전체', '사용', '미사용'],
};

const NOTIFICATION_CENTER = {
    SEARCH_OPTION: ['전체', '제목', '내용'],
    CLASSIFICATION: ['보도자료', '행사'],
};

const CODE_MANAGEMENT = {
    SORT_COUNT: ['10개', '20개', '40개'],
    SORT_KEYWORD: ['등록일시', '코드그룹명'],
    SORT_TYPE: ['내림차순', '오름차순'],
    SEARCH_OPTION: ['전체', '코드그룹명'], // 기존 호환성 유지
    CODE_GROUP_SEARCH_OPTION: ['전체', '코드그룹명'],
    CODE_DETAIL_SEARCH_OPTION: ['전체', '코드상세', '코드그룹명'],
};

export {
    MEMBER,
    AFFILIATION_CHANGE_REQUEST,
    SPECIALIZED_COMMITTEE,
    GD,
    OUTLINE,
    DOMESTIC_CONFERENCE,
    INTERNATIONAL_CONFERENCE,
    DOMESTIC_STANDARD,
    SITE_MANAGEMENT,
    NOTIFICATION_CENTER,
    CODE_MANAGEMENT,
};
