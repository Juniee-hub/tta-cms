'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Modal from '@/components/new_cms/bpt/modal';
import CertificateModal from '@/components/new_cms/bpt/modal/CertificateModal';
import EditModal from '@/components/new_cms/bpt/modal/EditModal';
import EmailModal from '@/components/new_cms/bpt/modal/EmailModal';
import HistoryModal from '@/components/new_cms/bpt/modal/HistoryModal';
import TableTitle from '@/components/new_cms/bpt/table/tableA/TableTitle';
import Content from '@/components/new_cms/bpt/table/tableC/Content';
import TitleCell from '@/components/new_cms/bpt/table/tableC/TitleCell';
import TitleCellD from '@/components/new_cms/bpt/table/tableD/TitleCellD';
import TableEHeaderCell from '@/components/new_cms/bpt/table/tableE/TableEHeaderCell';
import TableErowCell from '@/components/new_cms/bpt/table/tableE/TableErowCell';
import Textarea from '@/components/new_cms/common/form/Textarea';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { Modal as ModalAntd } from 'antd';
import dayjs from 'dayjs';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useMemo, useState } from 'react';

export const changeGradeShareNumber = (number) => {
    let gradeShareNumber = 0;
    switch (number) {
        case number >= 30:
            gradeShareNumber = 1;
            break;
        case number >= 3 && number < 30:
            gradeShareNumber = 2;
            break;
        case (number = 2):
            gradeShareNumber = 3;
            break;
        case (number = 1):
            gradeShareNumber = 4;
            break;
        default:
            gradeShareNumber = 0.5;
            break;
    }

    return gradeShareNumber;
};

export default function ParticipantForm() {
    const router = useRouter();
    type ModalType = 'edit' | 'history' | 'certificate' | 'mail' | null;
    const usePath = usePathname();
    const participantId = usePath?.split('/').slice(-1)[0];

    const [openModal, setOpenModal] = useState<ModalType>(null);

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

    const dataFetchEnable = !!participantId && !isNaN(Number(participantId));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['participation-status', 'detail', participantId],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/participant-status/${participantId}`);
            return data.result;
        },
        enabled: dataFetchEnable,
    });

    const { data: feeData } = useQuery({
        queryKey: ['participation-status', 'fee', participantId],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/part_fee/${participantId}`);
            return data.result;
        },
        enabled: dataFetchEnable,
    });

    const modalInfoData = useMemo(() => {
        if (!rawData) return [];
        return [
            { title: 'No', content: rawData.no },
            { title: '회사(단체)명', content: rawData.companyName },
            { title: '주소', content: rawData.address },
            { title: '대표자명', content: rawData.repName },
            { title: '사업 참가일', content: dayjs(rawData.joinDate).format('YYYY-MM-DD') },
            { title: '기간', content: `${dayjs(rawData.joinDate).format('YYYY-MM-DD')} ~ ${dayjs(rawData.joinDate).format('YYYY-12-31')}` },
            { title: '사업참가구분', content: rawData.participationType },
            { title: '분담등급', content: `${changeGradeShareNumber(feeData?.contributionAmount) >= 1 ? changeGradeShareNumber(feeData?.contributionAmount) + '등급' : '등급없음'}` },
        ];
    }, [rawData, feeData]);

    useEffect(() => {
        const onEsc = (e: KeyboardEvent) => e.key === 'Escape' && setOpenModal(null);
        window.addEventListener('keydown', onEsc);
        return () => window.removeEventListener('keydown', onEsc);
    }, []);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onPageChange = (pageNumber: number) => {
        //TODO: 이력 확인 모달 페이지 이벤트 추가
    };

    const onMoveList = () => {
        router.back();
    };

    const onModifyStatus = () => {
        ModalAntd.confirm({
            title: '알림',
            content: '수정 하시겠습니까?',
            onOk: () => {
                //TODO: 수정사항 저장 및 이력에 자동 추가
            },
            okText: '확인',
            cancelText: '취소',
        });
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <TableTitle title="상태 변화정보" />
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="회원명" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text={rawData.repName} />
                    </div>
                </div>
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="활동현황" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text={rawData.description} />
                    </div>
                </div>
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="투표권" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text="투표권 상실" />
                    </div>
                    <TitleCell title="자격" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text={rawData.participationType} />
                    </div>
                </div>
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="탈퇴" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text="미적용" />
                    </div>
                    <TitleCell title="제명" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text="미적용" />
                    </div>
                </div>
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="상태 변화 이력 정보" />
                    <div className="flex grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                        <div className="flex w-full">
                            <div className="flex w-full flex-col border-r border-[#e6e8ea]">
                                <TableEHeaderCell title={'이전 상태'} />
                                {rawData.history.map((con, idx) => {
                                    return (
                                        <>
                                            <TableErowCell content={con.oldStatus} key={con + idx} />
                                        </>
                                    );
                                })}
                            </div>
                            <div className="flex w-full flex-col border-r border-[#e6e8ea]">
                                <TableEHeaderCell title={'새로운 상태'} />
                                {rawData.history.map((con, idx) => {
                                    return (
                                        <>
                                            <TableErowCell content={con.newStatus} key={con + idx} />
                                        </>
                                    );
                                })}
                            </div>
                            <div className="flex w-full flex-col border-r border-[#e6e8ea]">
                                <TableEHeaderCell title={'날짜'} />
                                {rawData.history.map((con, idx) => {
                                    return (
                                        <>
                                            <TableErowCell content={dayjs(con.createdAt).format('YYYY-MM-DD')} key={con + idx} />
                                        </>
                                    );
                                })}
                            </div>
                            <div className="flex w-full flex-col border-r border-[#e6e8ea]">
                                <TableEHeaderCell title={'이력'} />
                                {rawData.history.map((con, idx) => {
                                    return (
                                        <>
                                            <TableErowCell content={con.description} key={con + idx} />
                                        </>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="상태 변화 정보 편집" />
                    <div className="flex grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                        <Button width="w-[86px]" fontWeight="bold" variant="navy" onClick={() => setOpenModal('edit')}>
                            편집
                        </Button>
                    </div>
                </div>
            </div>
            <TableTitle title="비고" />
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCellD title="회사(단체명)" />
                    <div className="flex grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                        <Textarea className="h-[110px]" />
                    </div>
                </div>
            </div>

            <section className="mt-[34px] flex items-center justify-between self-stretch">
                <Button width="w-[140px]" fontWeight="bold" variant="default" onClick={onMoveList}>
                    이전화면
                </Button>
                <div className="flex items-center gap-3">
                    <Button width="w-[140px]" fontWeight="bold" variant="blue" onClick={() => setOpenModal('history')}>
                        이력 확인
                    </Button>
                    <Button width="w-[140px]" fontWeight="bold" variant="bgBlue" onClick={() => setOpenModal('certificate')}>
                        사업참가증 확인
                    </Button>
                    <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onModifyStatus}>
                        수정
                    </Button>
                </div>
            </section>
            {openModal === 'edit' && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setOpenModal(null);
                    }}
                    title={'상태변화정보 관리'}
                >
                    <></>
                    <EditModal
                        companyName={rawData.companyName}
                        onClose={() => {
                            setOpenModal(null);
                        }}
                        onSendMail={() => {
                            setOpenModal('mail');
                        }}
                        partId={participantId}
                    />
                </Modal>
            )}
            {openModal === 'history' && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setOpenModal(null);
                    }}
                    title={'이력사항'}
                >
                    <HistoryModal
                        selectedRows={selectedRows}
                        handleRowSelect={handleRowSelect}
                        totalCount={10}
                        currentPage={currentPage}
                        onPageChange={onPageChange}
                        renderCount={10}
                        participantId={participantId}
                    />
                </Modal>
            )}
            {openModal === 'certificate' && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setOpenModal(null);
                    }}
                    title={'사업참가확인증'}
                >
                    <CertificateModal modalData={modalInfoData} />
                </Modal>
            )}
            {openModal === 'mail' && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setOpenModal(null);
                    }}
                    title={'메일발송'}
                >
                    <EmailModal
                        onGoBack={() => {
                            setOpenModal(null);
                        }}
                    />
                </Modal>
            )}
        </>
    );
}
