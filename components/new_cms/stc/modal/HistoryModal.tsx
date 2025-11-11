import React, { SetStateAction } from 'react';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table';

/**
 * HistoryModal에 전달되는 데이터 인터페이스 정의
 * @property {string} state 이력단계
 * @property {string} date 처리일
 * @property {string} content 처리내용용
 * 
 */
interface HistoryListItem {
    state: string
    date: string
    content: string
}

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
    list?: HistoryListItem[]
}

export default function HistoryModal({ onClose, list = [] }: Props) {
    const columns = [
        { key: 'state', label: '이력단계', width: 'w-full', className: `text-center` },
        { key: 'date', label: '처리일', width: 'w-full', className: `text-center` },
        { key: 'content', label: '처리내용', width: 'w-full', className: `text-center` },
    ];

    const mockDataWithId = list.map((item, idx) => ({
        ...item,
        id: '0' + (idx + 1),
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
