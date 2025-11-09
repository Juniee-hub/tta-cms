'use client';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import LoadingDialog from '@/components/common/form/Loading';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useDownloadMemberExcel } from './hooks/useMember';
import { useIsoCmsCommonApi } from '../common/api';
import { MemberItem } from './api/member';
import { SearchType } from './index';

interface Props {
    listData: MemberItem[];
    totalCount: number;
    isLoading: boolean;
    searchParams: SearchType;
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

const TableSection = ({ listData, totalCount, isLoading, searchParams }: Props) => {
    const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [downloadReason, setDownloadReason] = useState('');
    const path = usePathname();

    const { insertDownloadReason } = useIsoCmsCommonApi();
    const { mutate: downloadExcel } = useDownloadMemberExcel();

    // 다운로드 처리
    const handleDownloadWithReason = async (reason: string) => {
        if (!reason.trim()) {
            alert('다운로드 사유를 입력해주세요.');
            return;
        }

        setIsDownloading(true);

        try {
            // 1. 다운로드 사유 입력
            await insertDownloadReason({
                menu: '회원관리 > 전체회원',
                title: 'ISO 회원 리스트',
                downReason: reason,
                workCode: 'E',
            });

            console.log('✅ 다운로드 사유 입력 완료');

            // 2. 엑셀 다운로드
            downloadExcel(
                {
                    searchValue1: searchParams.searchValue1,
                    searchKeyword: searchParams.searchKeyword,
                    searchValue2: searchParams.searchValue2,
                    searchValue3: searchParams.searchValue3,
                    searchValue4: searchParams.searchValue4,
                    searchValue5: searchParams.searchValue5,
                },
                {
                    onSuccess: () => {
                        console.log('✅ 엑셀 다운로드 완료');
                        setIsDownloadModalOpen(false);
                        setDownloadReason('');
                        setIsDownloading(false);
                    },
                    onError: (error) => {
                        console.error('❌ 엑셀 다운로드 실패:', error);
                        alert('엑셀 다운로드에 실패했습니다.');
                        setIsDownloading(false);
                    },
                }
            );
        } catch (error) {
            console.error('❌ 다운로드 사유 저장 실패:', error);
            alert('다운로드 사유 저장에 실패했습니다.');
            setIsDownloading(false);
        }
    };

    const handleOpenModal = () => {
        setDownloadReason('');
        setIsDownloadModalOpen(true);
    };

    const handleCloseModal = () => {
        setDownloadReason('');
        setIsDownloadModalOpen(false);
    };

    const handleConfirmDownload = () => {
        handleDownloadWithReason(downloadReason);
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
                    onClick={handleOpenModal} 
                    disabled={isDownloading || listData.length === 0}
                >
                    {isDownloading ? '처리중...' : '엑셀 저장'}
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
                onClose={handleCloseModal} 
                onSave={handleConfirmDownload} 
                reason={downloadReason}
                onReasonChange={setDownloadReason}
            />
        </section>
    );
};

export default TableSection;