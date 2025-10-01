'use client';

import { useState } from 'react';
import Image from 'next/image';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import NewCmsIconSecret from '@/components/icon/new_cms/icon-secret';
import NewCmsIconAlarm from '@/components/icon/new_cms/icon-alarm';
import { ISE } from '@/constants/routes';

const baseMockData = {
    id: '00',
    title: '제목',
    isSecret: false,
    isNotice: false,
    file: '첨부파일.dpt',
    writer: '작성자',
    registerDate: 'YYYY-MM-DD',
    isVisible: '노출',
    viewCount: 'n회',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `00${i}`,
    isSecret: i === 0 ? true : false,
    isNotice: i === 1 ? true : false,
    isVisible: i === 0 ? '노출' : '미노출',
}));

interface Props {
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'title', label: '제목', width: 'flex-[1_0_0]' },
    { key: 'file', label: '첨부파일', width: 'flex-[1_0_0]' },
    { key: 'writer', label: '작성자', width: 'flex-[1_0_0]' },
    { key: 'registerDate', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'isVisible', label: '노출', width: 'w-[120px]' },
    { key: 'viewCount', label: '조회수', width: 'w-[120px]' },
];

const TableSection = ({ totalCount, selectedRows, handleRowSelect, setSelectedRows }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const allRowIds = mockData.map((data) => data.id);

    const handleSelectAll = () => {
        const allRowIdsString = allRowIds.map((id) => id.toString());

        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        setSelectedRows(allRowIdsString);
        setIsAllSelected(true);
        return;
    };

    const customVariantHandler = (key: string, data: any, isSelected: boolean, onSelect: (id: string | number) => void) => {
        switch (key) {
            case 'checkbox':
                return <CheckBox isSelected={isSelected} id={data.id} content="" onChange={() => onSelect?.(data.id)} type="checkbox" />;
            case 'title':
                return (
                    <p className="flex items-center justify-center gap-2 text-[15px] font-normal text-[#1e2124]">
                        {data.isSecret && <NewCmsIconSecret className="relative bottom-[2px]" />} {data.isNotice && <NewCmsIconAlarm className="relative bottom-[2px]" />} {data[key]}
                    </p>
                );
            case 'file':
                return (
                    <div className="flex justify-center gap-2">
                        <Image src="/assets/newIcon/file.svg" alt="file" width={20} height={20} className="cursor-pointer place-self-center" />
                        {data[key] && <p className="text-[15px] font-normal text-[#052561] underline">{data[key]}</p>}
                    </div>
                );
            case 'isVisible':
                return data.isVisible === '노출' ? <p className="text-[15px] font-medium text-[#0B50D0]">노출</p> : <p className="text-[15px] font-medium text-[#D65C66]">미노출</p>;
            default:
                return typeof data[key] === 'number' ? data[key].toLocaleString() : data[key];
        }
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        <CheckBox isSelected={isAllSelected} id={0} content="" onChange={handleSelectAll} className="w-full" />
                                    </TableHeaderCell>
                                );
                            }
                            return (
                                <TableHeaderCell key={column.key} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            columns={columns}
                            redirectUrl={`${ISE.BOARD.NOTICE}/${data.id}`}
                            customVariantHandler={(key) => customVariantHandler(key, data, selectedRows.includes(data.id.toString()), (id: string | number) => handleRowSelect(id.toString()))}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
