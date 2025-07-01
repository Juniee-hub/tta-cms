import React from 'react';

interface Props {
    title: string;
    children?: React.ReactNode;
}

const TableTitle = ({ title, children }: Props) => {
    return (
        <div className="flex items-end justify-between self-stretch pb-[15px] pt-[24px]">
            <p className="text-[19px] font-bold text-[#1e2124]">{title}</p>
            {children}
        </div>
    );
};

export default TableTitle;
