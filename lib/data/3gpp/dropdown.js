const MEMBER = {
    TYPE: ['전체', '관리자', '슈퍼 관리자'],
    CATEGORY_STATE: ['전체', '이메일', '이름', '아이디'],
    STATE: ['전체', '대기', '승인완료', '승인반려'],
};

const CONTENT = {
    CATEGORY: ['전체', 'TTA Event', 'TTA Publication', '3GPP Article', 'Report', 'Others'],
    DISTINCTION: ['전체', 'File', 'Link', 'Youtube'],
    BANNER_ALIGNMENT: ['전체', '좌측', '중앙', '우측'],
};

const FFG_MEETING = {
    STATE: ['전체', '예정', '진행', '종료', '취소'],
};

const NEWS_NOTICE = {
    STATE: ['전체', '예정', '진행', '종료', '취소'],
    WORKING: ['전체', 'CT', 'CT1', 'CT2', 'CT3', 'CT4', 'CT5', 'CT6', 'RAN', 'RAN1', 'RAN2', 'RAN3', 'RAN4', 'RAN5', 'SA', 'SA1', 'SA2', 'SA3', 'SA4', 'SA5', 'SA6', '기타'],
    CLASSIFICATION: ['전체', 'Face to Face', 'Online'],
    IS_HOST: ['전체', '주최', '미주최'],
};

const ARCHIVE = {
    CLASSIFICATION: ['전체', 'Link', 'File'],
    LIBRARY: ['Downlink', 'Uplink', 'Documents'],
};

const TECH_DOCUMENT = {
    CATEGORY: [
        {value: 0,label: '전체'},
        {value: 1,label: 'Contribution'},
        {value: 2,label: 'Report'},
        {value: 3,label: 'Agenda'},
        {value: 4,label: 'Invitation'},
        {value: 5,label: 'LS'},
        {value: 6,label: 'Spec'},
    ],
    CATEGORY_DETAIL: [
        { value: 0, label: '전체'},
        { value: 1, label: 'Agenda'},
        { value: 2, label: 'Report'},
        { value: 3, label: 'CR'},
        { value: 4, label: 'LS'},
        { value: 5, label: 'Way forward'},
        { value: 6, label: 'RWS'},
        { value: 7, label: 'TP'},
        { value: 8, label: 'Template'},
        { value: 9, label: 'Other'},
        { value: 10, label: 'Discussion'},
        { value: 11, label: "Chairman's note"},
        { value: 12, label: 'Offline discussion'},
        { value: 13, label: 'E-mail discussion'},
    ],
    WORKING: [
        {value: 0, label: '전체'},
        {value: 4 , label: 'CT' },
        {value: 6 , label: 'RAN' },
        {value: 7 , label: 'SA' },
        {value: 29 , label: 'CT1' },
        {value: 31 , label: 'CT3' },
        {value: 32 , label: 'CT4' },
        {value: 34 , label: 'CT6' },
        {value: 43 , label: 'RAN1' },
        {value: 44 , label: 'RAN2' },
        {value: 45 , label: 'RAN3' },
        {value: 46 , label: 'RAN4' },
        {value: 47 , label: 'RAN5' },
        {value: 51 , label: 'SA1' },
        {value: 52 , label: 'SA2' },
        {value: 53 , label: 'SA3' },
        {value: 54 , label: 'SA4' },
        {value: 55 , label: 'SA5' },
        {value: 56 , label: 'SA6' },
        {value: 61 , label: '기타' }
    ],
    CLASSIFICATION: [
        {value: '전체', label: '전체'},
        {value: 'PDF', label: 'PDF'},
        {value: 'WORD', label: 'WORD'},
        {value: 'FTP', label: 'FTP'},
    ],
};

export { MEMBER, CONTENT, FFG_MEETING, NEWS_NOTICE, ARCHIVE, TECH_DOCUMENT };
