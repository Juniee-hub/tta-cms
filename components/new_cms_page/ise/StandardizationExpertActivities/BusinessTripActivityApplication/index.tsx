'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetDemandSurveyActMngList, useUpdateDemandSurveyActMngList } from '../hooks/useAdditionalActivitiesQueries';
import { useToast } from '@/hooks/use-toast';

export interface SearchType {
    searchValue: string;
}

const BusinessTripActivityApplication = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const { toast } = useToast();

    // 출장신청 수요조사 활동 목록 조회
    const { data: listData, isLoading } = useGetDemandSurveyActMngList({
        searchText: searchState.searchValue || undefined,
        orderColumn: 'REG_DD',
        orderDirection: 'DESC',
        // dmdReshSsnSeq: 수요조사 세션 시퀀스 - 필요시 추가
        page: currentPage - 1,
        size: 20,
    });

    // 목록 수정 Mutation
    const updateMutation = useUpdateDemandSurveyActMngList();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_ACTIVITY_APPLICATION}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // 승인 처리
    const onApprove = async () => {
        try {
            await updateMutation.mutateAsync({
                updateList: selectedRows.map((id) => ({
                    stu: '02', // 승인 상태
                    interStndMetgActPlanSeq: id,
                })),
            });

            toast({
                title: '성공',
                description: '승인 처리가 완료되었습니다.',
                variant: 'default',
            });

            setSelectedRows([]);
        } catch (error) {
            console.error('승인 처리 실패:', error);
        }
    };

    // 미승인 처리
    const onUnApprove = async () => {
        try {
            await updateMutation.mutateAsync({
                updateList: selectedRows.map((id) => ({
                    stu: '01', // 미승인 상태
                    interStndMetgActPlanSeq: id,
                })),
            });

            toast({
                title: '성공',
                description: '미승인 처리가 완료되었습니다.',
                variant: 'default',
            });

            setSelectedRows([]);
        } catch (error) {
            console.error('미승인 처리 실패:', error);
        }
    };

    // 반려 처리
    const onSaveReject = async () => {
        if (!rejectReason.trim()) {
            toast({
                title: '오류',
                description: '반려 사유를 입력해주세요.',
                variant: 'destructive',
            });
            return;
        }

        try {
            await updateMutation.mutateAsync({
                updateList: selectedRows.map((id) => ({
                    stu: '03', // 반려 상태
                    interStndMetgActPlanSeq: id,
                })),
            });

            toast({
                title: '성공',
                description: '반려 처리가 완료되었습니다.',
                variant: 'default',
            });

            setIsModalOpen(false);
            setSelectedRows([]);
            setRejectReason('');
        } catch (error) {
            console.error('반려 처리 실패:', error);
        }
    };

    const onSubmit = () => {
        // 검색어 변경 시 1페이지로 이동
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_ACTIVITY_APPLICATION}?page=1`);
    };

    const totalCount = listData?.totalElements || 0;
    const totalPages = listData?.totalPages || 0;

    return (
        <>
            <Title>출장신청 수요조사 활동신청</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                data={listData?.content || []} 
                totalCount={totalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect}
                isLoading={isLoading}
                searchText={searchState.searchValue}
                dmdReshSsnSeq={undefined}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={20}
                totalCount={totalPages}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsModalOpen={setIsModalOpen}
                onApprove={onApprove}
                onUnApprove={onUnApprove}
            />
            <ReasonInputModal 
                isOpen={isModalOpen} 
                onClose={() => {
                    setIsModalOpen(false);
                    setRejectReason('');
                }} 
                onSave={onSaveReject}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </>
    );
};

export default BusinessTripActivityApplication;
