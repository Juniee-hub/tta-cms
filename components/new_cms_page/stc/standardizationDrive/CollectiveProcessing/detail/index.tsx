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
    const [selectedChoanNo, setSelectedChoanNo] = useState<string | null>(null);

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
    const onOpenModal = (choanNo: string) => {
        setSelectedChoanNo(choanNo);
        setIsModalOpen(true);
    };

    const mockDataWithId = (collectFeedbackDetail?.choanList ?? []).map((item, idx) => ({
        ...item,
        id: item.rn,
        num: item.taskNo,
        opinionButton: { text: `${item.ideaCnt}건`, onClick: () => onOpenModal(item.choanNo) },
        standardName: item.taskName,
        org: item.dealingName,
        contacter: item.userName,
        status: item.dealingName,
        register: {
            pathname: `/apps/STC/standardizationDrive/collectiveProcessing/detail/detailRegister`,
            query: { ideaNo, choanNo: item.choanNo }
        },

    }));

    const ids = (mockDataWithId ?? []).map((item) => item.id);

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
            {isModalOpen && <OpinionListModal onClose={setIsModalOpen} ideaNo={ideaNo || ''} choanNo={selectedChoanNo || ''} />}
        </>
    );
}
