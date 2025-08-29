'use client';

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
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useState } from 'react';

const mockData = [
    { title: `종류`, content: [`자격`, `투표권`, `납입`] },
    { title: `구분`, content: [`자격정지`, `투표권 상실`, `납입유예`] },
    { title: `날짜`, content: [`YYYY-MM-DD`, `YYYY-MM-DD`, `YYYY-MM-DD`] },
    { title: `이력`, content: [`일괄처리`, `일괄처리`, `일괄처리`] },
    { title: `처리일시`, content: [`YYYY-MM-DD HH:MM`, `YYYY-MM-DD HH:MM`, `YYYY-MM-DD HH:MM`] },
];

export default function ParticipantForm() {
    const router = useRouter();
    type ModalType = 'edit' | 'history' | 'certificate' | 'mail' | null;
    const usePath = usePathname();
    const participantId = usePath?.split('/').slice(-1)[0];

    const [openModal, setOpenModal] = useState<ModalType>(null);

    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;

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
        const isConfirmed = window.confirm('‘수정 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 수정사항 저장 및 이력에 자동 추가
        }
    };
    return (
        <>
            <TableTitle title="상태 변화정보" />
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="회원명" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text="회원명" />
                    </div>
                </div>
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="활동현황" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text="자격정지 90 이상되어 활동중지 되었습니다." />
                    </div>
                </div>
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="투표권" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text="투표권 상실" />
                    </div>
                    <TitleCell title="자격" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text="자격정지(YYYY-MM-DD)" />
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
                            {mockData.map((item, idx) => (
                                <div className="flex w-full flex-col border-r border-[#e6e8ea]" key={item.title + idx}>
                                    <TableEHeaderCell title={item.title} />
                                    {item.content.map((con, idx) => (
                                        <TableErowCell content={con} key={con + idx} />
                                    ))}
                                </div>
                            ))}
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
                        onClose={() => {
                            setOpenModal(null);
                        }}
                        onSendMail={() => {
                            setOpenModal('mail');
                        }}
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
                    <CertificateModal />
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
