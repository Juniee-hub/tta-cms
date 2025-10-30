'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import MemberApprovalInfoModal from '@/components/new_cms/stc/modal/MemberApprovalInfoModal';

export interface SearchType {
    cate: string;
    searchValue: string;
}

const TITLE = `위원 신청 목록`;

const MemberApplicationList = () => {
    const [isModalOpen, onOpenModal] = useState(false);
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onClickSelectAllButton = (ids: string[]) => {
        setSelectedRows(ids);
    };
    const onClickUnSelectAllButton = () => {
        setSelectedRows([]);
    };
    const onClickRowSelectButton = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`/stc/memberApproval/memberApplicationList?page=${pageNumber}`);
    };

    function onClickRejectButton() {
        if (window.confirm('거부하시겠습니까?')) {
            //TODO: 메일 발송 모듈 팝업
        }
    }
    function onClickDeleteButton() {
        if (window.confirm('삭제하시겠습니까?')) {
            //TODO: 삭제 이벤트 추가
        }
    }
    function onClickApprovalButton() {
        if (window.confirm('승인하시겠습니까?')) {
            //TODO: 승인 이벤트 추가
        }
    }

    const mockData = [
        {
            사업참가자명: `대구대학교`,
            event: { data: `홍길동`, onClick: () => onOpenModal(true), className: `font-normal` },
            직책: '전문위원',
            '신청 위원회': `CPS 프로젝트그룹(PG609)`,
            구분: `일반위원`,
            신청내용: `신청`,
            신청일: `YYYY-MM-DD`,
            isProcessed: { onReject: onClickRejectButton, onDelete: onClickDeleteButton, onApprove: onClickApprovalButton },
        },
        {
            사업참가자명: `호서대학교`,
            event: { data: `홍길동`, onClick: () => onOpenModal(true), className: `font-normal` },
            직책: '단장',
            '신청 위원회': `CPS 프로젝트그룹(PG609)`,
            구분: `참관인`,
            신청내용: `탈퇴`,
            신청일: `YYYY-MM-DD`,
            isProcessed: { onReject: onClickRejectButton, onDelete: onClickDeleteButton, onApprove: onClickApprovalButton },
        },
        {
            사업참가자명: `아주대학교`,
            event: { data: `홍길동`, onClick: () => onOpenModal(true), className: `font-normal` },
            직책: '책임',
            '신청 위원회': `CPS 프로젝트그룹(PG609)`,
            구분: `일반위원`,
            신청내용: `신청`,
            신청일: `YYYY-MM-DD`,
            isProcessed: { onReject: onClickRejectButton, onDelete: onClickDeleteButton, onApprove: onClickApprovalButton },
        },
        {
            사업참가자명: `안전행정부`,
            event: { data: `홍길동`, onClick: () => onOpenModal(true), className: `font-normal` },
            직책: '팀장',
            '신청 위원회': `CPS 프로젝트그룹(PG609)`,
            구분: `참관인`,
            신청내용: `탈퇴`,
            신청일: `YYYY-MM-DD`,
            isProcessed: { onReject: onClickRejectButton, onDelete: onClickDeleteButton, onApprove: onClickApprovalButton },
        },
        {
            사업참가자명: `대구대학교`,
            event: { data: `홍길동`, onClick: () => onOpenModal(true), className: `font-normal` },
            직책: '전문위원',
            '신청 위원회': `CPS 프로젝트그룹(PG609)`,
            구분: `일반위원`,
            신청내용: `신청`,
            신청일: `YYYY-MM-DD`,
            isProcessed: { onReject: onClickRejectButton, onDelete: onClickDeleteButton, onApprove: onClickApprovalButton },
        },
        {
            사업참가자명: `대구대학교`,
            event: { data: `홍길동`, onClick: () => onOpenModal(true), className: `font-normal` },
            직책: '전문위원',
            '신청 위원회': `CPS 프로젝트그룹(PG609)`,
            구분: `참관인`,
            신청내용: `탈퇴`,
            신청일: `YYYY-MM-DD`,
            isProcessed: { onReject: onClickRejectButton, onDelete: onClickDeleteButton, onApprove: onClickApprovalButton },
        },
        {
            사업참가자명: `대구대학교`,
            event: { data: `홍길동`, onClick: () => onOpenModal(true), className: `font-normal` },
            직책: '수석',
            '신청 위원회': `CPS 프로젝트그룹(PG609)`,
            구분: `일반위원`,
            신청내용: `신청`,
            신청일: `YYYY-MM-DD`,
            isProcessed: { onReject: onClickRejectButton, onDelete: onClickDeleteButton, onApprove: onClickApprovalButton },
        },
        {
            사업참가자명: `대구대학교`,
            event: { data: `홍길동`, onClick: () => onOpenModal(true), className: `font-normal` },
            직책: '프로',
            '신청 위원회': `CPS 프로젝트그룹(PG609)`,
            구분: `참관인`,
            신청내용: `탈퇴`,
            신청일: `YYYY-MM-DD`,
            isProcessed: { onReject: onClickRejectButton, onDelete: onClickDeleteButton, onApprove: onClickApprovalButton },
        },
        {
            사업참가자명: `대구대학교`,
            event: { data: `홍길동`, onClick: () => onOpenModal(true), className: `font-normal` },
            직책: '전문위원',
            '신청 위원회': `CPS 프로젝트그룹(PG609)`,
            구분: `일반위원`,
            신청내용: `신청`,
            신청일: `YYYY-MM-DD`,
            isProcessed: { onReject: onClickRejectButton, onDelete: onClickDeleteButton, onApprove: onClickApprovalButton },
        },
        {
            사업참가자명: `대구대학교`,
            event: { data: `홍길동`, onClick: () => onOpenModal(true), className: `font-normal` },
            직책: '대표',
            '신청 위원회': `CPS 프로젝트그룹(PG609)`,
            구분: `참관인`,
            신청내용: `탈퇴`,
            신청일: `YYYY-MM-DD`,
            isProcessed: { onReject: onClickRejectButton, onDelete: onClickDeleteButton, onApprove: onClickApprovalButton },
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    const ids = mockDataWithId.map((item) => item.id);

    return (
        <>
            <Title>{TITLE}</Title>
            <TableSection
                mockData={mockDataWithId}
                ids={ids}
                selectedRows={selectedRows}
                onClickRowSelectButton={onClickRowSelectButton}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
                totalCount={10}
            />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={10}
                totalCount={30}
                ids={ids}
                onClickSelectAllButton={onClickSelectAllButton}
                onClickUnSelectAllButton={onClickUnSelectAllButton}
            />
            {isModalOpen && <MemberApprovalInfoModal onClose={() => onOpenModal(false)} />}
        </>
    );
};

export default MemberApplicationList;
