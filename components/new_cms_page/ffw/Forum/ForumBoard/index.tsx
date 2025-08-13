'use client';

import LoadingDialog from '@/components/common/form/Loading';
import { techTextToNumber } from '@/components/new_cms_page/ffw/Forum/ForumNews';
import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { ceil } from 'lodash';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import BottomSection from './BottomSection';
import SearchSection, { SearchType } from './SearchSection';
import TableSection from './TableSection';

export const ForumBoard = () => {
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

    // 화면에 보여줄 목록을 별도로 관리 (드래그 순서 반영용)
    const [displayItems, setDisplayItems] = useState<any[]>([]);

    // 서버/필터/페이지가 바뀌어 listTransFormData가 새로 계산되면 화면 목록을 초기화
    useEffect(() => {
        setDisplayItems(listTransFormData);
    }, [listTransFormData]);

    // ✅ DnD가 끝났을 때 TableSection에서 호출하는 함수
    const changeItems = (nextItems: any[]) => {
        setDisplayItems(nextItems);
        // 필요 시 여기에서 서버에 순서 저장 API 호출도 가능
        // await axios.post('/api/sort', nextItems.map(x => x.forumInfoNo));
    };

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

    const onSortSave = async () => {
        messageApi.open({
            type: 'loading',
            content: '처리중입니다.',
            duration: 0,
            key: 'msg',
        });

        const updateList = displayItems.map((item: any, index: number) => ({
            forumInfoNo: Number(item.forumInfoNo),
            ordr: index + 1 + pageSize * (currentPage - 1),
        }));

        try {
            const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/infos/update-info-order`;
            await axios.post(apiUrl, { updateList });

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['forum-board']);
                },
            });
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
        }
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
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={rawData?.totalElements ?? 0} items={displayItems} changeItems={changeItems} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil((rawData?.totalElements ?? 0) / pageSize)} onSortSave={onSortSave} />
        </>
    );
};
