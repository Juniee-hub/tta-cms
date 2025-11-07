'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetExpertsOrganMngList, useUpdateExpertsOrganMngList } from '../hooks/useExpertActivitiesQueries';
import { useInsertRejectReason } from '../../common/hooks/useCommonQueries';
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
    
    // 반려 사유 삽입
    const insertRejectReasonMutation = useInsertRejectReason();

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
        if (selectedRows.length === 0) {
            toast({
                title: '오류',
                description: '선택된 항목이 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        const isConfirmed = window.confirm('승인 하시겠습니까?');
        if (!isConfirmed) {
            return;
        }

        try {
            const updateList = selectedRows.map(id => ({
                expUnitOrgUptReqSeq: parseInt(id),
                stu: '02' // 승인
            }));

            console.log('🟢 승인 요청 데이터:', { updateList });

            const result = await updateMutation.mutateAsync({
                updateList
            });

            // 응답 메시지 확인 (200이어도 실패 메시지가 올 수 있음)
            const isSuccess = result.resultMsg?.includes('성공') || result.resultMsg?.includes('완료');
            
            toast({
                title: isSuccess ? '성공' : '실패',
                description: result.resultMsg || '승인 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setSelectedRows([]);
            }
        } catch (error) {
            console.error('승인 처리 실패:', error);
            toast({
                title: '오류',
                description: '승인 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        }
    };

    // 미승인 처리
    const onUnApprove = async () => {
        if (selectedRows.length === 0) {
            toast({
                title: '오류',
                description: '선택된 항목이 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        const isConfirmed = window.confirm('미승인 하시겠습니까?');
        if (!isConfirmed) {
            return;
        }

        try {
            const updateList = selectedRows.map(id => ({
                expUnitOrgUptReqSeq: parseInt(id),
                stu: '01' // 대기 (미승인)
            }));

            console.log('🟡 미승인 요청 데이터:', { updateList });

            const result = await updateMutation.mutateAsync({
                updateList
            });

            // 응답 메시지 확인 (200이어도 실패 메시지가 올 수 있음)
            const isSuccess = result.resultMsg?.includes('성공') || result.resultMsg?.includes('완료');
            
            toast({
                title: isSuccess ? '성공' : '실패',
                description: result.resultMsg || '미승인 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setSelectedRows([]);
            }
        } catch (error) {
            console.error('미승인 처리 실패:', error);
            toast({
                title: '오류',
                description: '미승인 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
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

        if (selectedRows.length === 0) {
            toast({
                title: '오류',
                description: '선택된 항목이 없습니다.',
                variant: 'destructive',
            });
            return;
        }

        if (selectedRows.length > 1) {
            toast({
                title: '오류',
                description: '반려는 한 번에 하나의 항목만 선택할 수 있습니다.',
                variant: 'destructive',
            });
            return;
        }

        try {
            // 1. 반려 사유 저장
            await insertRejectReasonMutation.mutateAsync({
                targetTable: 'TBL_EXP_UNIT_ORG_UPT_REQ',
                targetKey: selectedRows[0],
                rejectReason: rejectReason,
                stuBefore: '01', // 대기
                stuAfter: '03', // 반려
            });

            // 2. 상태 업데이트
            const updateList = [{
                expUnitOrgUptReqSeq: parseInt(selectedRows[0]),
                stu: '03' // 반려
            }];

            const result = await updateMutation.mutateAsync({
                updateList
            });

            // 응답 메시지 확인 (200이어도 실패 메시지가 올 수 있음)
            const isSuccess = result.resultMsg?.includes('성공') || result.resultMsg?.includes('완료');

            toast({
                title: isSuccess ? '성공' : '실패',
                description: result.resultMsg || '반려 처리가 완료되었습니다.',
                variant: isSuccess ? 'default' : 'destructive',
            });

            if (isSuccess) {
                setIsModalOpen(false);
                setSelectedRows([]);
                setRejectReason('');
            }
        } catch (error) {
            console.error('반려 처리 실패:', error);
            toast({
                title: '오류',
                description: '반려 처리 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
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

export default ExpertOrg;
