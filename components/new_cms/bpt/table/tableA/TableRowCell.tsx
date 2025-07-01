import React from 'react';

type TableRowCellType = 'text' | 'link' | 'icon';

interface Props {
    type: TableRowCellType;
    width: string;
    text?: string;
    link?: string;
    icon?: React.ReactNode;
    onClick?: () => void;
}

const TableRowCell = ({ type, width, text, link, icon, onClick }: Props) => {
    return (
        <td className={`${width} h-[44px] border-r border-[#e6e8ea] bg-white px-5 `}>
            <div className="flex items-center justify-center" onClick={onClick}>
                {type === 'text' && <p className="text-center text-[15px] font-normal leading-[10%] text-[#1e2124]"> {text}</p>}
                {type === 'link' && <a className="cursor-pointer text-center text-[13px] font-bold leading-[11.538461538461538%] text-[#0b50d0] underline"> {link}</a>}
                {type === 'icon' && <div className="items-center justify-center w-5 h-5 cursor-pointer">{icon}</div>}
            </div>
        </td>
    );
};

export default TableRowCell;
