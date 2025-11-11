import React, { SetStateAction, useState } from 'react';
import { cn } from '@/lib/utils';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '../table';
import Textarea from '@/components/ui/new-cms/Textarea';
import { useMutation } from '@tanstack/react-query';
import axios from '@/lib/axios';

// 이 모달은 표준화 추진 > 과제처리에서만 사용됨됨
interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function JoinTaskModal({ onClose }: Props) {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    // TODO: API 
    const { mutateAsync: execMutationAsync } = useMutation({
        mutationFn: () => axios.post(`${process.env.NEXT_PUBLIC_STC_API_URL}/standard/exec/exec`, {
            // 과제 통합
            mode: 'insert',
            dealingCode: '',
            commitCode: '',
            reason,
            newContent: '',
            execList: selectedRows
        })
    })


    const ListTable = () => {
        const columns = [
            { key: 'checkbox', label: '', width: 'w-[100px]', className: `text-center` },
            { key: 'taskNum', label: '과제번호', width: 'w-full', className: `text-center` },
            { key: 'draftNum', label: '초안번호', width: 'w-full', className: `text-center` },
        ];

        const mockData = [
            {
                taskNum: '0000-0000',
                draftNum: `0000-0000-00`,
            },
            {
                taskNum: '0000-0000',
                draftNum: `0000-0000-00`,
            },
            {
                taskNum: '0000-0000',
                draftNum: `0000-0000-00`,
            },
        ];

        const onClickSelectAllButton = (ids: string[]) => {
            setSelectedRows(ids);
        };
        const onClickUnSelectAllButton = () => {
            setSelectedRows([]);
        };
        const onClickRowSelectButton = (id: string) => {
            setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
        };

        const mockDataWithId = mockData.map((item, idx) => ({
            ...item,
            id: '0' + (idx + 1),
        }));

        const ids = mockDataWithId.map((item) => item.id);

        return (
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561]">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TitleTopHeadTableCell
                                        key={column.key}
                                        checkBox={{ ids: ids, selectedRows: selectedRows, onClickSelectAllButton: onClickSelectAllButton, onClickUnSelectAllButton: onClickUnSelectAllButton }}
                                        keyName={column.key}
                                        width={column.width}
                                    >
                                        {column.label}
                                    </TitleTopHeadTableCell>
                                );
                            } else {
                                return (
                                    <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                        {column.label}
                                    </TitleTopHeadTableCell>
                                );
                            }
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockDataWithId.map((data, idx) => {
                        return (
                            <TitleTopTableRowCell
                                key={data.id + idx}
                                data={data}
                                isSelected={selectedRows.includes(String(data.id))}
                                onSelect={(id: string | number) => onClickRowSelectButton(id.toString())}
                                columns={columns}
                            />
                        );
                    })}
                </tbody>
            </table>
        );
    };

    const [reason, setReason] = useState('01, 02, 03 파일중 선택된 파일들이 하나로 통합됩니다.\n메인파일(현재파일) 04');

    const JoinReason = () => {
        return (
            <div className="flex flex-col gap-[10px]">
                <p className="text-[17px] font-medium text-[#1e2124]">통합사유</p>
                <Textarea name="통합사유" height="h-[143px]" value={reason} onChange={(e) => setReason(e.currentTarget.value)} />
            </div>
        );
    };

    const Content = () => {
        const styles = {
            ctn: `flex flex-col gap-6`,
        };
        return (
            <div className={cn(styles.ctn)}>
                <ListTable />
                <JoinReason />
            </div>
        );
    };

    const onClickSaveButton = () => {
        if (window.confirm('통합하시겠습니까?')) {
            //TODO:  력된 데이터 저장 및 상태값 과제 통합 변경, (해당 팝업에서 선택된 표준화 과제 데이터는 과제 폐지 상태값 변경)
        }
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
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                    통합
                </Button>
            </>
        );
    };
    return <Modal title="과제통합" onClose={onClose} width="w-[750px]" content={<Content />} bottom={<Bottom />} />;
}
