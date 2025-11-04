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
import { useGetExpertsOrganMngList, useUpdateExpertsOrganMngList } from '../hooks/useExpertActivitiesQueries';
import { useToast } from '@/hooks/use-toast';

export interface SearchType {
    searchValue: string;
}

const ExpertOrg = () => {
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

    // 전문가소속기관 목록 조회 (page는 0-based)
    const { data: listData, isLoading } = useGetExpertsOrganMngList({
        page: currentPage - 1,
        size: 20,
    });

    // 전문가소속기관 목록 수정
    const updateMutation = useUpdateExpertsOrganMngList();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.EXPERT_ORG}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // 승인 처리
    const onApprove = async () => {
        try {
            // TODO: 실제로는 승인 API를 호출해야 합니다
            await updateMutation.mutateAsync({
                updateList: selectedRows.join(','),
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
            // TODO: 실제로는 미승인 API를 호출해야 합니다
            await updateMutation.mutateAsync({
                updateList: selectedRows.join(','),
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
    const onSaveReject = async (reason: string) => {
        if (!reason.trim()) {
            toast({
                title: '오류',
                description: '반려 사유를 입력해주세요.',
                variant: 'destructive',
            });
            return;
        }

        try {
            // TODO: 실제로는 반려 API를 호출하고 reason도 함께 전송해야 합니다
            await updateMutation.mutateAsync({
                updateList: selectedRows.join(','),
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

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    const totalCount = listData?.totalElements || 0;
    const totalPages = listData?.totalPages || 0;

    return (
        <>
            <Title>전문가 소속기관 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                data={listData?.content || []} 
                totalCount={totalCount} 
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect}
                isLoading={isLoading}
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
            <ModalLayout title="전문가 소속기관 관리" isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <ReasonInputModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={onSaveReject} />
            </ModalLayout>
        </>
    );
};

export default ExpertOrg;
