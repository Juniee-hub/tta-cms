import React, { SetStateAction } from 'react';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import TitleTopHeadTableCell from '../table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '../table/titleTopTable/TitleTopTableRowCell';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function HistoryModal({ onClose }: Props) {
    const columns = [
        { key: 'level', label: '이력단계', width: 'w-full', className: `text-center` },
        { key: 'linkText', label: '처리일', width: 'w-full', className: `text-center` },
        { key: 'content', label: '처리내용', width: 'w-full', className: `text-center` },
    ];

    const mockData = [
        {
            level: '신청중',
            linkText: { data: 'YYYY-MM-DD' },
            content: '신원재',
        },
        {
            level: '보완요청',
            linkText: { data: 'YYYY-MM-DD' },
            content: '신원재',
        },
        {
            level: '보완요청',
            linkText: { data: 'YYYY-MM-DD' },
            content: '제안단체명, 제안표준명, 표준구현\n제품서비스, 예상성과, 작성시기',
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
                    <thead className="h-12 border-t border-[#052561]">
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
    return <Modal title="이력 관리" onClose={onClose} width="w-[643px]" content={<Content />} bottom={<Bottom />} />;
}
