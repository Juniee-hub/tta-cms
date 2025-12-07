'use client';
import { cn } from '@/lib/utils';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { AddRequestModal, HistoryModal, PrintModal } from '@/components/new_cms/stc/modal';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { PrintData } from '@/components/new_cms/stc/modal/PrintModal';

export default function BottomSection() {
    const router = useRouter();
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
    const [isAddRequestModalOpen, setIsAddRequestModalOpen] = useState(false);
    const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
    const [printData, setPrintData] = useState<PrintData>();


    const searchParams = useSearchParams();
    const pk = searchParams.get('pk');
    const proposeNo = searchParams.get('proposeNo');

    // 일괄출력
    const {
        data: adoptTaskDetailAll,
    } = useQuery({
        queryKey: ['standard-adopt-task-detail', pk, proposeNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/adopt-task/dtl`;
            const response = await axios.post(apiUrl, {
                pk,
                proposeNo,
                // 일괄출력
                printSel: 'all'
            });

            return response.data.body;
        },
        enabled: !!pk && !!proposeNo
    });

    // 이력관리
    // TOOD: API 연동 필요
    const {
        data: proposalDetailHistory,
    } = useQuery({
        queryKey: ['standard', 'submit-proposal', 'dtl', 'history', pk, proposeNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/dtl/history`;
            const response = await axios.post(apiUrl, {
                pk,
                proposeNo,
                // 상세조회
                printSel: 'propose'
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
    });

    // 일괄출력 데이터 초기화
    useEffect(() => {
        if (!adoptTaskDetailAll) {
            return;
        }

        setPrintData({
            comName: adoptTaskDetailAll.comName,
            proposeMan: adoptTaskDetailAll.proposeMan,
            tel: adoptTaskDetailAll.proposeTel,
            fax: adoptTaskDetailAll.proposeFax,
            email: adoptTaskDetailAll.proposeEmail,
            address: adoptTaskDetailAll.proposeAddress,
            krName: adoptTaskDetailAll.proposeName,
            enName: adoptTaskDetailAll.proposeNameEng,
            kindStd: adoptTaskDetailAll.kindAtd,
            nameType: adoptTaskDetailAll.korEng === 1 ? '국문' : '영문',
            related: adoptTaskDetailAll.cprYn === 'Y' ? '관련있음' : '관련없음',
            infoName: '',
            infoDate: '',
            logoDate: '',
            logoToName: '',
            proposeDate: adoptTaskDetailAll.proposeDate,
            entryName: adoptTaskDetailAll.entryName,



        })
    }, [adoptTaskDetailAll])

    const styles = { ctn: `flex justify-between items-center`, innerCtn: `flex items-center gap-3` };

    const onClickListButton = () => {
        router.push('/apps/STC/standardizationDrive/dealingTaskAdoption');
    };
    const onOpenPrintModal = () => {
        setIsPrintModalOpen(true);
    };
    const onOpenHistoryModal = () => {
        setIsHistoryModalOpen(true);
    };
    const onClickReviewResultButton = () => {
        //TODO: 해당 제안서의 작성된 검토결과서 조회 페이지 이동 기능
    };

    const onClickSaveButton = () => {
        if (window.confirm('저장 하시겠습니까?')) {
            //TODO: 저장 (연락책임자, 관리자용(신청방법) 저장용으로 상태값 변경 X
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
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onOpenPrintModal}>
                                일괄출력
                            </Button>
                        </>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onClickReviewResultButton}>
                                검토결과서
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                                저장
                            </Button>
                        </>
                    ),
                }}
            />

            {isAddRequestModalOpen && <AddRequestModal onClose={setIsAddRequestModalOpen} />}
            {isHistoryModalOpen && <HistoryModal onClose={setIsHistoryModalOpen} list={proposalDetailHistory} />}
            {isPrintModalOpen && printData && <PrintModal printData={printData} onClose={setIsPrintModalOpen} />}
        </>
    );
}
