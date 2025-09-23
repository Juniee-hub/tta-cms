import React, { SetStateAction, useState } from 'react';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import TitleLeftTable from '../table/TitleLeftTable/TitleLeftTable';
import DataContent from '../table/content/DataContent';
import FileDownload from '../../common/form/FileDownload';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function MemberApprovalInfoModal({ onClose }: Props) {
    const Table = () => {
        const TABLE_DATA = [
            [
                {
                    title: { width: `w-[210px]`, title: `성명`, className: `font-semibold` },
                    content: <DataContent>홍길동</DataContent>,
                },
                {
                    title: { width: `w-[210px]`, title: `E-mail`, className: `font-semibold` },
                    content: <DataContent></DataContent>,
                },
            ],
            [
                {
                    title: { width: `w-[210px]`, title: `소속 업체명`, className: `font-semibold` },
                    content: <DataContent>업체명</DataContent>,
                },
                {
                    title: { width: `w-[210px]`, title: `부서`, className: `font-semibold` },
                    content: <DataContent>공항 사업 본부</DataContent>,
                },
            ],
            [
                {
                    title: { width: `w-[210px]`, title: `직책`, className: `font-semibold` },
                    content: <DataContent>직책</DataContent>,
                },
                {
                    title: { width: `w-[210px]`, title: `전문 분야`, className: `font-semibold` },
                    content: <DataContent>통신 설비</DataContent>,
                },
            ],
            [
                {
                    title: { width: `w-[210px]`, title: `핸드폰`, className: `font-semibold` },
                    content: <DataContent></DataContent>,
                },
                {
                    title: { width: `w-[210px]`, title: `전화번호`, className: `font-semibold` },
                    content: <DataContent></DataContent>,
                },
            ],
            [
                {
                    title: { width: `w-[210px]`, title: `우편번호`, className: `font-semibold` },
                    content: <DataContent></DataContent>,
                },
                {
                    title: { width: `w-[210px]`, title: `주소`, className: `font-semibold` },
                    content: <DataContent></DataContent>,
                },
            ],
            {
                title: { width: `w-[210px]`, title: `희망 활동 위원회`, className: `font-semibold` },
                content: (
                    <div className="flex items-center">
                        <DataContent className="w-[404px]  px-6 py-2.5">PG</DataContent>
                        <DataContent className="w-[404px]  px-6 py-2.5">WG</DataContent>
                    </div>
                ),
                contentClassName: `p-0`,
            },
            {
                title: { width: `w-[210px]`, title: `신청 사유`, className: `font-semibold` },
                content: <DataContent></DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `경력`, className: `font-semibold` },
                content: (
                    <div className="flex items-center gap-[12px]">
                        <DataContent>40년</DataContent>
                        <FileDownload file={new File(['Hello World'], 'Test 기업 이력서.pdf', { type: 'application/pdf' })} />
                    </div>
                ),
            },
        ];
        return <TitleLeftTable data={TABLE_DATA} variant="blue" />;
    };

    const Content = () => {
        return <Table />;
    };

    const Bottom = () => {
        return (
            <>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="default"
                    onClick={() => {
                        onClose(false);
                    }}
                >
                    닫기
                </Button>
            </>
        );
    };

    return <Modal title="" onClose={onClose} width="w-[1268px]" content={<Content />} bottom={<Bottom />} />;
}
