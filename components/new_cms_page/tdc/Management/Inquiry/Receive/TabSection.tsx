import LinkButton from '@/components/ui/new-cms/LinkButton';
import { TDC } from '@/constants/routes';

type TapType = '서비스 사용법 문의' | '용어 제안' | '수정 문의' | '공지사항 문의';

interface Props {
    currentTap: TapType;
}

interface TabCellProps {
    label: string;
    currentTap: TapType;
}

const TabCell = ({ label, currentTap }: TabCellProps) => {
    const href = {
        '서비스 사용법 문의': TDC.MANAGEMENT.INQUIRY.RECEIVE.SERVICE,
        '용어 제안': TDC.MANAGEMENT.INQUIRY.RECEIVE.TERM_SUGGESTIONS,
        '수정 문의': TDC.MANAGEMENT.INQUIRY.RECEIVE.EDIT,
        '공지사항 문의': TDC.MANAGEMENT.INQUIRY.RECEIVE.NOTICE,
    };
    return (
        <LinkButton
            width="w-[163px]"
            fontWeight="bold"
            className={`${currentTap === label ? 'border-2 border-[#052561] text-[#121212]' : 'text-[#ABAFB1]'} rounded-none border-x-0 border-b border-t-0`}
            href={href[label]}
        >
            {label}
        </LinkButton>
    );
};

const TabSection = ({ currentTap }: Props) => {
    return (
        <section className="mt-5 flex items-center justify-start self-stretch">
            <TabCell label="서비스 사용법 문의" currentTap={currentTap} />
            <TabCell label="용어 제안" currentTap={currentTap} />
            <TabCell label="수정 문의" currentTap={currentTap} />
            <TabCell label="공지사항 문의" currentTap={currentTap} />
        </section>
    );
};

export default TabSection;
