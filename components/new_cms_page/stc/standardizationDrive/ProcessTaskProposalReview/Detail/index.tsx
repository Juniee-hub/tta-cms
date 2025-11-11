'use client';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import NameSection from './NameSection';
import ResultSection from './ResultSection';
import InfoSection from './InfoSection';
import BottomSection from './BottomSection';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

const TITLE = `제안검토결과작성`;

export default function ProcessTaskProposalReviewDetail() {
    const searchParams = useSearchParams();
    const propel = searchParams.get('propel');
    const pk = searchParams.get('pk');
    const proposeNo = searchParams.get('proposeNo');

    const {
        data: proposalDetail,
    } = useQuery({
        queryKey: ['standard-review-propsal-detail', pk, proposeNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/review-proposal/dtl`;
            const response = await axios.post(apiUrl, {
                pk,
                proposeNo,
                // 상세조회
                printSel: 'propose'
            });

            return response.data.body;
        },
    });

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <NameSection proposalDetail={proposalDetail} />
            <ResultSection propel={propel} proposalDetail={proposalDetail} />
            <InfoSection />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
