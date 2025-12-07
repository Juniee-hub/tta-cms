'use client';

import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export default function Detail() {
    const TITLE = `관련문서양식 상세`;

    const searchParams = useSearchParams();
    const idx = searchParams.get('idx');
    const no = searchParams.get('no'); // NO 파라미터 추가

    const { data: relateFormDetail, isLoading } = useQuery({
        queryKey: ['relate-form', 'detail', idx, no],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/relate-form/dtl`;
            const response = await axios.post(apiUrl, {
                ...(idx && { idx }),
                ...(no && { no })
            });

            return response.data.body;
        },
        enabled: !!(idx || no),
        select: (data) => {
            if (!data) return null;
            return {
                ...data,
                peCode: data.peCode || data.writerId || data.writer_id || data.authorId || data.author_id,
                name: data.name || data.writerName || data.writer_name || data.authorName || data.author_name,
            };
        }
    });

    if (isLoading) {
        return <LoadingDialog isLoading />
    }

    if (!relateFormDetail) {
        return <div>데이터를 불러올 수 없습니다.</div>;
    }

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection relateFormDetail={relateFormDetail} />
        </PageContentInnerContainer>
    );
}

