'use client';

import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import MainTableSection from './MainTableSection';
import SideTableSection from './SideTableSection';
import FileSection from './FileSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { useSearchParams } from 'next/navigation';
import LoadingDialog from '@/components/common/form/Loading';

const TITLE = `IPR 확약서`;

export default function WrittenCommitmentDetail() {
    const searchParams = useSearchParams();
    const promiseNo = searchParams.get('promiseNo')

    // 상세세 api 호출
    const {
        data: iprPromiseDetail,
        isLoading
    } = useQuery({
        queryKey: ['standard', 'ipr', 'promise', 'detail', promiseNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/ipr/promise/detail`;
            const response = await axios.post(apiUrl, {
                promiseNo
            });

            return response.data.body;
        },
    });

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <MainTableSection iprPromiseDetail={iprPromiseDetail} />
            <SideTableSection iprPromiseDetail={iprPromiseDetail} />
            <FileSection iprPromiseDetail={iprPromiseDetail} />
            <BottomSection iprPromiseDetail={iprPromiseDetail} />
        </PageContentInnerContainer>
    );
}
