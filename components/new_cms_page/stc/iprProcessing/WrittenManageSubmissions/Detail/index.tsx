'use client';

import { cn } from '@/lib/utils';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import MainTableSection from './MainTableSection';
import SideTableSection from './SideTableSection';
import BottomSection from './BottomSection';
import DraftDetail from '../DraftDetail';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { useSearchParams } from 'next/navigation';
import LoadingDialog from '@/components/common/form/Loading';

const TITLE = `IPR 확약서 제출관리`;

export default function WrittenManageSubmissionsDetail() {
    const searchParams = useSearchParams();
    const promiseNo = searchParams.get('promiseNo');

    // 상세 API 호출
    const {
        data: iprPromiseDetail,
        isLoading,
    } = useQuery({
        queryKey: ['standard', 'ipr', 'promise', 'detail', promiseNo],
        queryFn: async () => {
            const apiUrl = `/api/v1/stc/cms/standard/ipr/promise/detail`;
            const response = await axios.post(apiUrl, {
                promiseNo,
            });

            return response.data.body;
        },
        enabled: !!promiseNo,
    });

    if (isLoading) return <LoadingDialog isLoading={true} />;

    const styles = { ctn: `flex flex-col gap-[80px]`, innerCtn: `flex gap-[24px]` };
    return (
        <div className={cn(styles.ctn)}>
            <PageContentInnerContainer>
                <Title>{TITLE}</Title>
                <div className={cn(styles.innerCtn)}>
                    <MainTableSection iprPromiseDetail={iprPromiseDetail} />
                    <SideTableSection iprPromiseDetail={iprPromiseDetail} />
                </div>
                <BottomSection iprPromiseDetail={iprPromiseDetail} />
            </PageContentInnerContainer>
            <DraftDetail />
        </div>
    );
}
