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
            width="w-[250px]"
            fontWeight="bold"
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
            <TabCell label="3GPP 멤버 구성 / 3GPP infographic" onClick={() => onTapChange('3GPP 멤버 구성 / 3GPP infographic')} currentTap={currentTap} />
            <TabCell label="Individual Members in 3GPP" onClick={() => onTapChange('Individual Members in 3GPP')} currentTap={currentTap} />
        </section>
    );
};

export default TabSection;
