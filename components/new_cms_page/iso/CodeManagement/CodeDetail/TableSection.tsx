'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import { ISO } from '@/constants/routes';
import { CodeListItem } from '../api';

interface Props {
    codeList: CodeListItem[];
    groupCodeMap: Record<string, string>; // categoryCode -> groupName 매핑
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    isLoading?: boolean;
}

const TableSection = ({ codeList, groupCodeMap, totalCount, selectedRows, handleRowSelect, setSelectedRows, isLoading }: Props) => {
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[60px]' },
        { key: 'no', label: 'No', width: 'w-[100px]' },
        { key: 'categoryCode', label: '코드그룹명', width: 'flex-[1_0_0]', className: 'text-[#0B50D0] underline cursor-pointer' },
        { key: 'dataName', label: '코드상세명', width: 'flex-[1_0_0]', className: 'text-[#0B50D0] underline cursor-pointer' },
        { key: 'useYn', label: '사용여부', width: 'w-[180px]' },
        { key: 'regDate', label: '등록일', width: 'w-[500px]' },
    ];
    const router = useRouter();

    const [isAllSelected, setIsAllSelected] = useState(false);
    const allRowIds = codeList.map((data) => data.no.toString());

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
        if (key === 'categoryCode') {
            // id(no)로 원본 데이터를 찾아서 categoryCode를 가져옴
            const item = codeList.find((code) => code.no === Number(id));
            const categoryCode = item?.categoryCode;
            if (categoryCode) {
                router.push(`${ISO.CODE_MANAGEMENT.CODE_GROUP}/${categoryCode}`);
            }
        }
        if (key === 'dataName') {
            router.push(`${ISO.CODE_MANAGEMENT.CODE_DETAIL}/${id}`);
        }
    };

    // API 데이터를 테이블 형식으로 변환
    const tableData = codeList.map((item) => {
        // 등록일 포맷: YYYY-MM-DD HH:MM:SS
        const date = new Date(item.regDate);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

        // categoryCode를 groupName으로 변환 (매핑에 없으면 categoryCode 그대로 표시)
        const groupName = groupCodeMap[item.categoryCode] || item.categoryCode;

        return {
            id: item.no, // TableRowCell이 data.id를 사용하므로 추가
            no: item.no,
            categoryCode: groupName, // groupName으로 변환해서 표시
            dataName: item.dataName,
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
                                onClick={onCellClick}
                                isUnClickable
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
