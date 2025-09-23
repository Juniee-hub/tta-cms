'use client';
import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import InfoTableSection from './InfoTableSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';

const TITLE = `개인이력관리 상세`;

const ManagePersonalHistoryDetail = () => {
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

    const handleChangeOrgPosition = (rowId: string | number, next: string) => {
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
    const handleChangeActivityStatus = (rowId: string | number, next: string) => {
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
    const handleChangeIsRepresentative = (rowId: string | number, next: string) => {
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
    const handleRecommendationDate = (rowId: string | number, next: string) => {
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

    return (
        <>
            <Title>{TITLE}</Title>
            <InfoTableSection />
            <TableSection
                mockData={rows}
                onChangeOrgPosition={handleChangeOrgPosition}
                onChangeActivityStatus={handleChangeActivityStatus}
                onChangeIsRepresentative={handleChangeIsRepresentative}
                onChangeRecommendationDate={handleRecommendationDate}
            />
            <BottomSection />
        </>
    );
};

export default ManagePersonalHistoryDetail;
