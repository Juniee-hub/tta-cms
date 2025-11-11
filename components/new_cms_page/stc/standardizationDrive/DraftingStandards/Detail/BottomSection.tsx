'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { HistoryModal } from '@/components/new_cms/stc/modal';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

export default function BottomSection() {
    const router = useRouter();

    const searchParams = useSearchParams();
    const choanNo = searchParams.get('choanNo')

    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

    // 이력관리
    // TODO: API 연동 필요
    const {
        data: proposalDetailHistory,
    } = useQuery({
        queryKey: ['standard-prepare-draft-history', choanNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/history`;
            const response = await axios.post(apiUrl, {
                choanNo
            });

            return response.data.body;
        },
        select: (data) => data.historyList.map((item) => ({
            ...item,
            state: item.dealingName,
            date: item.chuchuDate,
            content: item.content,
            id: item.primarykeyField
        })),
        enabled: !!choanNo
    });

    const onClickListButton = () => {
        router.push('/stc/standardizationDrive/draftingStandards');
    };
    const onOpenHistoryModal = () => {
        setIsHistoryModalOpen(true);
    };
    const onClickDraftDoneButton = () => {
        //TODO: 클릭 시 해당 데이터의 상태값 초안작성완료 변경 기능
    };

    const onClickSaveButton = () => {
        if (window.confirm('저장 하시겠습니까?')) {
            //TODO: 입력된 데이터 저장 (상태값 변경 X)
        }
    };
    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,
                    mt: `mt-0`,
                    left: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickListButton}>
                                목록
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onOpenHistoryModal}>
                                이력관리
                            </Button>
                        </>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onClickDraftDoneButton}>
                                초안작성완료
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                                저장
                            </Button>
                        </>
                    ),
                }}
            />

            {isHistoryModalOpen && <HistoryModal onClose={setIsHistoryModalOpen} />}
        </>
    );
}
