import { TapType } from '.';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    currentTap: TapType;
    onTapChange: (tap: TapType) => void;
}

interface TabCellProps {
    label: string;
    currentTap: TapType;
    onClick: () => void;
}

const TabCell = ({ label, onClick, currentTap }: TabCellProps) => {
    return (
        <Button
            width="w-[120px]"
            fontWeight="bold"
            onClick={onClick}
            className={`${currentTap === label ? 'border-[#052561] text-[#121212]' : 'text-[#ABAFB1]'} rounded-none border-x-0 border-b border-t-0`}
        >
            {label}
        </Button>
    );
};

const TabSection = ({ currentTap, onTapChange }: Props) => {
    return (
        <section className="mt-5 flex items-center justify-start self-stretch">
            <TabCell label="전체" onClick={() => onTapChange('전체')} currentTap={currentTap} />
            <TabCell label="승인" onClick={() => onTapChange('승인')} currentTap={currentTap} />
            <TabCell label="대기" onClick={() => onTapChange('대기')} currentTap={currentTap} />
            <TabCell label="반려" onClick={() => onTapChange('반려')} currentTap={currentTap} />
        </section>
    );
};

export default TabSection;
