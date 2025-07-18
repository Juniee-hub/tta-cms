import Button from '@/components/ui/new-cms/Button';
import { TapType } from '.';

interface Props {
    currentTap: TapType;
    onTapChange: (tap: TapType) => void;
    hasAllTap?: boolean;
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

const TabSection = ({ currentTap, onTapChange, hasAllTap = false }: Props) => {
    return (
        <section className="mt-4 flex items-center justify-start self-stretch border-b">
            <TabCell label="일별" onClick={() => onTapChange('일별')} currentTap={currentTap} />
            <TabCell label="주별" onClick={() => onTapChange('주별')} currentTap={currentTap} />
            <TabCell label="월별" onClick={() => onTapChange('월별')} currentTap={currentTap} />
            <TabCell label="연별" onClick={() => onTapChange('연별')} currentTap={currentTap} />
            {hasAllTap && <TabCell label="전체" onClick={() => onTapChange('전체')} currentTap={currentTap} />}
        </section>
    );
};

export default TabSection;
