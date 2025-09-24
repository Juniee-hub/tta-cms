import Button from '@/components/ui/new-cms/Button';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { Upload, UploadFile } from 'antd';
import LoadingDialog from '@/components/common/form/Loading';
import React from 'react';

interface Props {
    onClose: () => void;
    applySeq: number | null;
}

const keyMappingData = {
    comKorName: '기관명',
    position: '직급/직책',
    phone: '연락처',
    email: '이메일',
    notes: '비고',
    files: '첨부파일',
};

// File Data
type File = {
    fileId: number;
    fileNm: string;
    fileUrl: string;
};

type DataDetail = {
    comKorName: string;
    position: string;
    phone: string;
    email: string;
    notes: string | null;
};

type Data = {
    before: DataDetail;
    after: DataDetail;
    files: File[];
};

const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
const files = [mockFile, mockFile, mockFile];

// TODO: 현재는 대시보드와 데이터가 달라 임시로 데이터를 추가해놨지만 추후 데이터 조회 api 연결 후 데이터 변경 필요  ex ) 라벨, 변경 전, 변경 후 등
const AffiliationChangeModalContent = ({ applySeq, onClose }: Props) => {
    //NEW
    const fileBaseUrl = process.env.NEXT_PUBLIC_3GPP_API_URL?.replace('/api/v1/cms', '');

    const { data: apiData, isLoading } = useQuery({
        queryKey: ['member-applys-company', applySeq],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/member-applys/company/${applySeq}`;
            const response = await axios.get(apiUrl);

            return response.data;
        },
        enabled: !!applySeq,
        select: (response) => response.data as Data,
    });

    const uploadFiles: UploadFile[] =
        apiData?.files?.map((file) => ({
            uid: file.fileId.toString(),
            name: file.fileNm,
            status: 'done',
            url: `${fileBaseUrl}` + file.fileUrl,
        })) || [];

    const mappedData = {
        comKorName: [apiData?.before.comKorName || '', apiData?.after.comKorName || ''],
        position: [apiData?.before.position || '', apiData?.after.position || ''],
        email: [apiData?.before.email || '', apiData?.after.email || ''],
        phone: [apiData?.before.phone || '', apiData?.after.phone || ''],
        notes: ['', apiData?.after.notes || ''],
        files: uploadFiles,
    };

    const modalData = Object.entries(mappedData).map(([key, value]) => ({
        label: keyMappingData[key as keyof typeof keyMappingData],
        beforeValue: String(value[0]),
        afterValue: String(value[1]),
    }));

    if (isLoading) return <LoadingDialog isLoading={true}></LoadingDialog>;

    return (
        <>
            <div className=" border-t border-[#052561]" />
            <div className="flex h-12 w-full bg-[#ECF2FE]">
                <div className="w-[180px]" />
                <div className="flex flex-[1_0_0] items-center justify-center  text-center text-[15px] font-bold *:flex-[1_0_0] *:px-5">
                    <h2>변경 전</h2>
                    <h2>변경 후</h2>
                </div>
            </div>
            {modalData.map(({ label, beforeValue, afterValue }) => (
                <div className="flex border-b border-[#CDD1D0] text-[15px] *:px-6 *:py-[10px]" key={label}>
                    <h3 className="w-[180px] bg-[#D8E5FD] font-semibold text-[#052561]">{label}</h3>
                    {label !== '비고' && label !== '첨부파일' && (
                        <>
                            <p className="flex-[1_0_0] font-medium">{String(beforeValue)}</p>
                            <p className="flex-[1_0_0] font-medium">{String(afterValue)}</p>
                        </>
                    )}
                    {label === '비고' && <p className="flex-[1_0_0] font-medium">{String(afterValue)}</p>}
                    {label === '첨부파일' && (
                        <div className="w-[520px]">
                            <Upload
                                multiple={true}
                                beforeUpload={() => false} // 파일이 자동으로 업로드되는 것을 막음
                                fileList={uploadFiles} // react-hook-form의 값으로 파일 목록을 설정
                            />
                        </div>
                    )}
                </div>
            ))}
            <div className="flex justify-center pt-6">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
            </div>
        </>
    );
};

export default AffiliationChangeModalContent;
