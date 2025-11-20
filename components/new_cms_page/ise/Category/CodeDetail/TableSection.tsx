'use client';

import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import TableEmpty from '@/components/TableEmpty';
import Button from '@/components/ui/new-cms/Button';
import ExcelIcon from '@/components/icon/new_cms/icon-excel';
import BottomSection from './BottomSection';
import { useGetCodeList, useUpdateCode, useDownExcelCodeList } from '../hooks';
import { GetCodeListParams } from '../api/codeManagement';

interface Props {
    page?: number;
    size?: number;
    searchValue?: string;
    onPageChange: (page: number) => void;
    onClickEdit: (cdSeq: number) => void;
    onClickCreate: () => void;
}

const columns = [
    { key: 'no', label: 'No', width: 'w-[100px]' },
    { key: 'cd', label: '코드', width: 'flex-[1_0_0]' },
    { key: 'codeGrpNm', label: '코드 그룹명', width: 'flex-[1_0_0]' },
    { key: 'cdNm', label: '코드명', width: 'flex-[1_0_0]' },
    { key: 'regDd', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'action', label: 'Action', width: 'flex-[1_0_0]' },
];

const TableSection = ({ page = 0, size = 20, searchValue, onPageChange, onClickEdit, onClickCreate }: Props) => {
    const params: GetCodeListParams = {
        page,
        size,
        ...(searchValue && { searchValue }),
    };

    const { data: codeListData, isLoading, error } = useGetCodeList(params);
    const updateMutation = useUpdateCode();
    const excelMutation = useDownExcelCodeList();

    const totalCount = codeListData?.totalElements ?? 0;
    const totalPages = codeListData?.totalPages ?? 0;
    const renderCount = codeListData?.numberOfElements ?? 0;
    const codes = codeListData?.content ?? [];

    // 테이블 데이터 변환
    const tableData = codes.map((item, index) => ({
        ...item,
        id: item.cdSeq, // TableRowCell에서 필요한 id 필드
        no: (page * size) + index + 1,
        codeGrpNm: item.codeGrpNm || '-',
        regDd: item.regDd ? item.regDd.replace('T', ' ').substring(0, 19) : '-',
    }));

    const onChangeState = async (cdSeq: number, currentUseYn: 'Y' | 'N', e: React.MouseEvent) => {
        e.stopPropagation();

        const newUseYn = currentUseYn === 'Y' ? 'N' : 'Y';
        const actionText = newUseYn === 'Y' ? '사용' : '미사용';

        if (!confirm(`${actionText} 상태로 변경하시겠습니까?`)) {
            return;
        }

        try {
            const code = codes.find(c => c.cdSeq === cdSeq);
            if (!code) return;

            const result = await updateMutation.mutateAsync({
                cdSeq,
                cdNm: code.cdNm,
                cd: code.cd,
                useYn: newUseYn,
            });

            // resultMsg로 실제 성공/실패 확인
            if (result.resultMsg && result.resultMsg.includes('성공')) {
                alert('변경되었습니다.');
            } else {
                alert(result.resultMsg || '변경에 실패했습니다.');
            }
        } catch (error) {
            console.error('상태 변경 실패:', error);
            alert('변경에 실패했습니다.');
        }
    };

    const handleExcelDownload = () => {
        excelMutation.mutate();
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
        <>
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex items-end justify-between self-stretch text-[15px]">
                    <h3 className="font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                    </h3>
                    <div className="flex gap-3">
                        <Button
                            leftIcon={<ExcelIcon />}
                            width="w-[120px]"
                            fontWeight="bold"
                            onClick={handleExcelDownload}
                            disabled={excelMutation.isPending}
                        >
                            {excelMutation.isPending ? '다운로드중...' : '엑셀 저장'}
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
                            tableData.map((data) => (
                                <TableRowCell key={data.cdSeq} data={data} columns={columns} isUnClickable>
                                    <div className="flex items-center justify-center gap-2">
                                        <Button
                                            width="w-[66px]"
                                            fontWeight="bold"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onClickEdit(data.cdSeq);
                                            }}
                                        >
                                            변경
                                        </Button>
                                        <Button
                                            width={`${data.useYn === 'Y' ? 'w-[66px]' : 'w-[80px]'}`}
                                            fontWeight="bold"
                                            variant="navy"
                                            onClick={(e) => onChangeState(data.cdSeq, data.useYn, e)}
                                        >
                                            {data.useYn === 'Y' ? '사용' : '미사용'}
                                        </Button>
                                    </div>
                                </TableRowCell>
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
                onClickCreate={onClickCreate}
            />
        </>
    );
};

export default TableSection;
