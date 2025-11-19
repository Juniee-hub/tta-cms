'use client';

import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export default function Modify() {
    const TITLE = `관련문서양식 수정`;

    const searchParams = useSearchParams();
    const idx = searchParams.get('idx')


    const { data: relateFormDetail, isLoading } = useQuery({
        queryKey: ['relate-form', 'detail', idx],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/relate-form/dtl`;
            const response = await axios.post(apiUrl, {
                idx
            });

            return response.data.body;
        }
    })

    if (isLoading) {
        return <LoadingDialog isLoading />
    }

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection relateFormDetail={relateFormDetail} />
        </PageContentInnerContainer>
    );
}
