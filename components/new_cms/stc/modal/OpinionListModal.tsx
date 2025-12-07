import React, { SetStateAction } from 'react';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '../table';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
    ideaNo: string;
    choanNo: string;
}

export default function OpinionListModal({ onClose, ideaNo, choanNo }: Props) {
    const {
        data: opinionList,
        isLoading,
    } = useQuery({
        queryKey: ['standard', 'collect-feedback', 'dtl', 'idea-write', 'list', ideaNo, choanNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/collect-feedback/dtl/idea-write/list`;
            const response = await axios.post(apiUrl, {
                ideaNo,
                choanNo
            }, {
                headers: {
                    'Content-Type': 'application/json;charset=UTF-8'
                }
            });

            return response.data.body || [];
        },
        enabled: !!ideaNo && !!choanNo
    });

    const columns = [
        { key: 'id', label: 'No', width: 'w-[100px]', className: `text-center` },
        { key: 'name', label: '제출자', width: 'w-full', className: `text-center` },
        { key: 'linkText', label: '의견항목', width: 'w-full', className: `text-center` },
        { key: 'date', label: '등록일', width: 'w-full', className: `text-center` },
        { key: 'fileDownload', label: '관련파일', width: 'w-[100px]', className: `text-center` },
    ];

    // API 응답 데이터를 테이블 형식에 맞게 변환
    const formattedData = (opinionList || []).map((item: any, idx: number) => ({
        id: String(idx + 1).padStart(2, '0'),
        name: item.userName || item.submitter || item.name || '',
        linkText: { link: `/의견상세페이지`, data: item.subject || item.opinionItem || item.opinionContent || '의견항목 명' },
        date: item.regDate || item.registerDate || item.date || 'YYYY-MM-DD',
        fileDownload: item.fileUrl || item.fileName ? {
            file: {
                name: item.fileName || 'file.pdf',
                url: item.fileUrl || ''
            }
        } : undefined,
    }));

    const Content = () => {
        if (isLoading) {
            return (
                <div className="flex justify-center items-center py-8">
                    <div>로딩 중...</div>
                </div>
            );
        }

        if (!formattedData || formattedData.length === 0) {
            return (
                <div className="flex justify-center items-center py-8">
                    <div>의견 제출 내역이 없습니다.</div>
                </div>
            );
        }

        return (
            <div className="flex flex-col gap-[24px]">
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] ">
                        <tr>
                            {columns.map((column) => (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                    {column.label}
                                </TitleTopHeadTableCell>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {formattedData.map((data, idx) => {
                            return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                        })}
                    </tbody>
                </table>
            </div>
        );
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
    return <Modal title="의견 제출 내역" onClose={onClose} width="w-[750px]" content={<Content />} bottom={<Bottom />} />;
}
