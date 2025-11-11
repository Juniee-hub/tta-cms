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
import { pbkdf2 } from 'crypto';

const TITLE = `표준화 추진`;

export default function DraftingStandardsDetail() {
    const styles = { ctn: `flex gap-[24px]` };
    const searchParams = useSearchParams();
    const choanNo = searchParams.get('choanNo')

    // TODO: 상세 정보 연결
    const {
        data: prepareDraftDetailApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'prepare-draft', 'list', choanNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/dtl`;
            const response = await axios.post(apiUrl, {
                choanNo,
            });

            return response.data;
        },
        enabled: !!choanNo
    });

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <div className={cn(styles.ctn)}>
                <MainTableSection />
                <SideTableSection />
            </div>
            <BottomSection />
        </PageContentInnerContainer>
    );
}
