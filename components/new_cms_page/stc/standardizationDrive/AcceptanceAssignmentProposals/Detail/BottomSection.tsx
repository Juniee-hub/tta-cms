'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { AddRequestModal, PrintModal, HistoryModal } from '@/components/new_cms/stc/modal';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { useMutation, useQuery } from '@tanstack/react-query';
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
        data: proposalDetailDescPrint,
    } = useQuery({
        queryKey: ['standard-submit-proposal-detail-desc-print', pk, proposeNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/dtl/desc/print`;
            const response = await axios.post(apiUrl, {
                pk,
                proposeNo,
                // 상세조회
                printSel: 'propose'
            });

            return response.data.body;
        },
    });

    // 이력관리
    const {
        data: proposalDetailHistory,
    } = useQuery({
        queryKey: ['standard-submit-proposal-detail-history', pk, proposeNo],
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

    const { mutateAsync: addRequestMutation } = useMutation({
        mutationFn: async (requestReason: string) => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/dtl/desc/print/supplement`;
            const response = await axios.post(apiUrl, {
                pk,
                proposeNo,
                requestReason,
            });
            return response.data.body;
        },
    })


    // 일괄출력을 위한 데이터 초기화
    useEffect(() => {
        if (!proposalDetailDescPrint) return;

        setPrintData({
            comName: proposalDetailDescPrint.comName,
            proposeMan: proposalDetailDescPrint.proposeMan,
            tel: proposalDetailDescPrint.proposeTel,
            fax: proposalDetailDescPrint.proposeFax,
            email: proposalDetailDescPrint.email,
            address: proposalDetailDescPrint.proposeAddress,
            krName: proposalDetailDescPrint.proposeName,
            enName: proposalDetailDescPrint.proposeNameEng,
            kindStd: proposalDetailDescPrint.kindStd,
            nameType: '-',
            related: '-',
            infoName: '',
            infoDate: '',
            logoDate: '',
            logoToName: '',
            proposeDate: proposalDetailDescPrint.proposeDate,
            entryName: proposalDetailDescPrint.entryName,
        })

    }, [proposalDetailDescPrint])

    const handleRequestSave = async (requestReason: string) => {
        const result = await addRequestMutation(requestReason);
        if (result) {
            setIsAddRequestModalOpen(false);
        }
    }

    const onClickListButton = () => {
        router.push('/apps/STC/standardizationDrive/acceptanceAssignmentProposals');
    };

    const onClickAddRequestButton = () => {
        setIsAddRequestModalOpen(true);
    };

    const onOpenPrintModal = () => {
        setIsPrintModalOpen(true);
    };

    const onOpenHistoryModal = () => {
        setIsHistoryModalOpen(true);
    };

    const onClickDeleteButton = () => {
        if (window.confirm('삭제하시겠습니까?')) {
            //TODO: 해당 데이터 삭제
        }
    };
    const onClickRegisterButton = () => {
        if (window.confirm('접수 하시겠습니까?')) {
            //TODO: 해당 제안서의 상태값 ‘접수’ 상태값으로 변경- ( 과제제안 검토 처리 에서 해당 데이터 확인 가능)
        }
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
                            <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={onClickDeleteButton}>
                                삭제
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onClickAddRequestButton}>
                                보완요청
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="bgBlue" onClick={onClickRegisterButton}>
                                접수
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                                저장
                            </Button>
                        </>
                    ),
                }}
            />

            {isAddRequestModalOpen && <AddRequestModal onSave={handleRequestSave} onClose={setIsAddRequestModalOpen} />}
            {isHistoryModalOpen && <HistoryModal onClose={setIsHistoryModalOpen} list={proposalDetailHistory} />}
            {isPrintModalOpen && printData && <PrintModal printData={printData} onClose={setIsPrintModalOpen} />}
        </>
    );
}
