'use client';

import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

const TITLE = `회의일정등록`;

export default function RegisterMeetingScheduleModify() {
    const searchParams = useSearchParams();
    const meetingNo = searchParams.get('meetingNo')

    // 상세세 api 호출
    const {
        data: meetingDetail,
        isLoading
    } = useQuery({
        queryKey: ['standard', 'meeting', 'detail', meetingNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/meeting/detail`;
            const response = await axios.post(apiUrl, {
                meetingNo
            });

            return response.data.body;
        },
    });

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection meetingDetail={meetingDetail} />
        </PageContentInnerContainer>
    );
}
