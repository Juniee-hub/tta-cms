'use client';

import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import EditorSection from './EditorSection';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import { useQuery } from '@tanstack/react-query';

export default function PersonalInfo() {
    const TITLE = `개인정보 처리방침`;

    const { data: content, isLoading } = useQuery({
        queryKey: ['content', 'content2'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/content/content2`
            const response = await axios.post(apiUrl)
            return response.data.body;
        }
    })


    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <EditorSection content={content?.contents} />
        </PageContentInnerContainer>
    );
}
