// ICT 표준화 포럼
const BASE_PATH = {
    FFW: '/ffw',
    THREE_GPP: '/3gpp',
    TDC: '/tdc',
    ISO: '/iso',
} as const;

export const FFW = {
    FORUM: {
        NEWS: `${BASE_PATH.FFW}/forum/news`,
        NEWS_CREATE: `${BASE_PATH.FFW}/forum/news/create`,
        BOARD: `${BASE_PATH.FFW}/forum/board`,
        BOARD_CREATE: `${BASE_PATH.FFW}/forum/board/create`,
    },
    BOARD: {
        NOTICE: `${BASE_PATH.FFW}/board/notice`,
        NOTICE_CREATE: `${BASE_PATH.FFW}/board/notice/create`,
        LIBRARY: `${BASE_PATH.FFW}/board/library`,
        LIBRARY_CREATE: `${BASE_PATH.FFW}/board/library/create`,
        FAQ: `${BASE_PATH.FFW}/board/faq`,
        FAQ_CREATE: `${BASE_PATH.FFW}/board/faq/create`,
    },
    MEETING: {
        DEFAULT: `${BASE_PATH.FFW}/meeting`,
        CREATE: `${BASE_PATH.FFW}/meeting/create`,
    },
    TECH_FIELD: {
        DEFAULT: `${BASE_PATH.FFW}/tech-field`,
        CREATE: `${BASE_PATH.FFW}/tech-field/create`,
    },
    ORGANIZATION: {
        DEFAULT: `${BASE_PATH.FFW}/organization`,
        CREATE: `${BASE_PATH.FFW}/organization/create`,
    },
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
        INTRODUCTION: `${BASE_PATH.THREE_GPP}/members/introduction`,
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
    TECHNOLOGIES: {
        OVERVIEW: `${BASE_PATH.THREE_GPP}/technologies/overview`,
        RELEASE_TIMELINE: `${BASE_PATH.THREE_GPP}/technologies/release-timeline`,
        RELEASE_CATEGORY: `${BASE_PATH.THREE_GPP}/technologies/release-category`,
        RELEASE_CATEGORY_CREATE: `${BASE_PATH.THREE_GPP}/technologies/release-category/create`,
        RELEASE: `${BASE_PATH.THREE_GPP}/technologies/release`,
        RELEASE_CREATE: `${BASE_PATH.THREE_GPP}/technologies/release/create`,
        ONGOING_PROJECTS: `${BASE_PATH.THREE_GPP}/technologies/ongoing-projects`,
        ONGOING_PROJECTS_CREATE: `${BASE_PATH.THREE_GPP}/technologies/ongoing-projects/create`,
        TASK_PROGRESS: `${BASE_PATH.THREE_GPP}/technologies/task-progress`,
        TASK_PROGRESS_CREATE: `${BASE_PATH.THREE_GPP}/technologies/task-progress/create`,
    },
    NEWS_NOTICE: {
        MEETINGS: `${BASE_PATH.THREE_GPP}/news-notice/meetings`,
        NEWS: `${BASE_PATH.THREE_GPP}/news-notice/news`,
        NEWS_CREATE: `${BASE_PATH.THREE_GPP}/news-notice/news/create`,
    },
    ARCHIVE: {
        WHITE_PAPERS: `${BASE_PATH.THREE_GPP}/archive/white-papers`,
        WHITE_PAPERS_CREATE: `${BASE_PATH.THREE_GPP}/archive/white-papers/create`,
        SIMULATORS: `${BASE_PATH.THREE_GPP}/archive/simulators`,
        LIBRARY: `${BASE_PATH.THREE_GPP}/archive/library`,
        LIBRARY_CREATE: `${BASE_PATH.THREE_GPP}/archive/library/create`,
    },
    TECH_DOCUMENT: {
        DOCUMENT: `${BASE_PATH.THREE_GPP}/tech-document/document`,
        DOCUMENT_CREATE: `${BASE_PATH.THREE_GPP}/tech-document/document/create`,
        UPLOAD_ZIP: `${BASE_PATH.THREE_GPP}/tech-document/upload-zip`,
        UPLOAD_XML: `${BASE_PATH.THREE_GPP}/tech-document/upload-xml`,
    },
    CUSTOMER_SERVICE: {
        NOTICE: `${BASE_PATH.THREE_GPP}/customer-service/notice`,
        NOTICE_CREATE: `${BASE_PATH.THREE_GPP}/customer-service/notice/create`,
        FAQ: `${BASE_PATH.THREE_GPP}/customer-service/faq`,
        FAQ_CREATE: `${BASE_PATH.THREE_GPP}/customer-service/faq/create`,
    },
    TDOC_SEARCH_KEYWORD: `${BASE_PATH.THREE_GPP}/tdoc-search-keyword`,
} as const;

export const TDC = {
    TERM: {
        LIST: `${BASE_PATH.TDC}/term/list`,
        LIST_CREATE: `${BASE_PATH.TDC}/term/list/create`,
        LIST_FILE_UPLOAD: `${BASE_PATH.TDC}/term/list/file-upload`,
        WRITE: `${BASE_PATH.TDC}/term/write`,
        DISCOVER: `${BASE_PATH.TDC}/term/discover`,
        EXTRACT: `${BASE_PATH.TDC}/term/extract`,
    },
    SETTINGS: {
        TERM_STATE: `${BASE_PATH.TDC}/settings/term-state`,
        TERM_STATE_CREATE: `${BASE_PATH.TDC}/settings/term-state/create`,
        TERM_MAIN_CATEGORY: `${BASE_PATH.TDC}/settings/term-main-category`,
        TERM_MAIN_CATEGORY_CREATE: `${BASE_PATH.TDC}/settings/term-main-category/create`,
        TERM_SUB_CATEGORY: `${BASE_PATH.TDC}/settings/term-sub-category`,
        TERM_SUB_CATEGORY_CREATE: `${BASE_PATH.TDC}/settings/term-sub-category/create`,
        USER_CATEGORY_CODE: `${BASE_PATH.TDC}/settings/user-category-code`,
        USER_CATEGORY_CODE_CREATE: `${BASE_PATH.TDC}/settings/user-category-code/create`,
        CATEGORY: `${BASE_PATH.TDC}/settings/category`,
        CATEGORY_CREATE: `${BASE_PATH.TDC}/settings/category/create`,
        AUTHORS: `${BASE_PATH.TDC}/settings/authors`,
        AUTHORS_CREATE: `${BASE_PATH.TDC}/settings/authors/create`,
        USAGE_STATISTICS: `${BASE_PATH.TDC}/settings/usage-statistics`,
    },
    MANAGEMENT: {
        BOARD: {
            NOTICE: `${BASE_PATH.TDC}/management/board/notice`,
            NOTICE_CREATE: `${BASE_PATH.TDC}/management/board/notice/create`,
            POPUP: `${BASE_PATH.TDC}/management/board/popup`,
            POPUP_CREATE: `${BASE_PATH.TDC}/management/board/popup/create`,
        },
        INQUIRY: {
            TEMPLATE: `${BASE_PATH.TDC}/management/inquiry/template`,
            RECEIVE: {
                SERVICE: `${BASE_PATH.TDC}/management/inquiry/receive/service`,
                TERM_SUGGESTIONS: `${BASE_PATH.TDC}/management/inquiry/receive/term-suggestions`,
                EDIT: `${BASE_PATH.TDC}/management/inquiry/receive/edit`,
                NOTICE: `${BASE_PATH.TDC}/management/inquiry/receive/notice`,
            },
            SEND: `${BASE_PATH.TDC}/management/inquiry/send`,
        },
    },
    OPENAPI_APPLICATIONS: `${BASE_PATH.TDC}/openapi-applications`,
};

export const ISO = {
    MEMBER: `${BASE_PATH.ISO}/member`,
    AFFILIATION_CHANGE_REQUEST: `${BASE_PATH.ISO}/affiliation-change-request`,
    SPECIALIZED_COMMITTEE: `${BASE_PATH.ISO}/specialized-committee`,
    SPECIALIZED_COMMITTEE_CREATE: `${BASE_PATH.ISO}/specialized-committee/create`,
    SPECIALIZED_COMMITTEE_CREATE_WG: `${BASE_PATH.ISO}/specialized-committee/create/wg`,
    GD: `${BASE_PATH.ISO}/gd`,
    GD_CREATE: `${BASE_PATH.ISO}/gd/create`,
    OUTLINE: `${BASE_PATH.ISO}/outline`,
    DOMESTIC_CONFERENCE: `${BASE_PATH.ISO}/domestic-conference`,
    DOMESTIC_CONFERENCE_CREATE: `${BASE_PATH.ISO}/domestic-conference/create`,
    INTERNATIONAL_CONFERENCE: `${BASE_PATH.ISO}/international-conference`,
    INTERNATIONAL_CONFERENCE_CREATE: `${BASE_PATH.ISO}/international-conference/create`,
    DOMESTIC_STANDARD: `${BASE_PATH.ISO}/domestic-standard`,
    DOMESTIC_STANDARD_EXCEL_UPLOAD: `${BASE_PATH.ISO}/domestic-standard/excel-upload`,
    STATISTICS: `${BASE_PATH.ISO}/statistics`,
    SITE_MANAGEMENT: {
        CAROUSEL_TEXT: `${BASE_PATH.ISO}/site-management/carousel-text`,
        CAROUSEL_TEXT_CREATE: `${BASE_PATH.ISO}/site-management/carousel-text/create`,
        TOP_BANNER: `${BASE_PATH.ISO}/site-management/top-banner`,
        TOP_BANNER_CREATE: `${BASE_PATH.ISO}/site-management/top-banner/create`,
        POPUP: `${BASE_PATH.ISO}/site-management/popup`,
        POPUP_CREATE: `${BASE_PATH.ISO}/site-management/popup/create`,
    },
    COMMITTEE_INTRODUCTION: `${BASE_PATH.ISO}/committee-introduction`,
};
