import React, { SetStateAction } from 'react';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import TitleTopHeadTableCell from '../table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '../table/titleTopTable/TitleTopTableRowCell';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function OpinionListModal({ onClose }: Props) {
    const fakeFile = {
        name: 'example.pdf',
        url: 'https://example.com/files/example.pdf',
        type: 'application/pdf',
        size: 1024,
    };

    const columns = [
        { key: 'id', label: 'No', width: 'w-[100px]', className: `text-center` },
        { key: 'name', label: '제출자', width: 'w-full', className: `text-center` },
        { key: 'linkText', label: '의견항목', width: 'w-full', className: `text-center` },
        { key: 'date', label: '등록일', width: 'w-full', className: `text-center` },
        { key: 'fileDownload', label: '관련파일', width: 'w-[100px]', className: `text-center` },
    ];

    const mockData = [
        {
            name: '홍길동',
            //TODO: 의견 상세페이지 링크 교체
            linkText: { link: `/의견상세페이지`, data: '의견항목 명' },
            date: 'YYYY-MM-DD',
            fileDownload: { file: fakeFile },
        },
        {
            name: '홍길동',
            linkText: { link: `/의견상세페이지`, data: '의견항목 명' },
            date: 'YYYY-MM-DD',
            fileDownload: { file: fakeFile },
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    const Content = () => {
        return (
            <div className="flex flex-col gap-[24px]">
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                        <tr>
                            {columns.map((column) => (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                    {column.label}
                                </TitleTopHeadTableCell>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {mockDataWithId.map((data, idx) => {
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
