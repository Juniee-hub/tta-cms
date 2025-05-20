import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/new-cms/Dropdown';
import { ChevronDownIcon } from '@radix-ui/react-icons';
import { CiSearch } from 'react-icons/ci';
import { useState, useMemo } from 'react';

interface Props {
    label: string;
    items: string[];
    width?: string;
    currentValue: string;
    onChangeValue: (value: string) => void;
}

const SearchDropdown = ({ label, items, currentValue, onChangeValue, width }: Props) => {
    const [searchValue, setSearchValue] = useState('');

    const filteredItems = useMemo(() => {
        return items.filter((item) => item.toLowerCase().includes(searchValue.toLowerCase()));
    }, [items, searchValue]);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className={`${
                    width ? width : 'flex-[1_0_0]'
                } flex items-center justify-between self-stretch rounded-[5px] border border-[#CDD1D9] bg-white px-5 text-[15px] font-medium text-[#1E2124] focus:text-[#1E2124] focus:outline-none focus:ring-0`}
            >
                {label}
                <ChevronDownIcon className="ml-2 h-5 w-5 text-black" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="max-h-[245px] min-w-[var(--radix-dropdown-menu-trigger-width)] overflow-y-auto bg-white">
                <div className="flex justify-between">
                    <input
                        type="text"
                        className="h-[40px] w-[110px] pl-2 text-xs focus:bg-transparent focus:outline-none focus:ring-0"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        placeholder="검색어를 입력하세요."
                    />
                    <CiSearch className="h-8 w-8 text-[#CDD7E1]" />
                </div>
                {filteredItems.map((item) => (
                    <DropdownMenuItem
                        key={item}
                        className={`${item === label || item === currentValue ? 'bg-[#ECF2FE]' : ''} cursor-pointer`}
                        onClick={() => {
                            onChangeValue(item);
                            setSearchValue('');
                        }}
                    >
                        {item}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default SearchDropdown;
