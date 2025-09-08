'use client';
import { useState } from 'react';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import Title from '@/components/ui/new-cms/Title';
import DetailTableSection from './DetailTableSection';
import ListTableSection from './ListTableSection';
import BottomSection from './BottomSection';

const TITLE = `의견수렴처리`;

export default function CollectiveProcessingRegister() {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const handleSelectAll = (ids: string[]) => {
        setSelectedRows(ids);
    };
    const handleUnSelectAll = () => {
        setSelectedRows([]);
    };
    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const mockData = [
        {
            num: '00000000',

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
        },
        {
            num: '00000000',

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
        },
        {
            num: '00000000',

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
        },
        {
            num: '00000000',

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
        },
        {
            num: '00000000',

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
        },
        {
            num: '00000000',

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
        },
        {
            num: '00000000',

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
        },
        {
            num: '00000000',

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
        },
        {
            num: '00000000',

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
        },
        {
            num: '00000000',

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    const ids = mockDataWithId.map((item) => item.id);

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <DetailTableSection />
            <ListTableSection
                mockData={mockDataWithId}
                ids={ids}
                selectedRows={selectedRows}
                handleRowSelect={handleRowSelect}
                handleSelectAll={handleSelectAll}
                handleUnSelectAll={handleUnSelectAll}
                totalCount={10}
            />
            <BottomSection />
        </PageContentInnerContainer>
    );
}
