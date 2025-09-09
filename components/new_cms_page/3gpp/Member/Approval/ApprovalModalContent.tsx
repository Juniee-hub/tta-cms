'use client';

import Button from '@/components/ui/new-cms/Button';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import dayjs from 'dayjs';
import { Upload, UploadFile } from 'antd';
import React from 'react';

interface Props {
    onClose: () => void;
    applySeq: number | null;
}

const keyMappingData = {
    adminId: '아이디',
    name: '이름',
    email: '이메일',
    affiliation: '소속',
    department: '부서',
    position: '직위',
    lastLoginDate: '최근 접속일',
    applyDate: '신청일',
    state: '상태',
};

// File Data
type File = {
    fileId: number;
    fileNm: string;
    fileUrl: string;
};

// Api Data
type Data = {
    creator: string;
    updater: string;
    createdDate: string;
    updatedDate: string;
    potShowFlag: string;
    isUsed: string;
    isDeleted: string;
    applySeq: number;
    memberId: string;
    applyType: string;
    status: string;
    userId: string;
    korName: string;
    engName: string;
    dept: string;
    position: string;
    career: string;
    subjectPart: string;
    phone: string;
    email: string;
    registerDay: string;
    comCode: string;
    comKorName: string;
    comEngName: string;
    rejectMemo: string;
    notes: string;
    applyDate: string;
    reApplyYn: string;
    files: File[]; // <<-- 역시 `type`으로 정의된 배열 타입
};

const ApprovalModalContent = ({ onClose, applySeq }: Props) => {
    console.log('apply seq :', applySeq);
    //NEW
    const { data: apiData, isLoading } = useQuery({
        queryKey: ['member-applys', applySeq],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/member-applys/${applySeq}`;
            const response = await axios.get(apiUrl);

            return response.data;
        },
        enabled: !!applySeq,
        select: (responseData) => responseData.data as Data,
    });
    const statusMapper = (status: string) => {
        let statusNm = '';
        switch (status) {
            case 'M1':
                statusNm = '대기';
                break;
            case 'M2':
                statusNm = '승인';
                break;
            case 'M3':
                statusNm = '반려';
                break;
            default:
        }
        return statusNm;
    };

    const mapToTableRowDataType = (data: Data) => {
        return {
            id: data.applySeq,
            adminId: data.userId,
            name: data.korName || '',
            email: data.email || '',
            affiliation: data.comKorName || '',
            department: data.dept || '',
            position: data.position || '',
            applyDate: dayjs(data.applyDate).format('YYYY-MM-DD HH:mm:ss'),
            state: statusMapper(data.status),
        };
    };
    const mappedData = apiData ? mapToTableRowDataType(apiData) : null;
    const uploadFiles: UploadFile[] =
        apiData?.files?.map((file) => ({
            uid: file.fileId.toString(),
            name: file.fileNm,
            status: 'done',
            url: file.fileUrl,
        })) || [];
    const { id, ...rest } = mappedData || {};
    const modalData = Object.entries(rest).map(([key, value]) => ({
        label: keyMappingData[key as keyof typeof keyMappingData],
        value: String(value),
    }));

    if (isLoading) return <LoadingDialog isLoading={true}></LoadingDialog>;

    return (
        <>
            <div className=" border-t border-[#052561]" />
            {modalData.map(({ label, value }) => (
                <div className="flex border-b border-[#CDD1D0] text-[15px] *:px-6 *:py-[10px]" key={label}>
                    <h3 className="w-[180px] bg-[#ECF2FE] font-semibold text-[#052561]">{label}</h3>
                    <p className="flex-[1_0_0] font-medium">{String(value)}</p>
                </div>
            ))}
            <div className=" mt-5 border-t border-[#052561]" />
            <div className="flex border-b border-[#CDD1D0] text-[15px] *:px-6 *:py-[10px]">
                <h3 className="w-[180px] place-content-center bg-[#F4F5F6] font-semibold">첨부파일</h3>
                <Upload
                    multiple={true}
                    beforeUpload={() => false} // 파일이 자동으로 업로드되는 것을 막음
                    fileList={uploadFiles} // react-hook-form의 값으로 파일 목록을 설정
                />
            </div>
            <div className="flex justify-center pt-6">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
            </div>
        </>
    );
};

export default ApprovalModalContent;
