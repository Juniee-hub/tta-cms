'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import TabSection from './TabSection';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISE } from '@/constants/routes';
import { useGetCMSExpertList, useUpdateCMSExpertList } from '../hooks/useMemberQueries';
import { useInsertRejectReason } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { message } from 'antd';

export interface SearchType {
    searchValue: string;
    sortCount: string;
    sortType: string;
    sortOption: string;
    memberType: string;
    state: string;
    type: string;
}

export type TapType = '전체' | '전문가' | '명장' | '준명장';

const DEFAULT_SEARCH_STATE: SearchType = {
    searchValue: '',
    sortCount: '10개',
    sortType: '이름',
    sortOption: '내림차순',
    memberType: '전체',
    state: '상태',
    type: '전체',
};

const ExpertManagement = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    // URL 파라미터에서 검색 조건 읽기
    const urlSearchState = useMemo<SearchType>(() => {
        return {
            searchValue: searchParams?.get('searchValue') || '',
            sortCount: searchParams?.get('sortCount') || '10개',
            sortType: searchParams?.get('sortType') || '이름',
            sortOption: searchParams?.get('sortOption') || '내림차순',
            memberType: searchParams?.get('memberType') || '전체',
            state: searchParams?.get('state') || '상태',
            type: searchParams?.get('type') || '전체',
        };
    }, [searchParams]);

    const [currentTap, setCurrentTap] = useState<TapType>('전체');
    const [searchState, setSearchState] = useState<SearchType>(urlSearchState);
    const [appliedSearchState, setAppliedSearchState] = useState<SearchType>(urlSearchState);

    // URL 파라미터가 변경될 때 검색 상태 업데이트
    useEffect(() => {
        setSearchState(urlSearchState);
        setAppliedSearchState(urlSearchState);
    }, [urlSearchState]);

    const currentPage = Number(searchParams?.get('page')) || 1;
    const pageSize = parseInt(appliedSearchState.sortCount) || 10;
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const [messageApi, contextHolder] = message.useMessage();

    const updateCMSExpertListMutation = useUpdateCMSExpertList();
    const insertRejectReasonMutation = useInsertRejectReason();

    // 정렬 컬럼 매핑
    const getSortColumn = (sortType: string) => {
        const columnMap: Record<string, string> = {
            '이름': 'NM',
            '직급': 'PSTN',
            '소속': 'UNIT',
            '등록일': 'REG_DD',
        };
        return columnMap[sortType] || 'NM';
    };

    // 검색 코드/키워드 매핑 (백엔드 환경별 호환)
    const getSearchCode = (type: string) => {
        const searchCodeMap: Record<string, string | undefined> = {
            '전체': undefined,
            '이름': '01',
            '소속': '02',
            '이메일': '03',
        };
        return searchCodeMap[type];
    };

    const getSearchKeyword = (type: string) => {
        const searchKeywordMap: Record<string, string | undefined> = {
            '전체': undefined,
            '이름': 'NM',
            '소속': 'UNIT',
            '이메일': 'EML',
        };
        return searchKeywordMap[type];
    };

    // 상태 코드 매핑
    const getStatusCode = (state: string) => {
        const statusMap: Record<string, string> = {
            '신청': '01',
            '미승인': '01',
            '승인': '02',
            '반려': '03',
        };
        return statusMap[state];
    };

    // API 파라미터 구성
    const apiParams = useMemo(() => {
        const params: any = {
            page: currentPage - 1,
            size: pageSize,
            sortColumn: getSortColumn(appliedSearchState.sortType),
            sortOrder: appliedSearchState.sortOption === '내림차순' ? 'DESC' : 'ASC',
        };

        // 검색어가 있을 때
        const trimmedSearchValue = appliedSearchState.searchValue.trim();
        if (trimmedSearchValue) {
            params.searchValue = trimmedSearchValue;
            // 백엔드 환경별 호환성을 위해 필요 시 searchKeyword와 searchCode 전달
            const searchKeyword = getSearchKeyword(appliedSearchState.type);
            const searchCode = getSearchCode(appliedSearchState.type);

            if (searchKeyword) {
                params.searchKeyword = searchKeyword;
            }

            if (searchCode) {
                params.searchCode = searchCode;
            }
        }

        // 상태 필터
        if (appliedSearchState.state !== '상태') {
            params.stu = getStatusCode(appliedSearchState.state);
        }

        // 구분 필터 (전문가, 명장, 준명장)
        if (appliedSearchState.memberType !== '전체') {
            params.regNm = appliedSearchState.memberType;
        }

        console.log('🔍 API 파라미터:', params);
        console.log('🔍 적용된 검색 상태:', appliedSearchState);

        return params;
    }, [currentPage, pageSize, appliedSearchState]);

    // 전문가 목록 조회
    const { data: expertListData, isLoading } = useGetCMSExpertList(apiParams);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        const newSearchState = {
            ...searchState,
            [key]: value,
        };
        setSearchState(newSearchState);

        // 정렬 필터는 즉시 적용
        const sortFields: (keyof SearchType)[] = ['sortCount', 'sortType', 'sortOption', 'memberType'];
        if (sortFields.includes(key)) {
            // 정렬 필터 변경 시 즉시 URL과 appliedSearchState 업데이트
            const params = new URLSearchParams();
            params.set('page', '1'); // 정렬 변경 시 첫 페이지로

            // 새로운 검색 상태로 URL 파라미터 설정
            if (newSearchState.searchValue) params.set('searchValue', newSearchState.searchValue);
            if (newSearchState.sortCount) params.set('sortCount', newSearchState.sortCount);
            if (newSearchState.sortType) params.set('sortType', newSearchState.sortType);
            if (newSearchState.sortOption) params.set('sortOption', newSearchState.sortOption);
            if (newSearchState.memberType && newSearchState.memberType !== '전체') params.set('memberType', newSearchState.memberType);
            if (newSearchState.state && newSearchState.state !== '상태') params.set('state', newSearchState.state);
            if (newSearchState.type && newSearchState.type !== '전체') params.set('type', newSearchState.type);

            router.push(`${pathname}?${params.toString()}`);
            setAppliedSearchState(newSearchState);
            setSelectedRows([]);
        }
    };

    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams();
        params.set('page', pageNumber.toString());

        // 검색 조건 유지
        if (appliedSearchState.searchValue) params.set('searchValue', appliedSearchState.searchValue);
        if (appliedSearchState.sortCount) params.set('sortCount', appliedSearchState.sortCount);
        if (appliedSearchState.sortType) params.set('sortType', appliedSearchState.sortType);
        if (appliedSearchState.sortOption) params.set('sortOption', appliedSearchState.sortOption);
        if (appliedSearchState.memberType && appliedSearchState.memberType !== '전체') params.set('memberType', appliedSearchState.memberType);
        if (appliedSearchState.state && appliedSearchState.state !== '상태') params.set('state', appliedSearchState.state);
        if (appliedSearchState.type && appliedSearchState.type !== '전체') params.set('type', appliedSearchState.type);

        router.push(`${pathname}?${params.toString()}`);
        setSelectedRows([]);
    };

    const onSubmit = () => {
        console.log('🔍 검색 실행:', searchState);

        // 검색 시 첫 페이지로 이동하고 검색 조건을 URL에 저장
        const params = new URLSearchParams();
        params.set('page', '1');

        // 검색 조건을 URL 파라미터에 저장
        if (searchState.searchValue) params.set('searchValue', searchState.searchValue);
        if (searchState.sortCount) params.set('sortCount', searchState.sortCount);
        if (searchState.sortType) params.set('sortType', searchState.sortType);
        if (searchState.sortOption) params.set('sortOption', searchState.sortOption);
        if (searchState.memberType && searchState.memberType !== '전체') params.set('memberType', searchState.memberType);
        if (searchState.state && searchState.state !== '상태') params.set('state', searchState.state);
        if (searchState.type && searchState.type !== '전체') params.set('type', searchState.type);

        router.push(`${pathname}?${params.toString()}`);

        setSelectedRows([]);

        setAppliedSearchState({ ...searchState });
        setCurrentTap('전체');
    };

    const onSaveReject = async () => {
        try {
            // 1. 반려 사유 저장
            await insertRejectReasonMutation.mutateAsync({
                targetKey: selectedRows[0],
                rejectReason: rejectReason,
                menuId: 'MEMBER_EXPERT',
                targetTable: 'ISE_TB_EXP',
                stuBefore: '01',
                stuAfter: '03',
            });

            // 2. 상태 업데이트
            const expSeq = Number(selectedRows[0]);
            if (Number.isNaN(expSeq)) {
                throw new Error('선택한 데이터의 ID가 올바르지 않습니다.');
            }

            await updateCMSExpertListMutation.mutateAsync({
                updateCMSExpertList: [
                    {
                        expSeq,
                        stu: '03',
                    },
                ],
            });

            messageApi.success('반려되었습니다.');
            setIsRejectModalOpen(false);
            setSelectedRows([]);
            setRejectReason('');
        } catch (error: any) {
            console.error('반려 실패:', error);
            const errorMessage = error?.message || '반려에 실패했습니다.';
            messageApi.error(errorMessage);
        }
    };

    const totalCount = expertListData?.totalCount || 0;
    const experts = expertListData?.experts || [];

    console.log('📋 렌더링 데이터:', {
        totalCount,
        expertsLength: experts.length,
        experts: experts
    });

    return (
        <>
            {contextHolder}
            <Title>전문가 관리</Title>
            <SearchSection
                searchState={searchState}
                onSearchChange={handleSearchChange}
                onSubmit={onSubmit}
            />
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            <TableSection
                experts={experts}
                isLoading={isLoading}
                totalCount={totalCount}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                handleRowSelect={handleRowSelect}
                currentTap={currentTap}
                filters={appliedSearchState}
                currentPage={currentPage}
                pageSize={pageSize}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={pageSize}
                totalCount={totalCount}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setIsRejectModalOpen={setIsRejectModalOpen}
            />
            <ReasonInputModal
                isOpen={isRejectModalOpen}
                onClose={() => {
                    setIsRejectModalOpen(false);
                    setRejectReason('');
                }}
                onSave={onSaveReject}
                reason={rejectReason}
                onReasonChange={setRejectReason}
            />
        </>
    );
};

export default ExpertManagement;