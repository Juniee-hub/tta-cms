'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetMeetingList, useUpdateMeetingList } from '../hooks';

export interface SearchType {
    searchValue: string;
    searchCond: 'MTOR_NM' | 'SJ' | 'NULL';
    mtrgRoomSeq: string;
    orderColumn: 'NM' | 'SJ' | 'REG_DD';
    orderDirection: 'ASC' | 'DESC';
    size: number;
}

const MentoringMeeting = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
        searchCond: 'NULL',
        mtrgRoomSeq: '',
        orderColumn: 'REG_DD',
        orderDirection: 'DESC',
        size: 10,
    });
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const router = useRouter();

    // API 쿼리 파라미터 구성
    const queryParams = {
        searchCond: searchState.searchCond !== 'NULL' ? searchState.searchCond : undefined,
        searchText: searchState.searchValue || undefined,
        orderColumn: searchState.orderColumn,
        orderDirection: searchState.orderDirection,
        mtrgRoomSeq: searchState.mtrgRoomSeq || undefined,
        page: currentPage - 1, // Zero-based page index
        size: searchState.size,
    };

    // 회의 목록 조회
    const { data: meetingData, isLoading, refetch } = useGetMeetingList(queryParams);
    
    // 회의 목록 수정 mutation
    const updateMeetingMutation = useUpdateMeetingList();

    const handleSearchChange = (key: keyof SearchType, value: string | number) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.MENTORING.MEETING}?page=${pageNumber}`);
    };

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onSaveReject = () => {
        if (!rejectReason.trim()) {
            alert('반려 사유를 입력해주세요.');
            return;
        }

        const isConfirmed = window.confirm('반려 하시겠습니까?');
        if (isConfirmed) {
            const updateData = selectedRows.map((seq) => ({
                stu: '03', // 반려
                mtrgCommSeq: seq,
                userId: 'admin', // TODO: 실제 사용자 ID로 변경 필요
            }));

            updateMeetingMutation.mutate(
                { updateMeetingList: updateData },
                {
                    onSuccess: () => {
                        alert('반려되었습니다.');
                        setIsModalOpen(false);
                        setSelectedRows([]);
                        setRejectReason('');
                        refetch();
                    },
                    onError: () => {
                        alert('반려 처리 중 오류가 발생했습니다.');
                    },
                }
            );
        }
    };

    const onSubmit = () => {
        // 페이지를 1로 리셋하고 검색
        router.push(`${ISE.MENTORING.MEETING}?page=1`);
    };

    // 페이지 변경 시 선택 해제
    useEffect(() => {
        setSelectedRows([]);
    }, [currentPage]);

    const totalCount = meetingData?.totalElements || 0;
    const totalPages = meetingData?.totalPages || 0;

    return (
        <>
            <Title>멘토링 회의 현황 관리</Title>
            <SearchSection 
                searchState={searchState} 
                onSearchChange={handleSearchChange} 
                onSubmit={onSubmit} 
            />
            <TableSection 
                data={meetingData?.content || []}
                totalCount={totalCount}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                handleRowSelect={handleRowSelect}
                isLoading={isLoading}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={searchState.size}
                totalCount={totalPages}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsModalOpen={setIsModalOpen}
                refetch={refetch}
            />
            <ReasonInputModal 
                isOpen={isModalOpen} 
                onClose={() => {
                    setIsModalOpen(false);
                    setRejectReason('');
                }} 
                onSave={onSaveReject}
                reason={rejectReason}
                setReason={setRejectReason}
            />
        </>
    );
};

export default MentoringMeeting;
