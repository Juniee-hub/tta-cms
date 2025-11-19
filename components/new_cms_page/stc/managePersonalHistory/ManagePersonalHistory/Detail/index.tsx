'use client';
import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import InfoTableSection from './InfoTableSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import axios from '@/lib/axios';
import { isLastDayOfMonth } from 'date-fns';
import LoadingDialog from '@/components/common/form/Loading';

const TITLE = `개인이력관리 상세`;

const ManagePersonalHistoryDetail = () => {
    const searchParams = useSearchParams();
    const peCode = searchParams.get('peCode');

    const {
        data: personalHistoryDetail,
        isLoading,
    } = useQuery({
        queryKey: ['committee', 'personal-history', 'detail', peCode],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/committee/personal-history/dtl`;
            const response = await axios.post(apiUrl, {
                peCode
            });
            return response.data.body;
        },
        enabled: !!peCode
    });

    const initialRows = [
        {
            소속위원회: '시스템/서비스 실무반\n(WG01.01)',
            orgPosition: { currentValue: '위원' },
            activityStatus: { currentValue: '해임' },
            isRepresentative: { currentValue: '대표아님' },
            changeDate: { date: 'YYYY-MM-DD', inputValue: '' },
            recommendationDate: { date: 'YYYY-MM-DD', currentValue: `일반위원` },
            reason: '',
        },
        {
            소속위원회: '시스템/서비스 실무반\n(WG01.01)',
            orgPosition: { currentValue: '위원' },
            activityStatus: { currentValue: '해임' },
            isRepresentative: { currentValue: '대표아님' },
            changeDate: { date: 'YYYY-MM-DD', inputValue: '' },
            recommendationDate: { date: 'YYYY-MM-DD', currentValue: `일반위원` },
            reason: '',
        },
        {
            소속위원회: '시스템/서비스 실무반\n(WG01.01)',
            orgPosition: { currentValue: '위원' },
            activityStatus: { currentValue: '해임' },
            isRepresentative: { currentValue: '대표아님' },
            changeDate: { date: 'YYYY-MM-DD', inputValue: '' },
            recommendationDate: { date: 'YYYY-MM-DD', currentValue: `일반위원` },
            reason: '',
        },
        {
            소속위원회: '시스템/서비스 실무반\n(WG01.01)',
            orgPosition: { currentValue: '위원' },
            activityStatus: { currentValue: '해임' },
            isRepresentative: { currentValue: '대표아님' },
            changeDate: { date: 'YYYY-MM-DD', inputValue: '' },
            recommendationDate: { date: 'YYYY-MM-DD', currentValue: `일반위원` },
            reason: '',
        },
        {
            소속위원회: '시스템/서비스 실무반\n(WG01.01)',
            orgPosition: { currentValue: '위원' },
            activityStatus: { currentValue: '해임' },
            isRepresentative: { currentValue: '대표아님' },
            changeDate: { date: 'YYYY-MM-DD', inputValue: '' },
            recommendationDate: { date: 'YYYY-MM-DD', currentValue: `일반위원` },
            reason: '',
        },
    ];

    const [rows, setRows] = useState(initialRows.map((item, idx) => ({ ...item, id: '0' + idx })));

    const onChangeOrgPosition = (rowId: string | number, next: string) => {
        setRows((prev) =>
            prev.map((r) =>
                r.id === rowId
                    ? {
                        ...r,
                        orgPosition: { ...r.orgPosition, currentValue: next },
                    }
                    : r
            )
        );
    };
    const onChangeActivityStatus = (rowId: string | number, next: string) => {
        setRows((prev) =>
            prev.map((r) =>
                r.id === rowId
                    ? {
                        ...r,

                        activityStatus: { ...r.activityStatus, currentValue: next },
                    }
                    : r
            )
        );
    };
    const onChangeIsRepresentative = (rowId: string | number, next: string) => {
        setRows((prev) =>
            prev.map((r) =>
                r.id === rowId
                    ? {
                        ...r,

                        isRepresentative: { ...r.isRepresentative, currentValue: next },
                    }
                    : r
            )
        );
    };
    const onChangeRecommendationDate = (rowId: string | number, next: string) => {
        setRows((prev) =>
            prev.map((r) =>
                r.id === rowId
                    ? {
                        ...r,
                        recommendationDate: { ...r.recommendationDate, currentValue: next },
                    }
                    : r
            )
        );
    };


    if (isLoading) return <LoadingDialog isLoading />

    return (
        <>
            <Title>{TITLE}</Title>
            <InfoTableSection personalHistoryDetail={personalHistoryDetail} />
            <TableSection
                mockData={rows}
                onChangeOrgPosition={onChangeOrgPosition}
                onChangeActivityStatus={onChangeActivityStatus}
                onChangeIsRepresentative={onChangeIsRepresentative}
                onChangeRecommendationDate={onChangeRecommendationDate}
            />
            <BottomSection />
        </>
    );
};

export default ManagePersonalHistoryDetail;
