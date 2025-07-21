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
    CATEGORY: ['전체', 'Contribution', 'Report', 'Agenda', 'Invitation', 'LS', 'Spec'],
    CATEGORY_DETAIL: ['Agenda', 'Report', 'CR', 'LS', 'Way forward', 'RWS', 'TP', 'Template', 'Other', 'Discussion', 'Chairman`s note', 'Offline discussion', 'E-mail discussion'],
    WORKING: ['전체', 'CT', 'CT1', 'CT2', 'CT3', 'CT4', 'CT5', 'CT6', 'RAN', 'RAN1', 'RAN2', 'RAN3', 'RAN4', 'RAN5', 'SA', 'SA1', 'SA2', 'SA3', 'SA4', 'SA5', 'SA6', '기타'],
    CLASSIFICATION: ['전체', 'PDF', 'Word'],
};

export { MEMBER, CONTENT, MEMBERS, FFG_MEETING, NEWS_NOTICE, ARCHIVE, TECH_DOCUMENT };
