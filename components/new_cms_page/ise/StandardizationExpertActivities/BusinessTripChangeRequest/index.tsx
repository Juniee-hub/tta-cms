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
import { useGetExpertTripChangeApplicationList as useGetTripChangeApplicationList, useUpdateExpertTripChangeApplicationList as useUpdateTripChangeApplicationList } from '../hooks';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

export interface SearchType {
    dmdReshNm: string;  // 수요조사명
    metgNm: string;     // 회의명
    metgPlac: string;   // 회의장소
    nm: string;         // 성명
}

export interface DropdownStateType {
    sortCount: string;
    sortField: string;
    sortDirection: 'ASC' | 'DESC';
    searchType: keyof SearchType;
}

const BusinessTripChangeRequest = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        dmdReshNm: '',
        metgNm: '',
        metgPlac: '',
        nm: '',
    });
    const [dropdownState, setDropdownState] = useState<DropdownStateType>({
        sortCount: '20',
        sortField: 'REG_DD',
        sortDirection: 'DESC',
        searchType: 'dmdReshNm',
    });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const router = useRouter();

    // API 호출
    const { data: tripChangeApplicationData, isLoading } = useGetTripChangeApplicationList({
        dmdReshNm: searchState.dmdReshNm || undefined,
        metgNm: searchState.metgNm || undefined,
        metgPlac: searchState.metgPlac || undefined,
        nm: searchState.nm || undefined,
        sortField: dropdownState.sortField,
        sortDirection: dropdownState.sortDirection,
        page: currentPage - 1,
        size: Number(dropdownState.sortCount),
    });

    const updateMutation = useUpdateTripChangeApplicationList();
    const insertRejectReasonMutation = useInsertRejectReason();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleDropdownChange = (key: keyof DropdownStateType, value: string) => {
        setDropdownState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_CHANGE_REQUEST}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSaveReject = async (reason: string) => {
        if (!reason.trim()) {
            alert('반려 사유를 입력해주세요.');
            return;
        }

        const isConfirmed = window.confirm('반려 하시겠습니까?');
        if (isConfirmed) {
            try {
                // 선택된 항목들의 정보 가져오기
                const selectedItems = tripChangeApplicationData?.content.filter((item) => 
                    selectedRows.includes(item.seq.toString())
                ) || [];

                console.log('🔍 반려 처리 시작:', {
                    selectedRows,
                    selectedItems,
                    reason
                });

                // 1. 상태 변경
                console.log('📝 상태 변경 API 호출');
                await updateMutation.mutateAsync({
                    updateList: selectedRows.map((seq) => ({
                        seq,
                        schdStu: '03', // 03: 반려
                    })),
                });
                console.log('✅ 상태 변경 완료');

                // 2. 각 항목에 대해 반려 사유 등록
                for (const item of selectedItems) {
                    const rejectParams = {
                        menuId: '출장변경신청',
                        targetTable: 'TB_STND_METG_ENT_EPN_REQ',
                        targetKey: item.seq.toString(),
                        rejectReason: reason,
                        rejectedBy: 'admin', // TODO: 실제 사용자 ID로 변경
                        stuBefore: item.schdStu,
                        stuAfter: '03',
                        isDeleted: 'N',
                        userId: 'admin', // TODO: 실제 사용자 ID로 변경
                    };
                    
                    console.log('📝 반려 사유 등록 API 호출:', rejectParams);
                    
                    const result = await insertRejectReasonMutation.mutateAsync(rejectParams);
                    
                    console.log('✅ 반려 사유 등록 완료:', result);
                }

                alert('반려 처리되었습니다.');
                setIsModalOpen(false);
                setSelectedRows([]);
            } catch (error) {
                console.error('❌ 반려 처리 실패:', error);
                console.error('에러 상세:', JSON.stringify(error, null, 2));
                alert('반려 처리에 실패했습니다. 콘솔을 확인해주세요.');
            }
        }
    };

    const onSubmit = () => {
        router.push(`${ISE.STANDARDIZATION_EXPERT_ACTIVITIES.BUSINESS_TRIP_CHANGE_REQUEST}?page=1`);
    };

    const handleStatusUpdate = async (status: '01' | '02' | '03') => {
        if (selectedRows.length === 0) {
            alert('선택된 항목이 없습니다.');
            return;
        }

        const statusText = status === '01' ? '미승인' : status === '02' ? '승인' : '반려';
        const isConfirmed = window.confirm(`${statusText} 처리하시겠습니까?`);
        
        if (isConfirmed) {
            try {
                await updateMutation.mutateAsync({
                    updateList: selectedRows.map((seq) => ({
                        seq,
                        schdStu: status,
                    })),
                });
                alert(`${statusText} 처리되었습니다.`);
                setSelectedRows([]);
            } catch (error) {
                console.error(`${statusText} 처리 실패:`, error);
                alert(`${statusText} 처리에 실패했습니다.`);
            }
        }
    };

    const totalElements = tripChangeApplicationData?.totalElements || 0;
    const totalPages = tripChangeApplicationData?.totalPages || 0;

    return (
        <>
            <Title>출장 변경 신청</Title>
            <SearchSection 
                searchState={searchState} 
                dropdownState={dropdownState}
                onSearchChange={handleSearchChange} 
                onDropdownChange={handleDropdownChange}
                onSubmit={onSubmit} 
            />
            <TableSection 
                data={tripChangeApplicationData?.content || []}
                totalCount={totalElements}
                isLoading={isLoading}
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect} 
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={Number(dropdownState.sortCount)}
                totalCount={totalPages}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsModalOpen={setIsModalOpen}
                onStatusUpdate={handleStatusUpdate}
            />
            <ReasonInputModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onSave={onSaveReject}
            />
        </>
    );
};

export default BusinessTripChangeRequest;
