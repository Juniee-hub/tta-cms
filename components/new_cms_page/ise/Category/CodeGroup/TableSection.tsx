'use client';

import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import TableEmpty from '@/components/TableEmpty';
import BottomSection from './BottomSection';
import { ISE } from '@/constants/routes';
import { useGetCodeGroupList } from '../hooks';
import { GetCodeGroupListParams } from '../api/codeManagement';

interface Props {
    page?: number;
    size?: number;
    searchValue?: string;
    sort?: string;
    onPageChange: (page: number) => void;
}

const columns = [
    { key: 'no', label: 'No', width: 'w-[100px]' },
    { key: 'codeGrpSeq', label: '코드번호', width: 'flex-[1_0_0]' },
    { key: 'codeGrpNm', label: '코드 그룹명', width: 'flex-[1_0_0]' },
    { key: 'useYn', label: '사용여부', width: 'flex-[1_0_0]' },
    { key: 'regDd', label: '등록일', width: 'flex-[1_0_0]' },
];

const TableSection = ({ page = 0, size = 20, searchValue, sort, onPageChange }: Props) => {
    const params: GetCodeGroupListParams = {
        page,
        size,
        ...(searchValue && { searchValue }),
        ...(sort && { sort }),
    };

    const { data: codeGroupData, isLoading, error } = useGetCodeGroupList(params);

    const totalCount = codeGroupData?.totalElements ?? 0;
    const codeGroups = codeGroupData?.content ?? [];

    // 테이블 데이터 변환
    const tableData = codeGroups.map((item, index) => ({
        ...item,
        no: (page * size) + index + 1, // 페이지 기반 순번
        useYn: item.useYn === 'Y' ? '사용' : '미사용',
        regDd: item.regDd ? item.regDd.replace('T', ' ').substring(0, 19) : '-',
    }));

    // BottomSection을 위해 부모에게 데이터 전달
    const renderCount = codeGroupData?.numberOfElements ?? 0;
    const totalPages = codeGroupData?.totalPages ?? 0;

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
        <>
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex items-end justify-between self-stretch text-[15px]">
                    <h3 className="font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                    </h3>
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
                            tableData.map((data) => (
                                <TableRowCell
                                    key={data.codeGrpSeq}
                                    data={data}
                                    columns={columns}
                                    redirectUrl={`${ISE.CATEGORY.CODE_GROUP}/${data.codeGrpSeq}`}
                                />
                            ))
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
            <BottomSection
                totalCount={totalCount}
                totalPages={totalPages}
                currentPage={page}
                onPageChange={onPageChange}
                renderCount={renderCount}
            />
        </>
    );
};

export default TableSection;
