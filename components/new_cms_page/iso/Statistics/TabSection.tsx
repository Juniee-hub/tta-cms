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
            <TabCell label="통계관리 01" onClick={() => onTapChange('통계관리 01')} currentTap={currentTap} />
            <TabCell label="통계관리 02" onClick={() => onTapChange('통계관리 02')} currentTap={currentTap} />
            <TabCell label="통계관리 03" onClick={() => onTapChange('통계관리 03')} currentTap={currentTap} />
            <TabCell label="통계관리 04" onClick={() => onTapChange('통계관리 04')} currentTap={currentTap} />
            <TabCell label="통계관리 05" onClick={() => onTapChange('통계관리 05')} currentTap={currentTap} />
            <TabCell label="통계관리 06" onClick={() => onTapChange('통계관리 06')} currentTap={currentTap} />
            <TabCell label="통계관리 07" onClick={() => onTapChange('통계관리 07')} currentTap={currentTap} />
        </section>
    );
};

export default TabSection;
