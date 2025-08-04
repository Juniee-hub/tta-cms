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

export { MEMBER, AFFILIATION_CHANGE_REQUEST, SPECIALIZED_COMMITTEE };
