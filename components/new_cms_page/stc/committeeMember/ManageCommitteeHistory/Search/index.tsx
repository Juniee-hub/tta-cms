'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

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
        const queryString = getQueryString({
            commitCode: searchState['위원회 코드'],
            korName: searchState['위원회명(한글명)'],
            engName: searchState['위원회명(영문명)'],
            activeSdate: searchState['활동시작일'],
            activeEdate: searchState['활동종료일'],
        })
        router.push(`/stc/committeeMember/manageCommitteeHistory/list` + queryString);
    }


    function getQueryString(obj: Record<string, any>) {
        const params = Object.entries(obj)
            .filter(([_, value]) => value !== undefined && value !== '')
            .map(([key, value]) => {
                // Date 객체는 ISO 문자열로 변환
                if (value instanceof Date) {
                    return `${encodeURIComponent(key)}=${encodeURIComponent(value.toISOString().slice(0, 10))}`;
                }
                return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
            })
            .join('&');
        return params ? `?${params}` : '';
    }


    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <TableSection searchState={searchState} onChange={handleChangeSearchState} />
            <BottomSection onSubmit={handleSubmit} />
        </PageContentInnerContainer>
    );
}
