'use client';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import LoadingDialog from '@/components/common/form/Loading';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useInsertDownloadReason } from './hooks/useMember';
import { MemberItem } from './api/member';

interface Props {
    listData: MemberItem[];
    totalCount: number;
    isLoading: boolean;
}

const columns = [
    { key: 'no', label: 'No', width: 'w-[80px]' },
    { key: 'id', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'name', label: '위원명', width: 'flex-[1_0_0]' },
    { key: 'contact', label: '연락처', width: 'flex-[1_0_0]' },
    { key: 'repEmail', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'departmentKor', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'jobPosition', label: '직위', width: 'flex-[1_0_0]' },
    { key: 'cmtNameArr', label: '위원회구분', width: 'flex-[1_0_0]' },
    { key: 'teamFieldName', label: '소속위원회', width: 'flex-[1_0_0]' },
    { key: 'useAt', label: '상태', width: 'flex-[1_0_0]' },
];

const TableSection = ({ listData, totalCount, isLoading }: Props) => {
    const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
    const path = usePathname();

    const { mutate: insertDownloadReason, isPending } = useInsertDownloadReason();

    // Excel 다운로드 함수
    const downloadExcel = () => {
        const headers = columns.map((col) => col.label);
        const rows = listData.map((item: any) => columns.map((col) => item[col.key] || ''));

        const csvContent = [
            headers.join(','), 
            ...rows.map((row: any[]) => row.map((cell) => `"${cell}"`).join(','))
        ].join('\n');

        // UTF-8 BOM 추가 (Excel에서 한글 깨짐 방지)
        const BOM = '\uFEFF';
        const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `회원목록_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    // 다운로드 처리
    const handleDownloadWithReason = (reason: string) => {
        if (!reason.trim()) {
            alert('다운로드 사유를 입력해주세요.');
            return;
        }

        insertDownloadReason(
            { reason },
            {
                onSuccess: () => {
                    downloadExcel();
                    setIsDownloadModalOpen(false);
                },
                onError: (error) => {
                    console.error('다운로드 사유 저장 실패:', error);
                    alert('다운로드 사유 저장에 실패했습니다.');
                },
            }
        );
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    leftIcon={<NewCmsIconExcel />} 
                    onClick={() => setIsDownloadModalOpen(true)} 
                    disabled={isPending || listData.length === 0}
                >
                    {isPending ? '처리중...' : '엑셀 저장'}
                </Button>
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
                    {listData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                검색 결과가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        listData.map((data) => (
                            <TableRowCell 
                                key={data.no} 
                                data={data} 
                                columns={columns} 
                                redirectUrl={`${path}/${data.no}?state=${data.useAt}`} 
                            />
                        ))
                    )}
                </tbody>
            </table>

            <ReasonInputModal 
                type="download" 
                isOpen={isDownloadModalOpen} 
                onClose={() => setIsDownloadModalOpen(false)} 
                onSave={handleDownloadWithReason} 
            />
        </section>
    );
};

export default TableSection;