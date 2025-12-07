import { useState } from 'react';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';

import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';
import { ReviewResultExcelUploadModal, CheckChangedDataModal } from '@/components/new_cms/stc/modal';

interface Props {
    mockData: { [key: string]: any }[];
    ids: string[];
    selectedRows: string[];
    onClickRowSelectButton: (id: string) => void;
    onClickSelectAllButton: (id: string[]) => void;
    onClickUnSelectAllButton: () => void;
    totalCount: number;
}

const TableSection = ({ mockData, ids, selectedRows, onClickRowSelectButton, onClickSelectAllButton, onClickUnSelectAllButton, totalCount }: Props) => {
    const [isResultModalOpen, setIsResultModalOpen] = useState(false);
    const [isCheckModalOpen, setIsCheckModalOpen] = useState(false);
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[60px]', className: `text-center` },
        { key: 'stdSection', label: '표준\n구분', width: 'w-[70px]', className: `text-center` },
        { key: 'section', label: '구분', width: 'w-[110px]', className: `text-center` },
        { key: 'korStandard', label: '표준명', width: 'w-[180px]', className: `text-center` },
        { key: 'publishDate', label: '제/개정일', width: 'w-[110px]', className: `text-center` },
        { key: 'commitCodeSub', label: '제정PG', width: 'w-[110px]', className: `text-center` },
        { key: 'ccommitCodeSub', label: '현담당PG', width: 'w-[110px]', className: `text-center` },
        { key: 'maintResultFlag', label: '검토결과', width: 'w-[130px]', className: `text-center` },
        { key: 'maintDueDate', label: '완료예정일', width: 'w-[130px]', className: `text-center` },
        { key: 'maintDesc', label: '검토내용(1)(2)', width: 'w-[300px]', className: `text-center` },
        { key: 'maintRemark', label: '비고', width: 'w-[130px]', className: `text-center` },
        { key: 'maintResultFlag', label: '검토\n이력', width: 'w-[70px]', className: `text-center` },
    ];
    const onClickSaveExcelButton = () => {
        //TODO: 클릭 시 체크박스 선택된 리스트 엑셀저장
    };
    const onClickUploadExcelButton = () => {
        setIsResultModalOpen(true);
    };

    return (
        <>
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex items-end justify-between self-stretch text-[15px]">
                    <h3 className="font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                    </h3>
                    <div className="flex items-center gap-[10px]">
                        <Button width="w-[188px]" fontWeight="bold" variant="default" onClick={onClickUploadExcelButton}>
                            <Image src="/cms/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} unoptimized />
                            검토결과 엑셀 업로드
                        </Button>
                        <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickSaveExcelButton}>
                            <Image src="/cms/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} unoptimized />
                            엑셀 저장
                        </Button>
                    </div>
                </div>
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
                        {mockData.map((data, idx) => {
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
            </section>
            {isResultModalOpen && <ReviewResultExcelUploadModal onClose={setIsResultModalOpen} onSave={setIsCheckModalOpen} />}
            {isCheckModalOpen && <CheckChangedDataModal onClose={setIsCheckModalOpen} onBack={setIsResultModalOpen} />}
        </>
    );
};

export default TableSection;
