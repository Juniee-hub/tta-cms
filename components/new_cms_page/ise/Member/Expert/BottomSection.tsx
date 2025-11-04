import { useState } from 'react';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { SearchType } from '.';
import { useDownExcelCMSExpertList } from '../hooks/useMemberQueries';
import { message } from 'antd';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    id?: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    searchState: SearchType;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows, searchState }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [messageApi, contextHolder] = message.useMessage();
    const isSingleSelect = selectedRows.length === 1;
    const excelDownloadMutation = useDownExcelCMSExpertList();

    const onConfirm = (message: string, callback?: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            return callback?.();
        }

        return;
    };

    // 엑셀 다운로드 (사용하지 않음 - TableSection에서 처리)
    // const handleExcelDownload = async () => {
    //     try {
    //         messageApi.loading({ content: '엑셀 다운로드 중...', key: 'excel', duration: 0 });
            
    //         const params: any = {
    //             sortColumn: 'NM',
    //             sortOrder: 'DESC',
    //         };
            
    //         if (searchState.searchValue) {
    //             params.searchValue = searchState.searchValue;
    //             params.searchCode = '01';
    //         }

    //         await excelDownloadMutation.mutateAsync(params);
    //         messageApi.success({ content: '다운로드가 완료되었습니다.', key: 'excel', duration: 2 });
    //     } catch (error) {
    //         messageApi.error({ content: '다운로드 중 오류가 발생했습니다.', key: 'excel', duration: 2 });
    //         console.error(error);
    //     }
    // };

    const actions = {
        onApprove: () => {
            if (isSingleSelect) {
                return onConfirm('승인하시겠습니까? Y/N', () => {
                    // TODO: 실제 승인 API 호출
                    messageApi.success('승인되었습니다.');
                    setSelectedRows([]);
                });
            } else if (selectedRows.length === 0) {
                messageApi.warning('승인할 데이터를 선택해주세요.');
            } else {
                messageApi.warning('한 건만 선택해주세요.');
            }
        },
        onReject: () => {
            if (isSingleSelect) {
                return setIsRejectModalOpen(true);
            } else if (selectedRows.length === 0) {
                messageApi.warning('반려할 데이터를 선택해주세요.');
            } else {
                messageApi.warning('한 건만 선택해주세요.');
            }
        },
        onSave: (reason: string) => {
            if (!reason.trim()) {
                messageApi.warning('반려 사유를 입력해주세요.');
                return;
            }

            // TODO: 실제 반려 API 호출
            onConfirm('저장 하시겠습니까?', () => {
                messageApi.success('반려되었습니다.');
                setIsRejectModalOpen(false);
                setSelectedRows([]);
            });
        },
    };

    return (
        <section className="mt-[34px] flex justify-between self-stretch">
            {contextHolder}
            <div className="w-96" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-[10px]">
                <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={actions.onReject}>
                    반려
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onApprove}>
                    승인
                </Button>
            </div>
            <ReasonInputModal isOpen={isRejectModalOpen} onClose={() => setIsRejectModalOpen(false)} onSave={actions.onSave} />
        </section>
    );
};

export default BottomSection;
