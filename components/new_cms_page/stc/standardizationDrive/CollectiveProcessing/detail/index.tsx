'use client';
import { useState } from 'react';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import DetailTableSection from './DetailTableSection';
import ListTableSection from './ListTableSection';
import BottomSection from './BottomSection';
import OpinionListModal from '@/components/new_cms/stc/modal/OpinionListModal';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

const TITLE = `의견수렴처리`;

export default function CollectiveProcessingDetail() {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const searchParams = useSearchParams();
    const ideaNo = searchParams.get('ideaNo');

    const {
        data: collectFeedbackDetail,
    } = useQuery({
        queryKey: ['standard', 'collect-feedback', 'detail', ideaNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/collect-feedback/dtl`;
            const response = await axios.post(apiUrl, {
                ideaNo
            });

            return response.data.body;
        },
        enabled: !!ideaNo
    });

    const onClickSelectAllButton = (ids: string[]) => {
        setSelectedRows(ids);
    };
    const onClickUnSelectAllButton = () => {
        setSelectedRows([]);
    };
    const onClickRowSelectButton = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };
    const onOpenModal = () => {
        setIsModalOpen(true);
    };

    const mockData = [
        {
            num: '00000000',
            opinionButton: { text: '0건', onClick: onOpenModal },
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            register: { url: `/stc/standardizationDrive/collectiveProcessing/detail/detailRegister` },
        },
        {
            num: '00000000',
            opinionButton: { text: '0건', onClick: onOpenModal },

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            register: { url: `/stc/standardizationDrive/collectiveProcessing/detail/detailRegister` },
        },
        {
            num: '00000000',
            opinionButton: { text: '0건', onClick: onOpenModal },
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            register: { url: `/stc/standardizationDrive/collectiveProcessing/detail/detailRegister` },
        },
        {
            num: '00000000',
            opinionButton: { text: '0건', onClick: onOpenModal },

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            register: { url: `/stc/standardizationDrive/collectiveProcessing/detail/detailRegister` },
        },
        {
            num: '00000000',
            opinionButton: { text: '0건', onClick: onOpenModal },

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            register: { url: `/stc/standardizationDrive/collectiveProcessing/detail/detailRegister` },
        },
        {
            num: '00000000',
            opinionButton: { text: '0건', onClick: onOpenModal },

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            register: { url: `/stc/standardizationDrive/collectiveProcessing/detail/detailRegister` },
        },
        {
            num: '00000000',
            opinionButton: { text: '0건', onClick: onOpenModal },

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            register: { url: `/stc/standardizationDrive/collectiveProcessing/detail/detailRegister` },
        },
        {
            num: '00000000',
            opinionButton: { text: '0건', onClick: onOpenModal },

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            register: { url: `/stc/standardizationDrive/collectiveProcessing/detail/detailRegister` },
        },
        {
            num: '00000000',
            opinionButton: { text: '0건', onClick: onOpenModal },

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            register: { url: `/stc/standardizationDrive/collectiveProcessing/detail/detailRegister` },
        },
        {
            num: '00000000',
            opinionButton: { text: '0건', onClick: onOpenModal },

            standardName: `제안표준명 00`,
            org: `관련위원회`,
            contacter: `홍길동`,
            status: `의견수렴완료`,
            register: { url: `/stc/standardizationDrive/collectiveProcessing/detail/detailRegister` },
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    const ids = mockDataWithId.map((item) => item.id);

    return (
        <>
            <PageContentInnerContainer>
                <Title>{TITLE}</Title>
                <DetailTableSection collectFeedbackDetail={collectFeedbackDetail} />
                <ListTableSection
                    mockData={mockDataWithId}
                    ids={ids}
                    selectedRows={selectedRows}
                    onClickRowSelectButton={onClickRowSelectButton}
                    onClickSelectAllButton={onClickSelectAllButton}
                    onClickUnSelectAllButton={onClickUnSelectAllButton}
                    totalCount={10}
                />
                <BottomSection />
            </PageContentInnerContainer>
            {isModalOpen && <OpinionListModal onClose={setIsModalOpen} />}
        </>
    );
}
