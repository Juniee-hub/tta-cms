'use client';

import { usePathname, useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { ISO } from '@/constants/routes';

type TapType = 'send' | 'sent-history' | 'template-management';

interface TabCellProps {
    label: string;
    currentTap: TapType;
    onClick: () => void;
    tabKey: TapType;
}

const tabList: { key: TapType; label: string }[] = [
    { key: 'sent-history', label: '발송 이력' },
    { key: 'send', label: '신규 메일 발송' },
    { key: 'template-management', label: '템플릿 관리' },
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
            case 'sent-history':
                router.push(ISO.MAIL_SENDER.SENT_HISTORY);
                break;
            case 'send':
                router.push(ISO.MAIL_SENDER.SEND);
                break;
            case 'template-management':
                router.push(ISO.MAIL_SENDER.TEMPLATE_MANAGEMENT);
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
