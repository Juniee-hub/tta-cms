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
            width="w-[163px]"
            fontWeight={currentTap === label ? 'bold' : 'medium'}
            onClick={onClick}
            className={`${currentTap === label ? 'border-b-2 border-[#052561] text-[#121212]' : 'border-b-2 text-[#ABAFB1]'} rounded-none border-x-0 border-t-0`}
        >
            {label}
        </Button>
    );
};

const TabSection = ({ currentTap, onTapChange }: Props) => {
    return (
        <section className="mt-5 flex items-center justify-start self-stretch">
            <TabCell label="회의 정보" onClick={() => onTapChange('회의 정보')} currentTap={currentTap} />
            <TabCell label="회의 안건" onClick={() => onTapChange('회의 안건')} currentTap={currentTap} />
            <TabCell label="기고서" onClick={() => onTapChange('기고서')} currentTap={currentTap} />
            <TabCell label="회의 결과" onClick={() => onTapChange('회의 결과')} currentTap={currentTap} />
        </section>
    );
};

export default TabSection;
