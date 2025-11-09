'use client';

import { useEffect, useMemo, useState } from 'react';
import { closestCenter, DndContext, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import ExcelIcon from '@/components/icon/new_cms/icon-excel';
import TableEmpty from '@/components/TableEmpty';
import { useGetStandardOrgList, useDownExcelStandardOrgList } from '../hooks';
import { GetStandardOrgListParams, StandardOrg } from '../api/codeManagement';

interface Props {
    page?: number;
    filters: {
        searchValue: string;
        sortCount: string;
        sortOption: '내림차순' | '오름차순';
        startDate: string | null;
        endDate: string | null;
    };
    onClickEdit: (org: StandardOrg) => void;
    onOrderChange: (sortedOrgs: StandardOrg[], originalOrgs: StandardOrg[]) => void;
    externalSortedOrgs?: StandardOrg[];
    onMetaChange?: (meta: { totalCount: number; totalPages: number; currentPage: number }) => void;
}

const columns = [
    { key: 'no', label: 'No', width: 'w-[80px]' },
    { key: 'stndOrgText', label: '표준화 기구', width: 'flex-[1_0_0]' },
    { key: 'orgNm', label: '기구명', width: 'flex-[1.5_0_0]' },
    { key: 'regDd', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'action', label: 'Action', width: 'flex-[1_0_0]' },
    { key: 'dragId', label: '순서', width: 'w-[150px]' },
];

const MAX_FETCH_SIZE = 1000;

const parseDateInput = (value?: string | null) => {
    if (!value) return null;
    const normalized = value.replace(/\./g, '-');
    const date = new Date(`${normalized}T00:00:00`);
    return Number.isNaN(date.getTime()) ? null : date;
};

const normalizeRegDate = (value?: string | null) => {
    if (!value) return null;
    const normalized = value.replace(' ', 'T');
    const date = new Date(normalized);
    return Number.isNaN(date.getTime()) ? null : date;
};

const TableSection = ({ page = 0, filters, onClickEdit, onOrderChange, externalSortedOrgs, onMetaChange }: Props) => {
    const safePage = page < 0 ? 0 : page;
    const pageSize = Number(filters.sortCount.replace('개', '')) || 20;
    const searchValue = filters.searchValue?.trim() ?? '';
    const startDate = parseDateInput(filters.startDate);
    const endDate = parseDateInput(filters.endDate);
    const endDateInclusive = endDate ? new Date(endDate.getTime() + 24 * 60 * 60 * 1000 - 1) : null;
    const sortAscending = filters.sortOption === '오름차순';
    const needsClientFilter = Boolean(searchValue || startDate || endDate);

    const requestParams: GetStandardOrgListParams = useMemo(() => {
        const params: GetStandardOrgListParams = {
            page: needsClientFilter ? 0 : safePage,
            size: needsClientFilter ? MAX_FETCH_SIZE : pageSize,
            sortDirection: sortAscending ? 'ASC' : 'DESC',
        };

        if (!needsClientFilter) {
            if (searchValue) {
                params.searchValue = searchValue;
                params.searchKeyword = 'orgNm';
            }
            if (filters.startDate) {
                params.startDate = filters.startDate.replace(/\./g, '-');
            }
            if (filters.endDate) {
                params.endDate = filters.endDate.replace(/\./g, '-');
            }
        }

        return params;
    }, [needsClientFilter, safePage, pageSize, sortAscending, searchValue, filters.startDate, filters.endDate]);

    const { data: standardOrgData, isLoading, error } = useGetStandardOrgList(requestParams);
    const { mutate: downloadExcel, isPending: isDownloading } = useDownExcelStandardOrgList();

    const baseOrgs = standardOrgData?.content ?? [];
    const totalElements = standardOrgData?.totalElements ?? 0;
    const totalPagesFromApi = standardOrgData?.totalPages ?? 1;

    const filteredOrgs = useMemo(() => {
        return baseOrgs.filter((org) => {
            const matchesSearch = !searchValue || (org.orgNm ?? '').toLowerCase().includes(searchValue.toLowerCase());

            if (!startDate && !endDate) {
                return matchesSearch;
            }

            const regDate = normalizeRegDate(org.regDd);
            if (!regDate) {
                return false;
            }

            if (startDate && regDate < startDate) {
                return false;
            }

            if (endDateInclusive && regDate > endDateInclusive) {
                return false;
            }

            return matchesSearch;
        });
    }, [baseOrgs, searchValue, startDate, endDateInclusive]);

    const sortedFilteredOrgs = useMemo(() => {
        const list = [...filteredOrgs];
        list.sort((a, b) => {
            const dateA = normalizeRegDate(a.regDd)?.getTime() ?? 0;
            const dateB = normalizeRegDate(b.regDd)?.getTime() ?? 0;

            if (dateA === dateB) {
                return (a.seq ?? 0) - (b.seq ?? 0);
            }

            return sortAscending ? dateA - dateB : dateB - dateA;
        });
        return list;
    }, [filteredOrgs, sortAscending]);

    const usingClientFilter = needsClientFilter;
    const totalCount = usingClientFilter ? sortedFilteredOrgs.length : totalElements;
    const totalPages = Math.max(1, usingClientFilter ? Math.ceil(totalCount / pageSize) : totalPagesFromApi);
    const effectivePage = Math.min(safePage, totalPages - 1);

    const pagedOrgs = useMemo(() => {
        if (usingClientFilter) {
            const startIndex = effectivePage * pageSize;
            return sortedFilteredOrgs.slice(startIndex, startIndex + pageSize);
        }
        return sortedFilteredOrgs;
    }, [usingClientFilter, sortedFilteredOrgs, effectivePage, pageSize]);

    // 순서 정렬용 state
    const [sortedOrgs, setSortedOrgs] = useState<StandardOrg[]>(pagedOrgs);

    // 데이터가 변경되면 sortedOrgs 업데이트
    useEffect(() => {
        setSortedOrgs(pagedOrgs);
        onOrderChange(pagedOrgs, pagedOrgs);
        onMetaChange?.({
            totalCount,
            totalPages,
            currentPage: effectivePage,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pagedOrgs, totalCount, totalPages, pageSize, effectivePage]);

    // 외부에서 순서가 변경되면 (리셋 등) 내부 state 업데이트
    useEffect(() => {
        if (externalSortedOrgs && externalSortedOrgs.length > 0) {
            setSortedOrgs(externalSortedOrgs);
        }
    }, [externalSortedOrgs]);

    // 표준화기구 코드 -> 텍스트 변환
    const getStndOrgText = (code: string) => {
        switch (code) {
            case '01':
                return '국제';
            case '02':
                return '사실';
            case '03':
                return '기타';
            default:
                return code;
        }
    };

    // 테이블 데이터 변환
    const tableData = sortedOrgs.map((item, index) => ({
        ...item,
        id: item.seq.toString(),
        no: (effectivePage * pageSize) + index + 1,
        stndOrgText: getStndOrgText(item.stndOrg),
        regDd: item.regDd ? item.regDd.replace('T', ' ').substring(0, 19) : '-',
    }));

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            const oldIndex = sortedOrgs.findIndex((item) => item.seq.toString() === active.id);
            const newIndex = sortedOrgs.findIndex((item) => item.seq.toString() === over?.id);
            const newSortedOrgs = arrayMove(sortedOrgs, oldIndex, newIndex);
            setSortedOrgs(newSortedOrgs);
            // 부모에게 변경된 순서 전달
            onOrderChange(newSortedOrgs, sortedOrgs);
        }
    };

    const handleExcelDownload = () => {
        downloadExcel();
    };

    if (isLoading) {
        return (
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex items-end justify-between self-stretch text-[15px]">
                    <h3 className="font-medium text-[#6D7882]">로딩중...</h3>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex items-end justify-between self-stretch text-[15px]">
                    <h3 className="font-medium text-red-500">데이터를 불러오는데 실패했습니다.</h3>
                </div>
            </section>
        );
    }

    return (
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={tableData.map((item) => item.id)} strategy={verticalListSortingStrategy}>
                <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                    <div className="flex items-end justify-between self-stretch text-[15px]">
                        <h3 className="font-medium text-[#6D7882]">
                            총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                        </h3>
                        <div className="flex gap-3">
                            <Button 
                                leftIcon={<ExcelIcon />} 
                                width="w-[140px]" 
                                fontWeight="bold"
                                onClick={handleExcelDownload}
                                disabled={isDownloading}
                            >
                                {isDownloading ? '다운로드 중...' : '엑셀 다운로드'}
                            </Button>
                        </div>
                    </div>
                    <table className="w-full table-fixed">
                        <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                            <tr>
                                {columns.map((column) => (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        {column.label}
                                    </TableHeaderCell>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {tableData.length > 0 ? (
                                tableData.map((data) => {
                                    const originalData = sortedOrgs.find(org => org.seq === data.seq);
                                    return (
                                        <TableRowCell key={data.id} data={data} columns={columns} isUnClickable>
                                            <div className="flex items-center justify-center gap-2">
                                                <Button 
                                                    width="w-[66px]" 
                                                    fontWeight="bold" 
                                                    onClick={() => originalData && onClickEdit(originalData)}
                                                >
                                                    변경
                                                </Button>
                                                <Button 
                                                    width={`${data.useYn === 'Y' ? 'w-[66px]' : 'w-[80px]'}`} 
                                                    fontWeight="bold" 
                                                    variant="navy"
                                                >
                                                    {data.useYn === 'Y' ? '사용' : '미사용'}
                                                </Button>
                                            </div>
                                        </TableRowCell>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan={columns.length}>
                                        <TableEmpty />
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </section>
            </SortableContext>
        </DndContext>
    );
};

export default TableSection;
