'use client';

import { useState, useEffect } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import { ISE } from '@/constants/routes';
import { ApplyInfo } from '../api/mentoringApply';
import { SearchType } from './index';
import { useDownExcelApplyList } from '../hooks';

interface Props {
    data: ApplyInfo[];
    isLoading: boolean;
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    searchState: SearchType;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'category', label: '대분류', width: 'flex-[1_0_0]' },
    { key: 'subCategory', label: '소분류', width: 'flex-[1_0_0]' },
    { key: 'targetStandardizationOrg', label: '목표 표준화기구', width: 'w-[200px]' },
    { key: 'custom', label: '구분', width: 'w-[200px]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'mentor', label: '멘토명', width: 'flex-[1_0_0]' },
    { key: 'state', label: '상태', width: 'flex-[1_0_0]' },
    { key: 'approvalDate', label: '승인일', width: 'flex-[1_0_0]' },
];

const TableSection = ({ data, isLoading, totalCount, selectedRows, handleRowSelect, setSelectedRows, searchState }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const downExcelMutation = useDownExcelApplyList();

    const allRowIds = data.map((item) => item.mtrgReqSeq.toString());

    useEffect(() => {
        setIsAllSelected(allRowIds.length > 0 && allRowIds.every((id) => selectedRows.includes(id)));
    }, [selectedRows, allRowIds]);

    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        setSelectedRows(allRowIds);
        setIsAllSelected(true);
    };

    const handleExcelDownload = async () => {
        try {
            await downExcelMutation.mutateAsync({
                searchCond: searchState.searchCond,
                searchText: searchState.searchText,
                searchGrp: searchState.searchGrp,
                searchCd: searchState.searchCd,
                orderColumn: searchState.orderColumn,
                orderDirection: searchState.orderDirection,
                searchStndOrg: searchState.searchStndOrg,
            });
        } catch (error) {
            console.error('엑셀 다운로드 실패:', error);
            alert('엑셀 다운로드에 실패했습니다.');
        }
    };

    // API 데이터를 테이블 형식으로 변환
    const tableData = data.map((item) => ({
        id: item.mtrgReqSeq.toString(),
        category: item.actarea || '-',
        subCategory: item.detArea || '-',
        targetStandardizationOrg: item.stndOrg || '-', // stndOrg 필드 사용
        type: item.mtrglv || '-',
        name: item.nm || '-',
        mentor: item.wish || '-', // wish 필드 - 멘토명
        state: item.stu || '-',
        approvalDate: item.reqDd ? new Date(item.reqDd).toLocaleDateString('ko-KR') : '-', // reqDd - 승인일
    }));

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
                        disabled={downExcelMutation.isPending}
                    >
                        {downExcelMutation.isPending ? '다운로드 중...' : '엑셀 저장'}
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
                            <td colSpan={columns.length} className="h-[300px] text-center">
                                로딩 중...
                            </td>
                        </tr>
                    ) : tableData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-[300px] text-center">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        tableData.map((item) => {
                            const [typeEmphasize, ...type] = item.type.split(' ');
                            return (
                                <TableRowCell
                                    key={item.id}
                                    data={item}
                                    columns={columns}
                                    isSelected={selectedRows.includes(item.id)}
                                    onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                    redirectUrl={`${ISE.MENTORING.APPLY}/${item.id}`}
                                >
                                    <p>
                                        <span className="text-[#0B50D0]">{typeEmphasize}</span> {type.join(' ')}
                                    </p>
                                </TableRowCell>
                            );
                        })
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
