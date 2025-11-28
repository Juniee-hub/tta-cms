'use client';

import { useState, useEffect } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import { ISE } from '@/constants/routes';
import { ResultInfo } from '../api/mentoringResult';

interface Props {
    data: ResultInfo[];
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    isLoading: boolean;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'name', label: '이름', width: 'w-[200px]' },
    { key: 'mentoringHistory', label: '멘토링 활동 내역', width: 'flex-[1_0_0]' },
    { key: 'state', label: '상태', width: 'w-[200px]' },
    { key: 'createdAt', label: '등록일', width: 'w-[345px]' },
];

const TableSection = ({ data, totalCount, selectedRows, handleRowSelect, setSelectedRows, isLoading }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);

    // 데이터 변경 감지 로그
    useEffect(() => {
        console.log('📊 [TableSection] 데이터 변경 감지:', {
            dataLength: data.length,
            data: data.map(item => ({
                mtrgResultSeq: item.mtrgResultSeq,
                nm: item.nm,
                stu: item.stu,
            })),
        });
    }, [data]);

    // 상태 코드를 한글로 변환
    const getStateLabel = (stu?: string) => {
        if (!stu) {
            return '-';
        }

        switch (stu) {
            case '01':
                return '미선정';
            case '02':
                return '선정';
            case '03':
                return '반려';
            default:
                return stu;
        }
    };

    // 날짜 포맷팅 (ISO 8601 -> YYYY-MM-DD)
    const formatDate = (dateString?: string) => {
        if (!dateString) return '-';
        try {
            const date = new Date(dateString);
            return date.toISOString().split('T')[0];
        } catch {
            return '-';
        }
    };

    // 테이블 데이터 변환
    const tableData = data.map((result, index) => ({
        id: result.mtrgResultSeq.toString(),
        no: index + 1,
        name: result.nm || '-',
        mentoringHistory: result.mtrgActBdwn || '-',
        state: getStateLabel(result.stu),
        createdAt: formatDate(result.regDd),
    }));

    const allRowIds = tableData.map((item) => item.id);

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

    // 선택 상태 동기화
    useEffect(() => {
        if (allRowIds.length === 0) {
            setIsAllSelected(false);
            return;
        }
        const allSelected = allRowIds.every((id) => selectedRows.includes(id));
        setIsAllSelected(allSelected);
    }, [selectedRows, allRowIds]);

    const handleExcelDownload = () => {
        // TODO: 엑셀 다운로드 API 연결
        alert('엑셀 다운로드 기능은 추후 구현 예정입니다.');
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button
                        leftIcon={<NewCmsIconExcel />}
                        width="w-[133px]"
                        fontWeight="bold"
                        onClick={handleExcelDownload}
                    >
                        엑셀 저장
                    </Button>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        <CheckBox
                                            isSelected={isAllSelected}
                                            id={0}
                                            content=""
                                            onChange={handleSelectAll}
                                            className="w-full"
                                            disabled={tableData.length === 0}
                                        />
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
                            <td colSpan={columns.length} className="py-8 text-center text-[15px] text-[#6D7882]">
                                로딩 중...
                            </td>
                        </tr>
                    ) : tableData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="py-8 text-center text-[15px] text-[#6D7882]">
                                검색 결과가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        tableData.map((item) => (
                            <TableRowCell
                                key={item.id}
                                data={item}
                                columns={columns}
                                isSelected={selectedRows.includes(item.id)}
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                redirectUrl={`${ISE.MENTORING.RESULT}/${item.id}`}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
