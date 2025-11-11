'use client';

import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import TitleSection from './TitleSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

export default function StandardsInformationCommunicationOrganizationsDetail() {
    const searchParams = useSearchParams();
    const standardNo = searchParams.get('standardNo')
    const managementNo = searchParams.get('managementNo');
    const managementSeq = searchParams.get('managementSeq');

    const {
        data: associationStandardDetail,
    } = useQuery({
        queryKey: ['standard', 'association-standard', 'detail', standardNo, managementNo, managementSeq],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/association-standard/dtl`;
            const response = await axios.post(apiUrl, {
                standardNo,
                managementNo,
                managementSeq
            });

            return response.data;
        },
        select: (data) => data.body
    });

    return (
        <PageContentInnerContainer>
            <TitleSection />
            <TableSection associationStandardDetail={associationStandardDetail} />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
