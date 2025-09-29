'use client';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { STC } from '@/constants/routes';
import Depth1 from './Depth1';
import Depth2 from './Depth2';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

interface MenuItem {
    id: string;
    label: string;
    href: string;
    children?: MenuItem[];
    isLink?: boolean;
}

const menuData: MenuItem[] = [
    {
        id: '1',
        label: '표준화 추진',
        href: STC.STANDARDIZATION_DRIVE.DEFAULT,
        children: [
            { id: '1-1', label: '과제제안접수처리', href: STC.STANDARDIZATION_DRIVE.ACCEPTANCE_ASSIGNMENT_PROPOSALS },
            { id: '1-2', label: '과제제안검토처리', href: STC.STANDARDIZATION_DRIVE.PROCESS_TASK_PROPOSAL_REVIEW },
            { id: '1-3', label: '과제채택처리', href: STC.STANDARDIZATION_DRIVE.DEALING_TASK_ADOPTION },
            { id: '1-4', label: '표준초안작성', href: STC.STANDARDIZATION_DRIVE.DRAFTING_STANDARDS },
            { id: '1-5', label: '표준초안완료처리', href: STC.STANDARDIZATION_DRIVE.STANDARD_DRAFT_COMPLETION_PROCESSING },
            { id: '1-6', label: '의견수렴처리', href: STC.STANDARDIZATION_DRIVE.COLLECTIVE_PROCESSING },
            { id: '1-7', label: '표준안채택처리', href: STC.STANDARDIZATION_DRIVE.STANDARD_DRAFT_ADOPTION_PROCESSING },
            { id: '1-8', label: '단체표준안심의처리', href: STC.STANDARDIZATION_DRIVE.DELIBERATION_COLLECTIVE_STANDARDS },
            { id: '1-9', label: '표준채택처리', href: STC.STANDARDIZATION_DRIVE.STANDARD_ADOPTION_PROCESSING },
            { id: '1-10', label: '과제처리', href: STC.STANDARDIZATION_DRIVE.TASK_HANDLING },
            { id: '1-11', label: '과제추진현황관리', href: STC.STANDARDIZATION_DRIVE.MANAGE_TASK_STATUS },
            { id: '1-12', label: '정보통신단체표준', href: STC.STANDARDIZATION_DRIVE.STANDARDS_INFORMATION_COMMUNICATION_ORGANIZATIONS },
            { id: '1-13', label: '표준통계', href: STC.STANDARDIZATION_DRIVE.STANDARDS_STATISTICS },
            { id: '1-14', label: '유지보수', href: STC.STANDARDIZATION_DRIVE.MAINTENANCE_DEFAULT },
            { id: '1-15', label: '유지보수 결과', href: STC.STANDARDIZATION_DRIVE.MAINTENANCE_RESULT },
            { id: '1-16', label: '유지보수 검토년도', href: STC.STANDARDIZATION_DRIVE.MAINTENANCE_REVIEW_YEAR },
        ],
    },
    {
        id: '2',
        label: 'IPR 처리',
        href: STC.IPR_PROCESSING.DEFAULT,
        children: [
            { id: '2-1', label: 'IPR 확약서', href: STC.IPR_PROCESSING.WRITTEN_COMMITMENT },
            { id: '2-2', label: 'IPR 확약서 제출관리', href: STC.IPR_PROCESSING.WRITTEN_MANAGE_SUBMISSIONS },
            { id: '2-3', label: 'IPR 인지통보서', href: STC.IPR_PROCESSING.NOTICE_RECOGNITION },
        ],
    },
    {
        id: '3',
        label: '위원회 회의',
        href: STC.COMMITTEE_MEETING.DEFAULT,
        children: [
            { id: '3-1', label: '회의일정등록', href: STC.COMMITTEE_MEETING.REGISTER_MEETING_SCHEDULE },
            { id: '3-2', label: '참가자 입력', href: STC.COMMITTEE_MEETING.ENTER_PARTICIPANTS },
        ],
    },
    {
        id: '4',
        label: '위원회/위원',
        href: STC.COMMITTEE_MEMBER.DEFAULT,
        children: [
            { id: '4-1', label: '위원회등록(신규등록)', href: STC.COMMITTEE_MEMBER.REGISTER_NEW_COMMITTEE },
            { id: '4-2', label: '위원회변경(수정)', href: STC.COMMITTEE_MEMBER.MODIFY_COMMITTEE },
            { id: '4-3', label: '위원회 조직이력 관리', href: STC.COMMITTEE_MEMBER.MANAGE_COMMITTEE_HISTORY },
            { id: '4-4', label: '위원등록', href: STC.COMMITTEE_MEMBER.REGISTER_NEW_MEMBER },
        ],
    },
    {
        id: '5',
        label: '위원 승인',
        href: STC.MEMBER_APPROVAL.DEFAULT,
        children: [
            { id: '5-1', label: '위원 신청 목록', href: STC.MEMBER_APPROVAL.MEMBER_APPLICATION_LIST },
            // { id: '5-2', label: '비처리문서 전체내용', href: STC.MEMBER_APPROVAL.NON_PROCESSED_DOCUMENT },
        ],
    },
    {
        id: '6',
        label: '개인 이력 관리',
        href: STC.MANAGE_PERSONAL_HISTORY.DEFAULT,
        isLink: true,
    },
    {
        id: '7',
        label: '리포트',
        href: STC.REPORT.DEFAULT,
        children: [
            {
                id: '7-1',
                label: '표준화과제',
                href: STC.REPORT.STANDARDIZATION_TASKS,
                isLink: false,
                children: [
                    { id: '7-1-1', label: '연도별\n표준화과제 추진 현황', href: STC.REPORT.YEARLY_CURRENT },
                    { id: '7-1-2', label: '표준화과제 추진 현황', href: STC.REPORT.CURRENT },
                    { id: '7-1-3', label: '위원회(PG)별\n표준화과제 추진 현황', href: STC.REPORT.PG_CURRENT },
                    { id: '7-1-4', label: '의견수렴 대상 과제', href: STC.REPORT.REVIEW_TASKS },
                ],
            },
            {
                id: '7-2',
                label: '표준',
                href: STC.REPORT.STANDARD,
                isLink: false,
                children: [
                    { id: '7-2-1', label: '표준목록(국가/단체)', href: STC.REPORT.STANDARD_LIST },
                    { id: '7-2-2', label: '표준 및 표준화과제', href: STC.REPORT.TASKS },
                    { id: '7-2-3', label: '국영문요약목록', href: STC.REPORT.SUMMARY_LIST },
                    { id: '7-2-4', label: '과제 실적용', href: STC.REPORT.APPLICATION },
                ],
            },
            {
                id: '7-3',
                label: '위원회',
                href: STC.REPORT.COMMITTEE,
                isLink: false,
                children: [
                    { id: '7-3-1', label: '위원회별 위원 및 위원\n회 참여현황(개정버전)', href: STC.REPORT.CURRENT_PARTICIPATION },
                    { id: '7-3-2', label: '전체 위원회\n회의 활동 현황', href: STC.REPORT.CURRENT_ACTIVATION },
                    { id: '7-3-3', label: '위원회 ToR', href: STC.REPORT.TOR },
                ],
            },
            {
                id: '7-4',
                label: '위원',
                href: STC.REPORT.MEMBER,
                isLink: false,
                children: [
                    { id: '7-4-1', label: '위원회별 위원 명단', href: STC.REPORT.COMMITTEE_MEMBER_LIST },
                    { id: '7-4-2', label: '위원회 출석 명부', href: STC.REPORT.ATTENDANCE_LIST },
                    { id: '7-4-3', label: '위원회별 의장단 명단', href: STC.REPORT.CHAIRMAN_LIST },
                    { id: '7-4-4', label: '위원회별 사무국 명단', href: STC.REPORT.SECRETARIAT_LIST },
                    { id: '7-4-5', label: '활동중인 전체위원 명단', href: STC.REPORT.ACTIVATE_MEMBER_LIST },
                    { id: '7-4-6', label: '활동중인 전체위원 명단\n(위원회명 포함)', href: STC.REPORT.INCLUDE_COMMITTEE },
                    { id: '7-4-7', label: '위원회별 참석 현황', href: STC.REPORT.CURRENT_PARTICIPANT },
                    { id: '7-4-8', label: '사업참가자별 위원 명단', href: STC.REPORT.BUSINESS_MEMBER_LIST },
                ],
            },
            {
                id: '7-5',
                label: '사업참가자',
                href: STC.REPORT.BUSINESS_PARTICIPANTS,
                isLink: false,
                children: [
                    { id: '7-5-1', label: '사업참가자 명단', href: STC.REPORT.LIST },
                    { id: '7-5-2', label: '참가구분별/업체구분별\n참가현황', href: STC.REPORT.CLASSIFICATION_CURRENT_PARTICIPANT },
                    { id: '7-5-3', label: '참가구분별 연락실무자\n주소', href: STC.REPORT.ADDRESS },
                    { id: '7-5-4', label: '회사별 참여위원회', href: STC.REPORT.COMPANY },
                ],
            },
            {
                id: '7-6',
                label: '게시판 등',
                href: STC.REPORT.BOARD,
                isLink: false,
                children: [{ id: '7-6-1', label: '위원회 회의관련 자료\n등록 현황', href: STC.REPORT.CURRENT_DOCS }],
            },
        ],
    },
    {
        id: '8',
        label: '컨텐츠 관리',
        href: STC.MANAGE_CONTENTS.DEFAULT,
        isLink: false,
        children: [
            { id: '8-1', label: '표준 제안 작성요령', href: STC.MANAGE_CONTENTS.PROPOSAL_WRITING_TIP },
            { id: '8-2', label: '개인정보 처리방침', href: STC.MANAGE_CONTENTS.PERSONAL_INFO },
        ],
    },
    {
        id: '9',
        label: '오픈소스 게시판',
        href: STC.OPEN_SOURCE_BOARD.DEFAULT,
        isLink: true,
    },
    {
        id: '10',
        label: '자료마당',
        href: STC.DATA_YARD.DEFAULT,
        isLink: false,
        children: [
            { id: '10-1', label: '공지사항', href: STC.DATA_YARD.NOTICE },
            { id: '10-2', label: 'Q&A', href: STC.DATA_YARD.QNA },
            { id: '10-3', label: '관련문서양식', href: STC.DATA_YARD.DOCUMENT_FORM },
        ],
    },
    {
        id: '11',
        label: '아카이브',
        href: STC.ARCHIVE.DEFAULT,
        isLink: true,
    },
];

const trimSlash = (s: string) => s.replace(/\/+$/, '');
const isSegmentPrefix = (path: string, base: string) => {
    const p = trimSlash(path);
    const b = trimSlash(base);
    return p === b || p.startsWith(b + '/');
};

const Sidebar = () => {
    const pathname = usePathname();
    const router = useRouter();

    const styles = {
        ctn: `fixed flex h-screen w-[260px] flex-col gap-[34px]  [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] overflow-y-auto bg-[#052561] p-[24px_16px] text-white`,
        innerCtn: `flex flex-col gap-[6px]`,
        logoCtn: `flex items-center gap-[3px]`,
        depth2ctn: `flex flex-col items-end gap-1.5`,
    };

    const [openId, setOpenId] = useState<string | null>(null);
    const [openDepth2Id, setOpenDepth2Id] = useState<string | null>(null);

    useEffect(() => {
        const matchedMenu = menuData.find((m) => isSegmentPrefix(pathname, m.href));
        setOpenId(matchedMenu?.id ?? null);

        if (matchedMenu?.children?.length) {
            const matchedDepth2 = matchedMenu.children.find((c) => {
                if (isSegmentPrefix(pathname, c.href)) return true;
                return c.children?.some((cc) => isSegmentPrefix(pathname, cc.href));
            });
            setOpenDepth2Id(matchedDepth2?.id ?? null);
        } else {
            setOpenDepth2Id(null);
        }
    }, [pathname]);

    const handleToggleDepth1 = (menu: MenuItem) => {
        if (!menu.children?.length && menu.isLink) {
            router.push(menu.href);
            return;
        }
        setOpenId((prev) => (prev === menu.id ? null : menu.id));

        setOpenDepth2Id(null);
    };

    const handleToggleDepth2 = (item: MenuItem) => {
        const hasChildren = !!item.children?.length;
        if (!hasChildren || item.isLink !== false) {
            router.push(item.href);
            return;
        }
        setOpenDepth2Id((prev) => (prev === item.id ? null : item.id));
    };
    return (
        <aside className={cn(styles.ctn)}>
            <section className={cn(styles.logoCtn)}>
                <Image src="/assets/newIcon/logo.svg" alt="Logo" width={49} height={24} />
                <Image src="/assets/newIcon/logoTitle.svg" alt="Logo Title" width={133} height={16} />
            </section>

            <div className="flex flex-col gap-[14px]">
                {menuData.map((menu) => {
                    const isHere = isSegmentPrefix(pathname, menu.href);
                    const isOpen = openId === menu.id;

                    return (
                        <div key={menu.id} className={cn(styles.innerCtn)}>
                            <Depth1
                                href={menu.href}
                                label={menu.label}
                                isHere={isHere}
                                isOpen={isOpen}
                                isLink={menu.isLink}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleToggleDepth1(menu);
                                }}
                            />

                            {menu.children && isOpen && (
                                <div className={cn(styles.depth2ctn)}>
                                    {menu.children.map((item) => (
                                        <Depth2
                                            key={item.id}
                                            href={item.href}
                                            label={item.label}
                                            isLink={item.isLink}
                                            depth3Items={item.children}
                                            isControlledOpen={openDepth2Id === item.id}
                                            onToggle={() => handleToggleDepth2(item)}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </aside>
    );
};

export default Sidebar;
