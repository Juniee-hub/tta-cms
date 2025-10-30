'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISO } from '@/constants/routes';
import { useContentList } from '../hooks/useSiteManagement';

export interface SearchType {
    state: string;
    value: string;
}

const SiteManagementTopBanner = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    
    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const currentPage = Number(searchParams?.get('page')) || 1;
    const pageSize = 10;
    const blockSize = 10;

    // URL 파라미터에서 검색 조건 읽기
    const activeFlag = searchParams?.get('activeFlag') || '';
    const searchKeyword = searchParams?.get('title') || '';

    const [searchState, setSearchState] = useState<SearchType>({
        value: searchKeyword,
        state: activeFlag === 'Y' ? '사용' : activeFlag === 'N' ? '미사용' : '전체',
    });

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // API 호출 파라미터 구성
    const apiParams = useMemo(
        () => ({
            siteCodeId: '10', // ISO
            type: 'carousel', // TopBanner는 carousel 타입
            title: searchKeyword || undefined,
            activeFlag: activeFlag || undefined,
            page: currentPage - 1,
            size: pageSize,
            screenType: 'CMS',
        }),
        [currentPage, pageSize, searchKeyword, activeFlag]
    );

    // 컨텐츠 목록 조회
    const { data: contentData, isLoading } = useContentList(apiParams);

    // 검색 submit 핸들러
    const onSubmit = () => {
        const params = new URLSearchParams();
        params.set('page', '1');

        if (searchState.value) params.set('title', searchState.value);
        if (searchState.state === '사용') params.set('activeFlag', 'Y');
        else if (searchState.state === '미사용') params.set('activeFlag', 'N');

        router.push(`${pathname}?${params.toString()}`);
    };

    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('page', pageNumber.toString());
        router.push(`${pathname}?${params.toString()}`);
    };

    const totalCount = contentData?.bannerList?.totalElements || 0;
    const listData = contentData?.bannerList?.content || [];

    return (
        <>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection 
                totalCount={totalCount} 
                listData={listData}
                isLoading={isLoading}
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
                handleRowSelect={handleRowSelect} 
            />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={blockSize} 
                totalCount={totalCount}
                pageSize={pageSize}
                selectedRows={selectedRows} 
                setSelectedRows={setSelectedRows} 
            />
        </>
    );
};

export default SiteManagementTopBanner;
