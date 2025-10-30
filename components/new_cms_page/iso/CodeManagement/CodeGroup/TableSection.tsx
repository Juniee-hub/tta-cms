'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import { ISO } from '@/constants/routes';
import { GroupCodeItem } from '../api';

interface Props {
    groupCodeList: GroupCodeItem[];
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    isLoading?: boolean;
}

const TableSection = ({ groupCodeList, totalCount, selectedRows, handleRowSelect, setSelectedRows, isLoading }: Props) => {
    const router = useRouter();
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[60px]' },
        { key: 'no', label: 'No', width: 'w-[100px]' },
        { key: 'groupName', label: '코드그룹명', width: 'flex-[1_0_0]', className: 'text-[#0B50D0] underline cursor-pointer' },
        { key: 'useYn', label: '사용여부', width: 'w-[180px]' },
        { key: 'regDate', label: '등록일', width: 'w-[500px]' },
    ];

    const [isAllSelected, setIsAllSelected] = useState(false);
    const allRowIds = groupCodeList.map((data) => data.groupCode);

    useEffect(() => {
        // 모든 행이 선택되었는지 확인
        if (allRowIds.length > 0 && allRowIds.every((id) => selectedRows.includes(id))) {
            setIsAllSelected(true);
        } else {
            setIsAllSelected(false);
        }
    }, [selectedRows, allRowIds]);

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

    const onCellClick = (id?: string | number, key?: string) => {
        if (key === 'groupName') {
            router.push(`${ISO.CODE_MANAGEMENT.CODE_GROUP}/${id}`);
        }
    };

    // API 데이터를 테이블 형식으로 변환
    const tableData = groupCodeList.map((item, index) => {
        // 등록일 포맷: YYYY-MM-DD HH:MM:SS
        const date = new Date(item.regDate);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

        return {
            id: item.groupCode, // 클릭/선택을 위한 고유 ID
            no: index + 1, // 순번 (1, 2, 3, ...)
            groupCode: item.groupCode, // 실제 groupCode (숨김 또는 내부 사용)
            groupName: item.groupName,
            useYn: item.useYn === 'Y' ? '사용' : '미사용',
            regDate: formattedDate,
        };
    });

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
                            <td colSpan={columns.length} className="h-32 text-center text-[#6D7882]">
                                로딩 중...
                            </td>
                        </tr>
                    ) : tableData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-32 text-center text-[#6D7882]">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        tableData.map((data) => (
                            <TableRowCell
                                key={data.id}
                                data={data}
                                columns={columns}
                                isSelected={selectedRows.includes(data.id.toString())}
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                isUnClickable
                                onClick={onCellClick}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
