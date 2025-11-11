'use client';

import { cn } from '@/lib/utils';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import MainTableSection from './MainTableSection';
import SideTableSection from './SideTableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { useSearchParams } from 'next/navigation';

const TITLE = `표준화 추진`;

export default function ManageTaskStatusDetail() {
    const styles = { ctn: `flex gap-[24px]` };

    const searchParams = useSearchParams();
    const choanNo = searchParams.get('choanNo')
    const taskNo = searchParams.get('taskNo')

    const {
        data: taskProgressDetail,
    } = useQuery({
        queryKey: ['standard', 'task-progress', 'detail', choanNo, taskNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/task-progress/dtl`;
            const response = await axios.post(apiUrl, {
                choanNo,
                taskNo
            });

            return response.data;
        }
    });

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <div className={cn(styles.ctn)}>
                <MainTableSection taskProgressDetail={taskProgressDetail} />
                <SideTableSection taskProgressDetail={taskProgressDetail} />
            </div>
            <BottomSection />
        </PageContentInnerContainer>
    );
}
