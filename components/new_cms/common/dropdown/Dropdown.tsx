import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/new-cms/Dropdown';
import { ChevronDownIcon } from '@radix-ui/react-icons';
import { cn } from '@/lib/utils';

interface Props {
    label: string;
    items: string[] | number[];
    currentValue: string;
    onChangeValue: (value: string) => void;
    width?: string;
    className?: string;
}

const Dropdown = ({ label, items, currentValue, onChangeValue, width, className }: Props) => {
    const displayValue = currentValue?.toString().trim() !== '' ? currentValue : '';
    const showLabel = label && label !== displayValue;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className={`${className ?? ''} ${width ? width : 'flex-[1_0_0]'} flex items-center justify-between self-stretch rounded-[5px] border border-[#CDD1D9] bg-white px-5 text-[15px] font-medium text-[#1E2124] focus:text-[#1E2124] focus:outline-none focus:ring-0`.trim()}
            >
                <span className="truncate text-left">
                    {showLabel ? `${label}: ` : ''}
                    {displayValue || label}
                </span>
                <ChevronDownIcon className="ml-2 size-5 flex-shrink-0 text-black" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="max-h-[245px] min-w-[var(--radix-dropdown-menu-trigger-width)] overflow-y-auto bg-white">
                {items.map((item) => {
                    const isLineBreak = item?.toString().includes('\n');
                    return (
                        <DropdownMenuItem
                            key={item}
                            className={cn(
                                isLineBreak ? 'whitespace-pre-line break-keep' : 'whitespace-nowrap',
                                `${item === currentValue ? 'bg-[#ECF2FE]' : ''} cursor-pointer`
                            )}
                            onClick={() => onChangeValue(item)}
                        >
                            {item}
                        </DropdownMenuItem>
                    );
                })}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default Dropdown;
