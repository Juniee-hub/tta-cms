'use client';
import { usePathname } from 'next/navigation';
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
];

const Sidebar = () => {
    const pathname = usePathname();

    const styles = {
        ctn: `flex h-screen w-[260px] flex-col gap-[34px] overflow-y-auto bg-[#052561] p-[24px_16px] text-white`,
        innerCtn: `flex flex-col gap-[6px]`,
        logoCtn: `flex items-center gap-[3px]`,
        depth2ctn: `flex flex-col items-end gap-1.5`,
    };

    const [openId, setOpenId] = useState<string | null>(null);

    useEffect(() => {
        const matched = menuData.find((m) => pathname.startsWith(m.href));
        if (matched) setOpenId(matched.id);
    }, [pathname]);

    const handleToggle = (id: string, hasChildren: boolean) => {
        if (!hasChildren) return;
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <aside className={cn(styles.ctn)}>
            <section className={cn(styles.logoCtn)}>
                <Image src="/assets/newIcon/logo.svg" alt="Logo" width={49} height={24} />
                <Image src="/assets/newIcon/logoTitle.svg" alt="Logo Title" width={133} height={16} />
            </section>

            <div className="flex flex-col gap-[14px]">
                {menuData.map((menu, idx) => {
                    const isHere = pathname.includes(menu.href);
                    const isOpen = openId === menu.id;

                    return (
                        <div key={menu.id + idx} className={cn(styles.innerCtn)}>
                            <Depth1
                                href={menu.href}
                                label={menu.label}
                                isHere={isHere}
                                isOpen={isOpen}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleToggle(menu.id, !!menu.children?.length);
                                }}
                            />

                            {menu.children && isOpen && (
                                <div className={cn(styles.depth2ctn)}>
                                    {menu.children.map((item, i) => (
                                        <Depth2 key={item.id + i} href={item.href} label={item.label} />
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
