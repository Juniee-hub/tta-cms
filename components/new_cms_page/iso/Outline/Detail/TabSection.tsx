import Button from '@/components/ui/new-cms/Button';
import { TapType } from '..';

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
            <TabCell label="JTC1" onClick={() => onTapChange('JTC1')} currentTap={currentTap} />
            <TabCell label="ISO" onClick={() => onTapChange('ISO')} currentTap={currentTap} />
            <TabCell label="IEC" onClick={() => onTapChange('IEC')} currentTap={currentTap} />
        </section>
    );
};

export default TabSection;
