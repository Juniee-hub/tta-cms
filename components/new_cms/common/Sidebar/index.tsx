import { ISO } from '@/constants/routes';
import Image from 'next/image';
import Link from 'next/link';

interface MenuItem {
    id: string;
    label: string;
    href: string;
    children?: MenuItem[];
}

const menuData: MenuItem[] = [
    {
        id: '1',
        label: '회원 관리',
        href: ISO.MEMBER,
    },
    {
        id: '2',
        label: '소속기관변경신청 관리',
        href: ISO.AFFILIATION_CHANGE_REQUEST,
    },
    {
        id: '3',
        label: '전문위원회 관리',
        href: ISO.SPECIALIZED_COMMITTEE,
    },
    {
        id: '4',
        label: 'GD 관리',
        href: ISO.GD,
    },
    {
        id: '5',
        label: '개요 관리',
        href: ISO.OUTLINE,
    },
    {
        id: '6',
        label: '전체 국내회의',
        href: ISO.DOMESTIC_CONFERENCE,
    },
    {
        id: '7',
        label: '전체 국제회의',
        href: ISO.INTERNATIONAL_CONFERENCE,
    },
    {
        id: '8',
        label: '국내표준관리',
        href: ISO.DOMESTIC_STANDARD,
    },
    {
        id: '9',
        label: '통계 관리',
        href: ISO.STATISTICS,
    },
    {
        id: '10',
        label: '사이트 관리',
        href: ISO.SITE_MANAGEMENT.CAROUSEL_TEXT,
    },
    {
        id: '11',
        label: '위원회 소개 관리',
        href: ISO.COMMITTEE_INTRODUCTION,
    },
    {
        id: '12',
        label: '알림마당 관리-공지사항',
        href: ISO.NOTIFICATION_CENTER.NOTICE,
    },
    {
        id: '13',
        label: '알림마당 관리-보도자료/행사',
        href: ISO.NOTIFICATION_CENTER.PRESS_RELEASE,
    },
    {
        id: '14',
        label: '알림마당 관리-자료실',
        href: ISO.NOTIFICATION_CENTER.LIBRARY,
    },
    {
        id: '15',
        label: '알림마당 관리-FAQ',
        href: ISO.NOTIFICATION_CENTER.FAQ,
    },
    {
        id: '16',
        label: '알림마당 관리-Q&A',
        href: ISO.NOTIFICATION_CENTER.QNA,
    },
    {
        id: '17',
        label: '관리자 관리',
        href: ISO.ADMIN_MANAGEMENT,
    },
    {
        id: '18',
        label: '코드 관리',
        href: ISO.CODE_MANAGEMENT.CODE_GROUP,
    },
    {
        id: '19',
        label: '메일 발송',
        href: ISO.MAIL_SENDER.SENT_HISTORY,
    },
    {
        id: '20',
        label: '개인정보조회 이력',
        href: ISO.PRIVACY_HISTORY,
    },
];

const Sidebar = () => {
    return (
        <aside className="flex h-screen w-[260px] flex-col gap-[34px] overflow-y-auto bg-[#052561] p-[24px_16px] text-white">
            <section className="flex items-center gap-[3px]">
                <Image src="/cms/assets/newIcon/logo.svg" alt="Logo" width={49} height={24} />
                <Image src="/cms/assets/newIcon/logoTitle.svg" alt="Logo Title" width={133} height={16} />
            </section>
            {menuData.map((menu) => (
                <Link key={menu.id} href={menu.href} className="flex flex-col items-start gap-[14px] self-stretch">
                    <span>{menu.label}</span>
                </Link>
            ))}
        </aside>
    );
};

export default Sidebar;

/* ffw
  {
        id: '1',
        label: '포럼소식',
        href: FFW.FORUM.NEWS,
    },
    {
        id: '2',
        label: '포럼관리',
        href: FFW.FORUM.BOARD,
    },
    {
        id: '3',
        label: '게시판 관리-공지사항',
        href: FFW.BOARD.NOTICE,
    },
    {
        id: '4',
        label: '게시판 관리-자료실',
        href: FFW.BOARD.LIBRARY,
    },
    {
        id: '5',
        label: '게시판 관리-FAQ',
        href: FFW.BOARD.FAQ,
    },
    {
        id: '6',
        label: '회의일정(국내)',
        href: FFW.MEETING.DEFAULT,
    },
    {
        id: '7',
        label: '기술분야 관리',
        href: FFW.TECH_FIELD.DEFAULT,
    },
    {
        id: '8',
        label: '기구명 관리',
        href: FFW.ORGANIZATION.DEFAULT,
    },
    {
        id: '9',
        label: '관리자 관리',
        href: FFW.ADMIN_MANAGEMENT,
    },
 */

/* 3gpp
     {
        id: '1',
        label: '3GPP 운영자 관리',
        href: THREE_GPP.MEMBER.OPERATOR,
    },
    {
        id: '2',
        label: '3GPP 회원 관리',
        href: THREE_GPP.MEMBER.LIST,
    },
    {
        id: '3',
        label: '3GPP 회원승인 관리',
        href: THREE_GPP.MEMBER.APPROVAL,
    },
    {
        id: '4',
        label: '3GPP 소속기관변경 관리',
        href: THREE_GPP.MEMBER.AFFILIATION_CHANGE,
    },
    {
        id: '5',
        label: '컨텐츠 관리',
        href: THREE_GPP.CONTENTS.MAIN_CONTENT,
    },
    {
        id: '6',
        label: '메인 배너 관리',
        href: THREE_GPP.CONTENTS.MAIN_BANNER,
    },
    {
        id: '7',
        label: 'Introduction',
        href: THREE_GPP.ABOUT.INTRODUCTION,
    },
    {
        id: '8',
        label: 'Specification',
        href: THREE_GPP.ABOUT.SPECIFICATION,
    },
    {
        id: '9',
        label: 'Working Procedure',
        href: THREE_GPP.ABOUT.WORKING_PROCEDURE,
    },
    {
        id: '10',
        label: 'Introduction',
        href: THREE_GPP.MEMBERS.INTRODUCTION,
    },
    {
        id: '11',
        label: 'IM of TTA',
        href: THREE_GPP.MEMBERS.IM_TTA,
    },
    {
        id: '12',
        label: 'How to join',
        href: THREE_GPP.MEMBERS.JOIN,
    },
    {
        id: '13',
        label: '위원 관리',
        href: THREE_GPP.FFG.COMMITTEE_MEMBER_MANAGEMENT,
    },
    {
        id: '14',
        label: '재정분담특별회의',
        href: THREE_GPP.FFG.SPECIAL_BUDGET_MEETING,
    },
    {
        id: '15',
        label: '분담금 운영관리',
        href: THREE_GPP.FFG.CONTRIBUTION_MANAGEMENT,
    },
    {
        id: '16',
        label: 'TTA FFG 위원명단',
        href: THREE_GPP.FFG.COMMITTEE_MEMBERS,
    },
    {
        id: '17',
        label: 'TTA FFG 회의일정',
        href: THREE_GPP.FFG.COMMITTEE_MEETING,
    },
    {
        id: '18',
        label: '메일전송',
        href: THREE_GPP.FFG.SEND_EMAIL,
    },
    {
        id: '19',
        label: 'Overview',
        href: THREE_GPP.TECHNOLOGIES.OVERVIEW,
    },
    {
        id: '20',
        label: 'Release Timeline',
        href: THREE_GPP.TECHNOLOGIES.RELEASE_TIMELINE,
    },
    {
        id: '21',
        label: 'Release Category 관리',
        href: THREE_GPP.TECHNOLOGIES.RELEASE_CATEGORY,
    },
    {
        id: '22',
        label: 'Release 관리',
        href: THREE_GPP.TECHNOLOGIES.RELEASE,
    },
    {
        id: '23',
        label: 'Ongoing Projects',
        href: THREE_GPP.TECHNOLOGIES.ONGOING_PROJECTS,
    },
    {
        id: '24',
        label: 'Task Progress',
        href: THREE_GPP.TECHNOLOGIES.TASK_PROGRESS,
    },
    {
        id: '25',
        label: '3GPP Meetings',
        href: THREE_GPP.NEWS_NOTICE.MEETINGS,
    },
    {
        id: '26',
        label: '3GPP News',
        href: THREE_GPP.NEWS_NOTICE.NEWS,
    },
    {
        id: '27',
        label: 'White Papers',
        href: THREE_GPP.ARCHIVE.WHITE_PAPERS,
    },
    {
        id: '28',
        label: '5G Simulators',
        href: THREE_GPP.ARCHIVE.SIMULATORS,
    },
    {
        id: '29',
        label: '자료실',
        href: THREE_GPP.ARCHIVE.LIBRARY,
    },
    {
        id: '30',
        label: '3GPP 기술문서',
        href: THREE_GPP.TECH_DOCUMENT.DOCUMENT,
    },
    {
        id: '31',
        label: '압축파일 등록',
        href: THREE_GPP.TECH_DOCUMENT.UPLOAD_ZIP,
    },
    {
        id: '32',
        label: 'XML파일 등록',
        href: THREE_GPP.TECH_DOCUMENT.UPLOAD_XML,
    },
    {
        id: '33',
        label: '공지사항',
        href: THREE_GPP.CUSTOMER_SERVICE.NOTICE,
    },
    {
        id: '34',
        label: 'FAQ',
        href: THREE_GPP.CUSTOMER_SERVICE.FAQ,
    },
    {
        id: '35',
        label: 'TDOC Search 키워드',
        href: THREE_GPP.TDOC_SEARCH_KEYWORD,
    },
*/

/* TDC

    {
        id: '1',
        label: '용어 목록',
        href: TDC.TERM.LIST,
    },
    {
        id: '2',
        label: '용어 집필',
        href: TDC.TERM.WRITE,
    },
    {
        id: '3',
        label: '용어 발굴',
        href: TDC.TERM.DISCOVER,
    },
    {
        id: '4',
        label: '용어 추출',
        href: TDC.TERM.EXTRACT,
    },
    {
        id: '5',
        label: '용어 상태',
        href: TDC.SETTINGS.TERM_STATE,
    },
    {
        id: '6',
        label: '용어 대분류',
        href: TDC.SETTINGS.TERM_MAIN_CATEGORY,
    },
    {
        id: '7',
        label: '용어 소분류',
        href: TDC.SETTINGS.TERM_SUB_CATEGORY,
    },
    {
        id: '8',
        label: '사용자 분류코드',
        href: TDC.SETTINGS.USER_CATEGORY_CODE,
    },
    {
        id: '9',
        label: '카테고리 관리',
        href: TDC.SETTINGS.CATEGORY,
    },
    {
        id: '10',
        label: '집필위원',
        href: TDC.SETTINGS.AUTHORS,
    },
    {
        id: '11',
        label: '통계현황',
        href: TDC.SETTINGS.USAGE_STATISTICS,
    },
    {
        id: '12',
        label: '공지사항',
        href: TDC.MANAGEMENT.BOARD.NOTICE,
    },
    {
        id: '13',
        label: '팝업 관리',
        href: TDC.MANAGEMENT.BOARD.POPUP,
    },
    {
        id: '14',
        label: '템플릿',
        href: TDC.MANAGEMENT.INQUIRY.TEMPLATE,
    },
    {
        id: '15',
        label: '서비스 사용법 문의',
        href: TDC.MANAGEMENT.INQUIRY.RECEIVE.SERVICE,
    },
    {
        id: '16',
        label: '용어 제안',
        href: TDC.MANAGEMENT.INQUIRY.RECEIVE.TERM_SUGGESTIONS,
    },
    {
        id: '17',
        label: '수정 문의',
        href: TDC.MANAGEMENT.INQUIRY.RECEIVE.EDIT,
    },
    {
        id: '18',
        label: '공지사항 문의',
        href: TDC.MANAGEMENT.INQUIRY.RECEIVE.NOTICE,
    },
    {
        id: '19',
        label: '발신',
        href: TDC.MANAGEMENT.INQUIRY.SEND,
    },
    {
        id: '20',
        label: '신청 목록',
        href: TDC.OPENAPI_APPLICATIONS,
    },

    */

/* ISO
 {
        id: '1',
        label: '회원 관리',
        href: ISO.MEMBER,
    },
    {
        id: '2',
        label: '소속기관변경신청 관리',
        href: ISO.AFFILIATION_CHANGE_REQUEST,
    },
    {
        id: '3',
        label: '전문위원회 관리',
        href: ISO.SPECIALIZED_COMMITTEE,
    },
    {
        id: '4',
        label: 'GD 관리',
        href: ISO.GD,
    },
    {
        id: '5',
        label: '개요 관리',
        href: ISO.OUTLINE,
    },
    {
        id: '6',
        label: '전체 국내회의',
        href: ISO.DOMESTIC_CONFERENCE,
    },
    {
        id: '7',
        label: '전체 국제회의',
        href: ISO.INTERNATIONAL_CONFERENCE,
    },
    {
        id: '8',
        label: '국내표준관리',
        href: ISO.DOMESTIC_STANDARD,
    },
    {
        id: '9',
        label: '통계 관리',
        href: ISO.STATISTICS,
    },
    {
        id: '10',
        label: '사이트 관리',
        href: ISO.SITE_MANAGEMENT.CAROUSEL_TEXT,
    },
    {
        id: '11',
        label: '위원회 소개 관리',
        href: ISO.COMMITTEE_INTRODUCTION,
    },
    {
        id: '12',
        label: '알림마당-공지사항',
        href: ISO.NOTIFICATION_CENTER.NOTICE,
    },
    {
        id: '13',
        label: '알림마당-보도자료/행사',
        href: ISO.NOTIFICATION_CENTER.PRESS_RELEASE,
    },
    {
        id: '14',
        label: '알림마당-자료실',
        href: ISO.NOTIFICATION_CENTER.LIBRARY,
    },
    {
        id: '15',
        label: '알림마당-FAQ',
        href: ISO.NOTIFICATION_CENTER.FAQ,
    },
    {
        id: '16',
        label: '알림마당-Q&A',
        href: ISO.NOTIFICATION_CENTER.QNA,
    },
    {
        id: '17',
        label: '관리자 관리',
        href: ISO.ADMIN_MANAGEMENT,
    },
    {
        id: '18',
        label: '코드 관리',
        href: ISO.CODE_MANAGEMENT.CODE_GROUP,
    },
    {
        id: '19',
        label: '메일 발송',
        href: ISO.MAIL_SENDER.SENT_HISTORY,
    },
    {
        id: '20',
        label: '개인정보조회 이력',
        href: ISO.PRIVACY_HISTORY,
    },
*/

/* ISE
 {
        id: '1',
        label: '회원관리 - 전문가 관리',
        href: ISE.MEMBER.EXPERT,
    },
    {
        id: '2',
        label: '회원관리 - 관리자 관리',
        href: ISE.MEMBER.ADMIN,
    },
    {
        id: '3',
        label: '카테고리관리 - 체제비 지급기준',
        href: ISE.CATEGORY.EXPENSE_PAYMENT_STANDARD,
    },
    {
        id: '4',
        label: '카테고리관리 - 코드그룹',
        href: ISE.CATEGORY.CODE_GROUP,
    },
    {
        id: '5',
        label: '카테고리관리 - 코드상세',
        href: ISE.CATEGORY.CODE_DETAIL,
    },
    {
        id: '6',
        label: '카테고리관리 - 활동표준화기구',
        href: ISE.CATEGORY.ACTIVITY_STANDARD_ORG,
    },
    {
        id: '7',
        label: '연간 접수기간 설정',
        href: ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_APPLICATION_PERIOD,
    },
    {
        id: '8',
        label: '전문가 소속기관 관리',
        href: ISE.STANDARDIZATION_EXPERT_ACTIVITIES.EXPERT_ORG,
    },
    {
        id: '9',
        label: '연간 활동 계획서',
        href: ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_ACTIVITY_PLAN,
    },
    {
        id: '10',
        label: '분기별 수요조사 일정관리',
        href: ISE.STANDARDIZATION_EXPERT_ACTIVITIES.QUARTERLY_DEMAND_SURVEY_SCHEDULE,
    },
    {
        id: '11',
        label: '출장신청 수요조사 활동신청',
        href: ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_ACTIVITY_APPLICATION,
    },
    {
        id: '12',
        label: '참가경비 신청서',
        href: ISE.STANDARDIZATION_EXPERT_ACTIVITIES.PARTICIPATION_EXPENSE_REQUEST,
    },
    {
        id: '13',
        label: '출장변경 신청서',
        href: ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_CHANGE_REQUEST,
    },
    {
        id: '14',
        label: '활동결과 보고',
        href: ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_REPORT,
    },
    {
        id: '15',
        label: '활동 중지',
        href: ISE.STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_SUSPENSION,
    },
    {
        id: '16',
        label: '수임실적',
        href: ISE.STANDARDIZATION_EXPERT_ACTIVITIES.PERFORMANCE_RECORDS,
    },
    {
        id: '17',
        label: '멘토링 신청 관리',
        href: ISE.MENTORING.APPLY,
    },
    {
        id: '18',
        label: '멘토링 계획 관리',
        href: ISE.MENTORING.PLAN,
    },
    {
        id: '19',
        label: '멘토링 회의 현황 관리',
        href: ISE.MENTORING.MEETING,
    },
    {
        id: '20',
        label: '결과 관리',
        href: ISE.MENTORING.RESULT,
    },
    {
        id: '21',
        label: '메일발송',
        href: ISE.MAIL.SEND,
    },
    {
        id: '22',
        label: '메일발송 관리',
        href: ISE.MAIL.SEND_MANAGEMENT,
    },
    {
        id: '23',
        label: '메일발송 예약 관리',
        href: ISE.MAIL.SEND_RESERVATION_MANAGEMENT,
    },
    {
        id: '24',
        label: '메일발송 폼 관리',
        href: ISE.MAIL.SEND_FORM_MANAGEMENT,
    },
    {
        id: '25',
        label: '게시판 관리 - 공지사항 관리',
        href: ISE.BOARD.NOTICE,
    },
    {
        id: '26',
        label: '게시판 관리 - Q&A 관리',
        href: ISE.BOARD.QNA,
    },
    {
        id: '27',
        label: '게시판 관리 - FAQ 관리',
        href: ISE.BOARD.FAQ,
    },
    {
        id: '28',
        label: '게시판 관리 - 발간물 관리',
        href: ISE.BOARD.PUBLICATIONS,
    },
    {
        id: '29',
        label: '게시판 관리 - 증명서 발급 관리',
        href: ISE.BOARD.CERTIFICATES,
    },
    {
        id: '30',
        label: '통계 관리 - 전문가',
        href: ISE.STATISTICS.EXPERT,
    },

    {
        id: '31',
        label: '통계 관리 - 전문가 지원',
        href: ISE.STATISTICS.EXPERT_SUPPORT,
    },
    {
        id: '32',
        label: '통계 관리 - 수요조사',
        href: ISE.STATISTICS.DEMAND_SURVEY,
    },
    {
        id: '33',
        label: '통계 관리 - 출장경비 사전사후',
        href: ISE.STATISTICS.BUSINESS_TRIP_EXPENSES,
    },
    {
        id: '34',
        label: '통계 관리 - 결과 보고서',
        href: ISE.STATISTICS.RESULT_REPORT,
    },
    {
        id: '35',
        label: '통계 관리 - 멘토링',
        href: ISE.STATISTICS.MENTORING,
    },
 */
