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
import LoadingDialog from '@/components/common/form/Loading';

const TITLE = `표준화 추진`;

export default function DraftingStandardsDetail() {
    const styles = { ctn: `flex gap-[24px]` };
    const searchParams = useSearchParams();
    const choanNo = searchParams.get('choanNo')

    const {
        data: prepareDraftDetail,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'prepare-draft', 'detail', choanNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/dtl`;
            const response = await axios.post(apiUrl, {
                choanNo,
            });

            return response.data.body;
        },
        enabled: !!choanNo
    });

    if (isLoading) {
        return <LoadingDialog isLoading={true} />;
    }

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <div className={cn(styles.ctn)}>
                <MainTableSection prepareDraftDetail={prepareDraftDetail} refetch={refetch} />
                <SideTableSection prepareDraftDetail={prepareDraftDetail} />
            </div>
            <BottomSection />
        </PageContentInnerContainer>
    );
}
