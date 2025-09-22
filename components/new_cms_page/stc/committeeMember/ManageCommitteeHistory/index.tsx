'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

export interface SearchState {
    '상위위원회 코드': string;
    '위원회 코드': string;
    '위원회명(한글명)': string;
    '위원회명(영문명)': string;
    활동시작일?: Date;
    활동종료일?: Date;
}

export default function ManageCommitteeHistory() {
    const router = useRouter();
    const [searchState, SetSearchState] = useState({
        '상위위원회 코드': '',
        '위원회 코드': '',
        '위원회명(한글명)': '',
        '위원회명(영문명)': '',
        활동시작일: undefined,
        활동종료일: undefined,
    });
    const TITLE = `위원회 검색`;

    function handleChangeSearchState(key: string, value: any) {
        SetSearchState((prev) => ({ ...prev, [key]: value }));
    }

    function handleSubmit() {
        //TODO: 입력/선택 조건으로 검색
        router.push('/stc/committeeMember/manageCommitteeHistory/list');
    }

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection searchState={searchState} onChange={handleChangeSearchState} />
            <BottomSection onSubmit={handleSubmit} />
        </PageContentInnerContainer>
    );
}
