import React from 'react';
import { cn } from '@/lib/utils';

interface Props {
    children: React.ReactNode;
    className?: string;
}

const SearchContainer = ({ children, className }: Props) => {
    return (
        <section className={cn(className, 'mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]')}>
            <div className="flex  w-full flex-col  gap-[10px]">
                <div className="flex h-11  items-center  gap-[20px]">{children}</div>
            </div>
        </section>
    );
};

export const SearchInnerContainer = ({ children }: Props) => {
    return <div className="flex h-[44px] items-center gap-2.5">{children}</div>;
};

export const SearchBar = () => {
    return <span className="h-[34px] w-[1px] bg-[#d9d9d9]"></span>;
};

export default SearchContainer;
