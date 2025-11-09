import Button from '@/components/ui/new-cms/Button';

interface Props {
    currentTap: string;
    onTapChange: (tap: string) => void;
    tabs: string[];
}

interface TabCellProps {
    label: string;
    currentTap: string;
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

const TabSection = ({ currentTap, onTapChange, tabs }: Props) => {
    if (tabs.length === 0) {
        return null;
    }

    return (
        <section className="flex items-center justify-start self-stretch">
            {tabs.map((label) => (
                <TabCell key={label} label={label} onClick={() => onTapChange(label)} currentTap={currentTap} />
            ))}
        </section>
    );
};

export default TabSection;
