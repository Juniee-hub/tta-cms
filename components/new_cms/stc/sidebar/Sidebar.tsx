'use client';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { STC } from '@/constants/routes';
import Depth1 from './Depth1';
import Depth2 from './Depth2';
import { cn } from '@/lib/utils';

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
        ],
    },
    {
        id: '2',
        label: 'IPR 처리',
        href: STC.IPR_PROCESSING.DEFAULT,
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
    return (
        <aside className={cn(styles.ctn)}>
            <section className={cn(styles.logoCtn)}>
                <Image src="/assets/newIcon/logo.svg" alt="Logo" width={49} height={24} />
                <Image src="/assets/newIcon/logoTitle.svg" alt="Logo Title" width={133} height={16} />
            </section>
            {menuData.map((menu, idx) => {
                const isHere = pathname.includes(menu.href);
                return (
                    <div key={menu.id + idx} className={cn(styles.innerCtn)}>
                        <Depth1 href={menu.href} label={menu.label} isHere={isHere} />
                        {menu.children && isHere && (
                            <div className={cn(styles.depth2ctn)}>
                                {menu.children.map((item, idx) => {
                                    return <Depth2 key={item.id + idx} href={item.href} label={item.label} />;
                                })}
                            </div>
                        )}
                    </div>
                );
            })}
        </aside>
    );
};

export default Sidebar;
