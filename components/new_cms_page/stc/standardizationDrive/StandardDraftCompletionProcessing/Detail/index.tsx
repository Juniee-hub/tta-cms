'use client';

import { cn } from '@/lib/utils';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import MainTableSection from './MainTableSection';
import SideTableSection from './SideTableSection';
import BottomSection from './BottomSection';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

const TITLE = `표준화 추진`;

export default function StandardDraftCompletionProcessingDetail() {
    const styles = { ctn: `flex gap-[24px]` };

    const searchParams = useSearchParams();
    const choanNo = searchParams.get('choanNo');

    const {
        data: complteDraftDetail,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'complete-draft', 'detail', choanNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/complete-draft/dtl`;
            const response = await axios.post(apiUrl, {
                choanNo
            });

            return response.data.body;
        },
        enabled: !!choanNo
    });


    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <div className={cn(styles.ctn)}>
                <MainTableSection complteDraftDetail={complteDraftDetail} />
                <SideTableSection />
            </div>
            <BottomSection />
        </PageContentInnerContainer>
    );
}
