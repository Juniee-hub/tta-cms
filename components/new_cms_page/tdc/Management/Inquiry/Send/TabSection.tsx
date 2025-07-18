import Button from '@/components/ui/new-cms/Button';
import { TapType } from '.';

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
            width="w-[167px]"
            fontWeight="bold"
            onClick={onClick}
            className={`${currentTap === label ? 'border-b-2 border-[#052561] text-[#121212]' : 'border-b-0 text-[#ABAFB1]'} rounded-none border-x-0 border-t-0`}
        >
            {label}
        </Button>
    );
};

const TabSection = ({ currentTap, onTapChange }: Props) => {
    return (
        <section className="mt-4 flex items-center justify-start self-stretch border-b">
            <TabCell label="전체" onClick={() => onTapChange('전체')} currentTap={currentTap} />
            <TabCell label="접수확인" onClick={() => onTapChange('접수확인')} currentTap={currentTap} />
            <TabCell label="문의답변" onClick={() => onTapChange('문의답변')} currentTap={currentTap} />
            <TabCell label="신청결과" onClick={() => onTapChange('신청결과')} currentTap={currentTap} />
        </section>
    );
};

export default TabSection;
