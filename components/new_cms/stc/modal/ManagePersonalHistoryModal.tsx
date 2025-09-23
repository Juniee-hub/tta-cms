import React, { SetStateAction, useState } from 'react';
import { cn } from '@/lib/utils';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import TitleTopHeadTableCell from '../table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '../table/titleTopTable/TitleTopTableRowCell';
import Textarea from '@/components/ui/new-cms/Textarea';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function ManagePersonalHistoryModal({ onClose }: Props) {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const handleSaveExcel = () => {
        //TODO: 엑셀 저장 기능 추가
    };

    const ListTable = () => {
        const columns = [
            { key: 'checkbox', label: '', width: 'w-[60px]', className: `text-center` },
            { key: '추천일', label: '추천일', width: 'w-[150px]', className: `text-center` },
            { key: '변경일', label: '변경일', width: 'w-[150px]', className: `text-center` },
            { key: '업체명', label: '업체명', width: 'w-[170px]', className: `text-center` },
            { key: '경력', label: '경력', width: 'w-[100px]', className: `text-center` },
            { key: '참여위원회', label: '참여위원회', width: 'w-[150px]', className: `text-center` },
            { key: '직위', label: '직위', width: 'w-[100px]', className: `text-center` },
            { key: '활동상태', label: '활동상태', width: 'w-[100px]', className: `text-center` },
            { key: '등록일', label: '등록일', width: 'w-[148px]', className: `text-center` },
            { key: '등록자', label: '등록자', width: 'w-[100px]', className: `text-center` },
        ];

        const handleSelectAll = (ids: string[]) => {
            setSelectedRows(ids);
        };
        const handleUnSelectAll = () => {
            setSelectedRows([]);
        };
        const handleRowSelect = (id: string) => {
            setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
        };

        const mockData = [
            {
                추천일: 'YYYY-MM-DD',
                변경일: 'YYYY-MM-DD',
                업체명: `㈜케이티`,
                경력: `00`,
                참여위원회: `표준총회`,
                직위: `위원`,
                활동상태: `활동중`,
                등록일: `YYYY-MM-DD\nHH:MM:SS`,
                등록자: `홍길동`,
            },
            {
                추천일: 'YYYY-MM-DD',
                변경일: 'YYYY-MM-DD',
                업체명: `㈜삼성전자`,
                경력: `00`,
                참여위원회: `운영위원회`,
                직위: `의장`,
                활동상태: `활동중`,
                등록일: `YYYY-MM-DD\nHH:MM:SS`,
                등록자: `홍길동`,
            },
            {
                추천일: 'YYYY-MM-DD',
                변경일: 'YYYY-MM-DD',
                업체명: `㈜케이티`,
                경력: `00`,
                참여위원회: `운영위원회`,
                직위: `의장`,
                활동상태: `활동중`,
                등록일: `YYYY-MM-DD\nHH:MM:SS`,
                등록자: `홍길동`,
            },
            {
                추천일: 'YYYY-MM-DD',
                변경일: 'YYYY-MM-DD',
                업체명: `㈜케이티`,
                경력: `00`,
                참여위원회: `운영위원회`,
                직위: `의장`,
                활동상태: `활동중`,
                등록일: `YYYY-MM-DD\nHH:MM:SS`,
                등록자: `홍길동`,
            },
            {
                추천일: 'YYYY-MM-DD',
                변경일: 'YYYY-MM-DD',
                업체명: `㈜케이티`,
                경력: `00`,
                참여위원회: `운영위원회`,
                직위: `의장`,
                활동상태: `활동중`,
                등록일: `YYYY-MM-DD\nHH:MM:SS`,
                등록자: `홍길동`,
            },
        ];

        const mockDataWithId = mockData.map((item, idx) => ({
            ...item,
            id: '0' + idx,
        }));

        const ids = mockDataWithId.map((item) => item.id);

        return (
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] ">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TitleTopHeadTableCell
                                        key={column.key}
                                        checkBox={{ ids: ids, selectedRows: selectedRows, handleSelectAll: handleSelectAll, handleUnSelectAll: handleUnSelectAll }}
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
                                onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                columns={columns}
                            />
                        );
                    })}
                </tbody>
            </table>
        );
    };

    const Content = () => {
        const styles = {
            ctn: `flex flex-col gap-[15px] items-end`,
        };
        return (
            <div className={cn(styles.ctn)}>
                <Button width="w-[120px]" fontWeight="bold" variant="default" leftIcon={<img src="/assets/icon/EXCEL.svg" alt="excel" className="h-5 w-5" />} onClick={handleSaveExcel}>
                    엑셀 저장
                </Button>
                <ListTable />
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
    return <Modal title="개인이력관리" onClose={onClose} width="w-[1268px]" content={<Content />} bottom={<Bottom />} />;
}
