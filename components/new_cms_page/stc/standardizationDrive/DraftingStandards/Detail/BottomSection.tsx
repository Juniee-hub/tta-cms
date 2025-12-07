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
    const {
        data: proposalDetailHistory,
        isLoading: isHistoryLoading,
        error: historyError,
    } = useQuery({
        queryKey: ['standard-prepare-draft-history', choanNo],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/prepare-draft/history`;
                const response = await axios.post(apiUrl, {
                    choanNo
                });

                // 응답 코드 확인
                if (response.data.code === 400 || response.data.header?.code === 400) {
                    console.warn('이력 데이터가 없습니다:', response.data);
                    return null;
                }

                // 성공 응답인 경우 body 반환
                if (response.data.header?.code === 200 || response.data.code === 200) {
                    return response.data.body;
                }

                return response.data.body || response.data;
            } catch (error: any) {
                // 400 에러인 경우 빈 배열 반환 (이력이 없는 경우로 처리)
                if (error.response?.status === 400) {
                    console.warn('이력 데이터가 없습니다:', error.response?.data);
                    return null;
                }
                throw error;
            }
        },
        select: (data) => {
            // 데이터가 없는 경우 빈 배열 반환
            if (!data) {
                return [];
            }

            // API 응답이 배열인 경우
            if (Array.isArray(data)) {
                return data.map((item, idx) => ({
                    state: item.meetName || item.dealingName || item.state || '',
                    date: item.changeDate ? item.changeDate.split(' ')[0] : (item.chuchuDate ? item.chuchuDate.split(' ')[0] : ''),
                    content: item.changeCause || item.content || '',
                    id: item.choanNo || item.id || idx.toString()
                }));
            }
            // API 응답이 historyList를 포함하는 경우
            if (data.historyList && Array.isArray(data.historyList)) {
                return data.historyList.map((item, idx) => ({
                    state: item.meetName || item.dealingName || item.state || '',
                    date: item.changeDate ? item.changeDate.split(' ')[0] : (item.chuchuDate ? item.chuchuDate.split(' ')[0] : ''),
                    content: item.changeCause || item.content || '',
                    id: item.choanNo || item.primarykeyField || item.id || idx.toString()
                }));
            }
            // 단일 객체인 경우 배열로 변환
            return [{
                state: data.meetName || data.dealingName || data.state || '',
                date: data.changeDate ? data.changeDate.split(' ')[0] : (data.chuchuDate ? data.chuchuDate.split(' ')[0] : ''),
                content: data.changeCause || data.content || '',
                id: data.choanNo || data.primarykeyField || data.id || '0'
            }];
        },
        enabled: !!choanNo,
        retry: false, // 400 에러는 재시도하지 않음
    });

    const onClickListButton = () => {
        router.push('/apps/STC/standardizationDrive/draftingStandards');
    };
    const onOpenHistoryModal = () => {
        setIsHistoryModalOpen(true);
    };
    const onClickDraftDoneButton = () => {
        //TODO: 클릭 시 해당 데이터의 상태값 초안작성완료 변경 기능
    };

    const onClickSaveButton = async () => {
        if (!window.confirm('저장 하시겠습니까?')) {
            return;
        }

        // MainTableSection에서 폼 데이터를 가져오기 위해 이벤트 발생
        const saveEvent = new CustomEvent('prepareDraftSave');
        window.dispatchEvent(saveEvent);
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

            {isHistoryModalOpen && <HistoryModal onClose={setIsHistoryModalOpen} list={proposalDetailHistory || []} />}
        </>
    );
}
