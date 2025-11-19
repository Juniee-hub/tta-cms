'use client';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import EditorSection from './EditorSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export default function ProposalWritingTip() {
    const TITLE = `표준 제안 작성요령`;

    const { data: content, isLoading } = useQuery({
        queryKey: ['content', 'content1'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/content/content1`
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
