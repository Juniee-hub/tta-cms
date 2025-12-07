'use client';
import { cn } from '@/lib/utils';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import MainTableSection from './MainTableSection';
import SideTableSection from './SideTableSection';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

const TITLE = `의견서 등록`;

export default function CollectiveProcessingDetailRegister() {
    const styles = { ctn: `flex gap-[24px]` };
    const searchParams = useSearchParams();
    const ideaNo = searchParams.get('ideaNo');
    const choanNo = searchParams.get('choanNo');

    const {
        data: collectFeedbackDetail,
        isLoading,
    } = useQuery({
        queryKey: ['standard', 'collect-feedback', 'detail', ideaNo, choanNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/collect-feedback/dtl`;
            const response = await axios.post(apiUrl, {
                ideaNo,
                choanNo
            });

            return response.data.body;
        },
        enabled: !!ideaNo && !!choanNo
    });

    // choanList에서 현재 choanNo에 해당하는 데이터 찾기
    const currentChoanData = collectFeedbackDetail?.choanList?.find((item: any) => item.choanNo === choanNo);

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <div className={cn(styles.ctn)}>
                <MainTableSection choanData={currentChoanData} isLoading={isLoading} />
                <SideTableSection ideaNo={ideaNo || ''} choanNo={choanNo || ''} choanData={currentChoanData} />
            </div>
        </PageContentInnerContainer>
    );
}
