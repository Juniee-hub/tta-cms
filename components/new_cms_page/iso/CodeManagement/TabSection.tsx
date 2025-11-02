'use client';

import { usePathname, useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { ISO } from '@/constants/routes';

type TapType = 'code-group' | 'code-detail';

interface TabCellProps {
    label: string;
    currentTap: TapType;
    onClick: () => void;
    tabKey: TapType;
}

const tabList: { key: TapType; label: string }[] = [
    { key: 'code-group', label: '코드 그룹' },
    { key: 'code-detail', label: '코드 상세' },
];

const TabCell = ({ label, onClick, currentTap, tabKey }: TabCellProps) => {
    return (
        <Button
            width="w-[163px]"
            fontWeight={currentTap === tabKey ? 'bold' : 'medium'}
            onClick={onClick}
            className={`${currentTap === tabKey ? 'border-b-2 border-[#052561] text-[#121212]' : 'border-b-2 text-[#ABAFB1]'} rounded-none border-x-0 border-t-0`}
        >
            {label}
        </Button>
    );
};

const TabSection = () => {
    const pathname = usePathname();
    const currentTap = pathname?.split('/').find((item) => tabList.some((tab) => tab.key === item)) as TapType;

    const router = useRouter();

    const onTapChange = (tap: TapType) => {
        switch (tap) {
            case 'code-group':
                router.push(ISO.CODE_MANAGEMENT.CODE_GROUP);
                break;
            case 'code-detail':
                router.push(ISO.CODE_MANAGEMENT.CODE_DETAIL);
                break;
        }
    };

    return (
        <section className="mt-5 flex items-center justify-start self-stretch">
            {tabList.map((tab) => (
                <TabCell key={tab.key} label={tab.label} onClick={() => onTapChange(tab.key)} currentTap={currentTap} tabKey={tab.key} />
            ))}
        </section>
    );
};

export default TabSection;
