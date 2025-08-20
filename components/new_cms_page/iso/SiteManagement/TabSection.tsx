'use client';

import { usePathname, useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { ISO } from '@/constants/routes';

type TapType = 'carousel-text' | 'top-banner' | 'popup';

interface TabCellProps {
    label: string;
    currentTap: TapType;
    onClick: () => void;
    tabKey: TapType;
}

const tabList: { key: TapType; label: string }[] = [
    { key: 'carousel-text', label: '캐러셀 텍스트 관리' },
    { key: 'top-banner', label: '상단 배너 관리' },
    { key: 'popup', label: '팝업창 관리' },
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
            case 'carousel-text':
                router.push(ISO.SITE_MANAGEMENT.CAROUSEL_TEXT);
                break;
            case 'top-banner':
                router.push(ISO.SITE_MANAGEMENT.TOP_BANNER);
                break;
            case 'popup':
                router.push(ISO.SITE_MANAGEMENT.POPUP);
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
