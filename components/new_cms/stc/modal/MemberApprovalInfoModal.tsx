import React, { SetStateAction } from 'react';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';
import { TitleLeftTable, DataContent } from '../table';
import FileDownload from '../../common/form/FileDownload';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

interface Props {
    peCode: string
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function MemberApprovalInfoModal({ peCode, onClose }: Props) {

    const {
        data: committeeApprovalPerconInfo,
    } = useQuery({
        queryKey: ['committee', 'committee-approval', 'percon-info', peCode],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/committee/committee-approval/person-info`;
            const response = await axios.post(apiUrl, {
                peCode
            });

            return response.data.body;
        },
    });


    const Table = () => {
        const TABLE_DATA = [
            [
                {
                    title: { width: `w-[210px]`, title: `성명`, className: `font-semibold` },
                    content: <DataContent>{committeeApprovalPerconInfo?.korName}</DataContent>,
                },
                {
                    title: { width: `w-[210px]`, title: `E-mail`, className: `font-semibold` },
                    content: <DataContent>{committeeApprovalPerconInfo?.email}</DataContent>,
                },
            ],
            [
                {
                    title: { width: `w-[210px]`, title: `소속 업체명`, className: `font-semibold` },
                    content: <DataContent>{committeeApprovalPerconInfo?.companyName}</DataContent>,
                },
                {
                    title: { width: `w-[210px]`, title: `부서`, className: `font-semibold` },
                    content: <DataContent>{committeeApprovalPerconInfo?.dept}</DataContent>,
                },
            ],
            [
                {
                    title: { width: `w-[210px]`, title: `직책`, className: `font-semibold` },
                    content: <DataContent>{committeeApprovalPerconInfo?.position}</DataContent>,
                },
                {
                    title: { width: `w-[210px]`, title: `전문 분야`, className: `font-semibold` },
                    content: <DataContent>-</DataContent>,
                },
            ],
            [
                {
                    title: { width: `w-[210px]`, title: `핸드폰`, className: `font-semibold` },
                    content: <DataContent>{committeeApprovalPerconInfo?.handphone}</DataContent>,
                },
                {
                    title: { width: `w-[210px]`, title: `전화번호`, className: `font-semibold` },
                    content: <DataContent>{committeeApprovalPerconInfo?.tel}</DataContent>,
                },
            ],
            [
                {
                    title: { width: `w-[210px]`, title: `우편번호`, className: `font-semibold` },
                    content: <DataContent>{committeeApprovalPerconInfo?.zipcode}</DataContent>,
                },
                {
                    title: { width: `w-[210px]`, title: `주소`, className: `font-semibold` },
                    content: <DataContent>{committeeApprovalPerconInfo?.address}</DataContent>,
                },
            ],
            {
                title: { width: `w-[210px]`, title: `희망 활동 위원회`, className: `font-semibold` },
                content: (
                    <div className="flex items-center">
                        <DataContent className="w-[404px]  px-6 py-2.5">{committeeApprovalPerconInfo?.commitName}</DataContent>
                    </div>
                ),
                contentClassName: `p-0`,
            },
            {
                title: { width: `w-[210px]`, title: `신청 사유`, className: `font-semibold` },
                content: <DataContent>{committeeApprovalPerconInfo?.changeSectionNm}</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `경력`, className: `font-semibold` },
                content: (
                    <div className="flex items-center gap-[12px]">
                        <DataContent>-</DataContent>
                        {/* <FileDownload file={new File(['Hello World'], 'Test 기업 이력서.pdf', { type: 'application/pdf' })} /> */}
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
