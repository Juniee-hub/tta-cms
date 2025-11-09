'use client';

import { useState } from 'react';
import Image from 'next/image';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import NewCmsIconSecret from '@/components/icon/new_cms/icon-secret';
import NewCmsIconAlarm from '@/components/icon/new_cms/icon-alarm';
import { ISE } from '@/constants/routes';
import { BoardItem } from '../api/board';

interface Props {
    totalCount: number;
    boardList: BoardItem[];
    isLoading: boolean;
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

const TableSection = ({ totalCount, boardList, isLoading, selectedRows, handleRowSelect, setSelectedRows }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const allRowIds = boardList.map((data) => data.boardId.toString());

    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        setSelectedRows(allRowIds);
        setIsAllSelected(true);
        return;
    };

    // API 데이터를 테이블에 맞게 변환
    const transformedData = boardList.map((item) => ({
        id: item.boardId.toString(),
        title: item.title,
        isSecret: item.secretFlag === 'Y',
        isNotice: false, // pinnedFlag는 API 응답에 없지만 필요시 추가
        file: item.hasFile === 'Y' ? item.fileName || '첨부파일' : '',
        writer: item.creator,
        registerDate: new Date(item.createdDate).toLocaleDateString('ko-KR'),
        isVisible: item.potShowFlag === 'Y' ? '노출' : item.potShowFlag === 'N' ? '미노출' : '미노출',
        viewCount: `${item.viewCount}회`,
        boardId: item.boardId,
    }));

    const customVariantHandler = (key: string, data: any, isSelected: boolean, onSelect: (id: string | number) => void) => {
        switch (key) {
            case 'checkbox':
                return <CheckBox isSelected={isSelected} id={data.id} content="" onChange={() => onSelect?.(data.id)} type="checkbox" />;
            case 'title':
                return (
                    <p className="flex items-center justify-center gap-2 text-[15px] font-normal text-[#1e2124]">
                        {data.isSecret && <NewCmsIconSecret className="relative bottom-[2px]" />} 
                        {data.isNotice && <NewCmsIconAlarm className="relative bottom-[2px]" />} 
                        {data[key]}
                    </p>
                );
            case 'file':
                return (
                    <div className="flex justify-center gap-2">
                        {data[key] && (
                            <>
                                <Image src="/cms/assets/newIcon/file.svg" alt="file" width={20} height={20} className="cursor-pointer place-self-center" />
                                <p className="text-[15px] font-normal text-[#052561] underline">{data[key]}</p>
                            </>
                        )}
                    </div>
                );
            case 'isVisible':
                return data.isVisible === '노출' ? 
                    <p className="text-[15px] font-medium text-[#0B50D0]">노출</p> : 
                    <p className="text-[15px] font-medium text-[#D65C66]">미노출</p>;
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
                    {isLoading ? (
                        <tr>
                            <td colSpan={columns.length} className="py-10 text-center text-[15px] text-[#6D7882]">
                                데이터를 불러오는 중...
                            </td>
                        </tr>
                    ) : transformedData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="py-10 text-center text-[15px] text-[#6D7882]">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        transformedData.map((data) => (
                            <TableRowCell
                                key={data.id}
                                data={data}
                                columns={columns}
                                redirectUrl={`${ISE.BOARD.NOTICE}/${data.boardId}`}
                                customVariantHandler={(key) => customVariantHandler(key, data, selectedRows.includes(data.id), (id: string | number) => handleRowSelect(id.toString()))}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
