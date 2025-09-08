'use client';

import { useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import dayjs from 'dayjs';
import LoadingDialog from '@/components/common/form/Loading';
import { ceil } from 'lodash';

export interface SearchType {
    state: string;
    searchValue: string;
}

export type SearchCondition = {
    status: string; // 신청 상태
    keyword: string; // 검색어
};

const MemberApproval = () => {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

    // NEW
    const path = usePathname();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

    const pageSize = 10;
    const blockSize = 10;

    const router = useRouter();
    // Search Condition
    const submittedCondition = useRef<Partial<SearchCondition>>({});

    // Data Fetching
    const {
        data: memberApplyApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['member-applys', currentPage, submittedCondition.current.status, submittedCondition.current.keyword],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/member-applys`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    applyType: 0,
                    ...(submittedCondition.current.status && { status: submittedCondition.current.status }),
                    ...(submittedCondition.current.keyword && { keyword: submittedCondition.current.keyword }),
                },
            });

            return response.data.data.applyList;
        },
    });

    const statusMapper = (status: string) => {
        let statusNm = '';
        switch (status) {
            case 'M1':
                statusNm = '대기';
                break;
            case 'M2':
                statusNm = '승인';
                break;
            case 'M3':
                statusNm = '반려';
                break;
            default:
        }
        return statusNm;
    };

    const memberApplyList = memberApplyApiResponse?.content.map((item: any) => ({
        id: item.rowNum,
        applySeq: item.applySeq,
        applyType: item.applyType,
        memberId: item.memberId,
        adminId: item.userId,
        name: item.korName,
        email: item.email,
        affiliation: item.comKorName,
        department: item.dept,
        position: item.position,
        applyDate: dayjs(item.applyDate).format('YYYY-MM-DD HH:mm:ss'),
        stateCd: item.status,
        state: statusMapper(item.status),
    }));

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = async (data: SearchCondition) => {
        console.log('data :', data);
        submittedCondition.current = { ...data };
        await refetch();
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    const handleReject = () => {
        const [isSelected, isMultipleSelect] = [selectedRows.length > 0, selectedRows.length > 1];
        // 선택된 반려가 없을시
        if (!isSelected) {
            alert('다시 확인 후 시도 부탁드립니다.');
            return;
        }

        const confirmed = window.confirm('반려하시겠습니까?');

        if (!confirmed) return;
        // 여러개 선택시
        if (isMultipleSelect) {
            onReject();
            return;
        }

        return setIsRejectModalOpen(true);
    };

    const onReject = () => {
        //TODO: 반려 승인 api 로직 추가
        setSelectedRows([]);
        setIsRejectModalOpen(false);
        return;
    };

    const handleApprove = () => {
        const isSelected = selectedRows.length > 0;

        if (!isSelected) {
            alert('다시 확인 후 시도 부탁드립니다.');
            return;
        }

        const confirmed = window.confirm('승인하시겠습니까?');

        if (!confirmed) return;

        // TODO: 승인 api 로직 추가
        setSelectedRows([]);
        return;
    };

    if (isLoading) return <LoadingDialog isLoading={true}></LoadingDialog>;

    return (
        <>
            <Title>3GPP 회원 관리</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={memberApplyApiResponse.totalElements} listData={memberApplyList} />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={blockSize}
                totalCount={ceil(memberApplyApiResponse.totalElements / pageSize)}
                onReject={handleReject}
                onApprove={handleApprove}
            />
            {isRejectModalOpen && <ReasonInputModal isOpen={isRejectModalOpen} onClose={() => setIsRejectModalOpen(false)} onSave={onReject} />}
        </>
    );
};

export default MemberApproval;
