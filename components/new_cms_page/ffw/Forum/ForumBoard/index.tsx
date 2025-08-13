'use client';

import LoadingDialog from '@/components/common/form/Loading';
import { techTextToNumber } from '@/components/new_cms_page/ffw/Forum/ForumNews';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import BottomSection from './BottomSection';
import SearchSection, { SearchType } from './SearchSection';
import TableSection from './TableSection';

const ForumBoard = () => {
    const path = usePathname();
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const { control, handleSubmit, watch, reset } = useForm<SearchType>({
        defaultValues: {
            scope: '전체',
            tech: '전체',
            count: '10',
            searchValue: '',
        },
    });

    // 제출된 검색 조건만 서버 요청에 사용
    const [submitted, setSubmitted] = useState<SearchType>({
        scope: '전체',
        tech: '전체',
        count: '10',
        searchValue: '',
    });

    // 페이지 사이즈는 '제출된 값' 기준
    const pageSize = parseInt(submitted.count || '10', 10);
    const blockSize = 10;

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['forum-board', currentPage, submitted],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/infos`;
            const params: any = {
                page: currentPage - 1,
                size: pageSize,
            };

            if (submitted.scope !== '전체') params.natType = submitted.scope;
            if (submitted.tech !== '전체') params.forumAreaNo = techTextToNumber(submitted.tech);
            // 필요 시 추가 필드 (type, org) 가 폼에 생기면 주석 해제
            // if (submitted.type !== '전체') params.category = submitted.type;
            // if (submitted.org !== '전체') params.forumName = submitted.org;
            if (submitted.searchValue) params.keyword = submitted.searchValue;

            const res = await axios.get(apiUrl, { params });

            // 아래에서는 rawData.content, rawData.totalElements를 사용하므로
            // API가 페이지네이션 객체를 data.data에 담아 준다고 가정
            return res.data.data.infoList; // { content, totalElements, ... }
        },
    });

    const listTransFormData = useMemo(() => {
        if (!rawData || !rawData.content) return [];
        return rawData.content.map((item: any, index: number) => ({
            ...item,
            checkbox: item.forumNewsNo,
            id: rawData.totalElements - (currentPage - 1) * pageSize - index,
            field: item.forumAreaName,
            title: item.forumName,
            representativeRole: item.forumRole,
        }));
    }, [rawData, currentPage, pageSize]);

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    // 검색 버튼 클릭 시: 제출값 저장 -> page=1로 이동(원하면) -> react-query가 재요청
    const onSubmit = (data: SearchType) => {
        setSubmitted(data);
        // 새 검색 시 첫 페이지로
        if (currentPage !== 1) router.push(`${path}?page=1`);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    const onSortSave = () => {
        alert('정렬이 변경되었습니다.');
    };

    if (isLoading) {
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );
    }

    return (
        <>
            {contextHolder}
            <Title>포럼 관리</Title>

            {/* RHF 적용된 SearchSection: label 표시용으로는 watch를, 제출은 handleSubmit/onSubmit 사용 */}
            <SearchSection control={control} watch={watch} handleSubmit={handleSubmit} onSubmit={onSubmit} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={rawData?.totalElements ?? 0} items={listTransFormData} changeItems={() => {}} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((rawData?.totalElements ?? 0) / pageSize)} onSortSave={onSortSave} />
        </>
    );
};

export default ForumBoard;
