// ICT 표준화 포럼
const BASE_PATH = {
    FFW: '/ffw',
    THREE_GPP: '/3gpp',
} as const;

export const FFW = {
    FORUM_NEWS: `${BASE_PATH.FFW}/forum/news`,
    FORUM_BOARD: `${BASE_PATH.FFW}/forum/board`,
    BOARD_NOTICE: `${BASE_PATH.FFW}/board/notice`,
    BOARD_LIBRARY: `${BASE_PATH.FFW}/board/library`,
    BOARD_FAQ: `${BASE_PATH.FFW}/board/faq`,
    MEETING: `${BASE_PATH.FFW}/meeting`,
    TECH_FIELD: `${BASE_PATH.FFW}/tech-field`,
    ADMIN_MANAGEMENT: `${BASE_PATH.FFW}/admin-management`,
} as const;

export const THREE_GPP = {
    MEMBER: {
        OPERATOR: `${BASE_PATH.THREE_GPP}/member/operator`,
        OPERATOR_CREATE: `${BASE_PATH.THREE_GPP}/member/operator/create`,
        LIST: `${BASE_PATH.THREE_GPP}/member/list`,
        APPROVAL: `${BASE_PATH.THREE_GPP}/member/approval`,
        AFFILIATION_CHANGE: `${BASE_PATH.THREE_GPP}/member/affiliation-change`,
    },
    CONTENTS: {
        MAIN_CONTENT: `${BASE_PATH.THREE_GPP}/contents/main-content`,
        MAIN_CONTENT_CREATE: `${BASE_PATH.THREE_GPP}/contents/main-content/create`,
        MAIN_BANNER: `${BASE_PATH.THREE_GPP}/contents/main-banner`,
        MAIN_BANNER_CREATE: `${BASE_PATH.THREE_GPP}/contents/main-banner/create`,
    },
    ABOUT: {
        INTRODUCTION: `${BASE_PATH.THREE_GPP}/about/introduction`,
        SPECIFICATION: `${BASE_PATH.THREE_GPP}/about/specification`,
        WORKING_PROCEDURE: `${BASE_PATH.THREE_GPP}/about/working-procedure`,
    },
    MEMBERS: {
        IM_TTA: `${BASE_PATH.THREE_GPP}/members/im-tta`,
        IM_TTA_CREATE: `${BASE_PATH.THREE_GPP}/members/im-tta/create`,
        JOIN: `${BASE_PATH.THREE_GPP}/members/join`,
    },
    FFG: {
        COMMITTEE_MEMBER_MANAGEMENT: `${BASE_PATH.THREE_GPP}/ffg/committee-member-management`,
        SPECIAL_BUDGET_MEETING: `${BASE_PATH.THREE_GPP}/ffg/special-budget-meeting`,
        CONTRIBUTION_MANAGEMENT: `${BASE_PATH.THREE_GPP}/ffg/contribution-management`,
        COMMITTEE_MEMBERS: `${BASE_PATH.THREE_GPP}/ffg/committee-members`,
        COMMITTEE_MEETING: `${BASE_PATH.THREE_GPP}/ffg/committee-meeting`,
        COMMITTEE_MEETING_CREATE: `${BASE_PATH.THREE_GPP}/ffg/committee-meeting/create`,
        SEND_EMAIL: `${BASE_PATH.THREE_GPP}/ffg/send-email`,
        SEND_EMAIL_CREATE: `${BASE_PATH.THREE_GPP}/ffg/send-email/create`,
    },
} as const;
