import Image from 'next/image';
import Link from 'next/link';
import { FFW, TDC, THREE_GPP } from '@/constants/routes';

interface MenuItem {
    id: string;
    label: string;
    href: string;
    children?: MenuItem[];
}

const menuData: MenuItem[] = [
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
];

const Sidebar = () => {
    return (
        <aside className="flex h-screen w-[260px] flex-col gap-[34px] overflow-y-auto bg-[#052561] p-[24px_16px] text-white">
            <section className="flex items-center gap-[3px]">
                <Image src="/assets/newIcon/logo.svg" alt="Logo" width={49} height={24} />
                <Image src="/assets/newIcon/logoTitle.svg" alt="Logo Title" width={133} height={16} />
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
        label: 'IM of TTA',
        href: THREE_GPP.MEMBERS.IM_TTA,
    },
    {
        id: '11',
        label: 'How to join',
        href: THREE_GPP.MEMBERS.JOIN,
    },
    {
        id: '12',
        label: '위원 관리',
        href: THREE_GPP.FFG.COMMITTEE_MEMBER_MANAGEMENT,
    },
    {
        id: '13',
        label: '재정분담특별회의',
        href: THREE_GPP.FFG.SPECIAL_BUDGET_MEETING,
    },
    {
        id: '14',
        label: '분담금 운영관리',
        href: THREE_GPP.FFG.CONTRIBUTION_MANAGEMENT,
    },
    {
        id: '15',
        label: 'TTA FFG 위원명단',
        href: THREE_GPP.FFG.COMMITTEE_MEMBERS,
    },
    {
        id: '16',
        label: 'TTA FFG 회의일정',
        href: THREE_GPP.FFG.COMMITTEE_MEETING,
    },
    {
        id: '17',
        label: '메일전송',
        href: THREE_GPP.FFG.SEND_EMAIL,
    },
    {
        id: '18',
        label: 'Overview',
        href: THREE_GPP.TECHNOLOGIES.OVERVIEW,
    },
    {
        id: '19',
        label: 'Release Timeline',
        href: THREE_GPP.TECHNOLOGIES.RELEASE_TIMELINE,
    },
    {
        id: '20',
        label: 'Release Category 관리',
        href: THREE_GPP.TECHNOLOGIES.RELEASE_CATEGORY,
    },
    {
        id: '21',
        label: 'Release 관리',
        href: THREE_GPP.TECHNOLOGIES.RELEASE_MANAGEMENT,
    },
    {
        id: '22',
        label: 'Ongoing Projects',
        href: THREE_GPP.TECHNOLOGIES.ONGOING_PROJECTS,
    },
    {
        id: '23',
        label: '3GPP Meetings',
        href: THREE_GPP.NEWS_NOTICE.MEETINGS,
    },
    {
        id: '24',
        label: '3GPP News',
        href: THREE_GPP.NEWS_NOTICE.NEWS,
    },
    {
        id: '25',
        label: 'White Papers',
        href: THREE_GPP.ARCHIVE.WHITE_PAPERS,
    },
    {
        id: '26',
        label: '5G Simulators',
        href: THREE_GPP.ARCHIVE.SIMULATORS,
    },
    {
        id: '27',
        label: '자료실',
        href: THREE_GPP.ARCHIVE.LIBRARY,
    },
    {
        id: '28',
        label: '3GPP 기술문서',
        href: THREE_GPP.TECH_DOCUMENT.DOCUMENT,
    },
    {
        id: '29',
        label: '압축파일 등록',
        href: THREE_GPP.TECH_DOCUMENT.UPLOAD_ZIP,
    },
    {
        id: '30',
        label: 'XML파일 등록',
        href: THREE_GPP.TECH_DOCUMENT.UPLOAD_XML,
    },
    {
        id: '31',
        label: '공지사항',
        href: THREE_GPP.BOARD.NOTICE,
    },
    {
        id: '32',
        label: 'FAQ',
        href: THREE_GPP.BOARD.FAQ,
    },
    {
        id: '33',
        label: 'TDOC Search 키워드',
        href: THREE_GPP.TDOC_SEARCH_KEYWORD,
    },
*/

/* tdc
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
        label: '공지사항',
        href: TDC.CONTENTS.NOTICE,
    },
    {
        id: '6',
        label: '팝업 관리',
        href: TDC.CONTENTS.POPUP,
    },
    {
        id: '7',
        label: '서비스 사용법 문의',
        href: TDC.INQUIRY.SERVICE,
    },
    {
        id: '8',
        label: '용어 제안',
        href: TDC.INQUIRY.TERM_SUGGESTIONS,
    },
    {
        id: '9',
        label: '수정 문의',
        href: TDC.INQUIRY.EDIT,
    },
    {
        id: '10',
        label: '공지사항 문의',
        href: TDC.INQUIRY.NOTICE,
    },
    {
        id: '11',
        label: 'Open API 신청 목록',
        href: TDC.OPENAPI_APPLICATIONS,
    },
    {
        id: '12',
        label: '용어 상태',
        href: TDC.SETTINGS.TERM_STATE,
    },
    {
        id: '13',
        label: '용어 대분류',
        href: TDC.SETTINGS.TERM_MAIN_CATEGORY,
    },
    {
        id: '14',
        label: '용어 소분류',
        href: TDC.SETTINGS.TERM_SUB_CATEGORY,
    },
    {
        id: '15',
        label: '사용자 분류코드',
        href: TDC.SETTINGS.USER_CATEGORY_CODE,
    },
    {
        id: '16',
        label: '카테고리 관리',
        href: TDC.SETTINGS.CATEGORY,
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
        label: '공지사항',
        href: TDC.CONTENTS.NOTICE,
    },
    {
        id: '6',
        label: '팝업 관리',
        href: TDC.CONTENTS.POPUP,
    },
    {
        id: '7',
        label: '서비스 사용법 문의',
        href: TDC.INQUIRY.SERVICE,
    },
    {
        id: '8',
        label: '용어 제안',
        href: TDC.INQUIRY.TERM_SUGGESTIONS,
    },
    {
        id: '9',
        label: '수정 문의',
        href: TDC.INQUIRY.EDIT,
    },
    {
        id: '10',
        label: '공지사항 문의',
        href: TDC.INQUIRY.NOTICE,
    },
    {
        id: '11',
        label: 'Open API 신청 목록',
        href: TDC.OPENAPI_APPLICATIONS,
    },
    {
        id: '12',
        label: '용어 상태',
        href: TDC.SETTINGS.TERM_STATE,
    },
    {
        id: '13',
        label: '용어 대분류',
        href: TDC.SETTINGS.TERM_MAIN_CATEGORY,
    },
    {
        id: '14',
        label: '용어 소분류',
        href: TDC.SETTINGS.TERM_SUB_CATEGORY,
    },
    {
        id: '15',
        label: '사용자 분류코드',
        href: TDC.SETTINGS.USER_CATEGORY_CODE,
    },
    {
        id: '16',
        label: '카테고리 관리',
        href: TDC.SETTINGS.CATEGORY,
    },
    {
        id: '10',
        label: '공지사항 문의',
        href: TDC.INQUIRY.NOTICE,
    },
    {
        id: '11',
        label: 'Open API 신청 목록',
        href: TDC.OPENAPI_APPLICATIONS,
    },
    {
        id: '12',
        label: '용어 상태',
        href: TDC.SETTINGS.TERM_STATE,
    },
    {
        id: '13',
        label: '용어 대분류',
        href: TDC.SETTINGS.TERM_MAIN_CATEGORY,
    },
    {
        id: '14',
        label: '용어 소분류',
        href: TDC.SETTINGS.TERM_SUB_CATEGORY,
    },
    {
        id: '15',
        label: '사용자 분류코드',
        href: TDC.SETTINGS.USER_CATEGORY_CODE,
    },
    {
        id: '16',
        label: '카테고리 관리',
        href: TDC.SETTINGS.CATEGORY,
    },
    {
        id: '17',
        label: '집필위원',
        href: TDC.AUTHORS_USAGE.AUTHORS,
    },
    {
        id: '18',
        label: '사용현황',
        href: TDC.AUTHORS_USAGE.USAGE,
    },
    {
        id: '19',
        label: '템플릿 관리',
        href: TDC.MAIL.TEMPLATE,
    },
    {
        id: '20',
        label: '관리자 메일 수신 관리',
        href: TDC.MAIL.ADMIN_MAIL_RECEIVE,
    },
    {
        id: '21',
        label: '발신 이력',
        href: TDC.MAIL.SENDING_HISTORY,
    },
    */
