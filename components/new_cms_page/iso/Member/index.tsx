'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import _, { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import BottomSection from './BottomSection';
import SearchSection from './SearchSection';
import TableSection from './TableSection';

export interface SearchType {
    searchValue: string;
}

const translationState = {
    Y: '정상(사용)',
    N: '탈퇴',
    D: '휴면',
};

const Member = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();
    const path = usePathname();
    const pageSize = 10;
    const blockSize = 10;

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['iso-member', searchState.searchValue, currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_ISO_API_URL}/memberManage/GetMemberList`;
            const params = {
                ...(!_.isEmpty(searchState.searchValue) && { q: searchState.searchValue }),
            };
            const { data } = await axios.get(apiUrl, { params });
            return data.result.memberList;
        },
    });

    const listData = useMemo(() => {
        if (!rawData) return [];
        return rawData.content.map((item: any, index: number) => {
            return {
                ...item,
                id: rawData.totalElements - pageSize * (currentPage - 1) - index,
                uniqId: item.no,
                member_type: item.jobPosition,
                user_id: item.id,
                name: item.name,
                phone: item.contact,
                email: item.repEmail,
                affiliation: item.departmentKor,
                position: item.jobPosition,
                specialized_committee_type: item.cmtTypeArr,
                affiliated_committee_type: item.cmtNameArr,
                state: translationState[item.useAt],
            };
        });
    }, [currentPage, path, rawData]);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
        if (currentPage !== 1) {
            router.push(`${path}?page=1`);
        }
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>회원 관리</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={rawData?.totalElements ?? 0} listData={listData ?? []} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((rawData?.totalElements ?? 0) / pageSize)} />
        </>
    );
};

export default Member;
