'use client';

import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import MainTableSection from './MainTableSection';
import SideTableSection from './SideTableSection';
import FileSection from './FileSection';
import BottomSection from './BottomSection';
import { useSearchParams } from 'next/navigation';
import LoadingDialog from '@/components/common/form/Loading';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';


const TITLE = `IPR 인지통보서`;

export default function NoticeRecognitionDetail() {
    const searchParams = useSearchParams();
    const promiseNo = searchParams.get('promiseNo')

    // 상세 API 호출
    const {
        data: iprNotifyDetail,
        isLoading
    } = useQuery({
        queryKey: ['standard', 'ipr', 'notify', 'detail', promiseNo],
        queryFn: async () => {
            const apiUrl = `/api/v1/stc/cms/standard/ipr/notify/detail`;
            const response = await axios.post(apiUrl, {
                promiseNo
            });

            return response.data.body;
        },
        enabled: !!promiseNo,
    });

    if (isLoading) return <LoadingDialog isLoading={true} />;


    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <MainTableSection iprNotifyDetail={iprNotifyDetail} />
            <SideTableSection iprNotifyDetail={iprNotifyDetail} />
            <FileSection iprNotifyDetail={iprNotifyDetail} />
            <BottomSection iprNotifyDetail={iprNotifyDetail} />
        </PageContentInnerContainer>
    );
}
