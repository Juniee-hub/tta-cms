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
};

export { MEMBER, AFFILIATION_CHANGE_REQUEST, SPECIALIZED_COMMITTEE, GD, OUTLINE, DOMESTIC_CONFERENCE };
