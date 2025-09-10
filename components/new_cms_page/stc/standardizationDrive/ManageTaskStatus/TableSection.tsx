'use client';
import { useState } from 'react';
import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';
import WrittenReportModal from '@/components/new_cms/stc/modal/WrittenReportModal';

interface Props {
    mockData: { [key: string]: any }[];
    ids: string[];
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    handleSelectAll: (id: string[]) => void;
    handleUnSelectAll: () => void;
    totalCount: number;
}

const TableSection = ({ mockData, ids, selectedRows, handleRowSelect, handleSelectAll, handleUnSelectAll, totalCount }: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },
        { key: 'proposalNum', label: '제안번호', width: 'w-[160px]', className: `text-center` },
        { key: 'taskNum', label: '과제번호', width: 'w-[160px]', className: `text-center` },
        { key: 'standardSort', label: '표준종류', width: 'w-[120px]', className: `text-center` },
        { key: 'taskClassification', label: '과제구분', width: 'w-[120px]', className: `text-center` },
        { key: 'linkText', label: '국문과제명', width: 'w-full', className: `text-center` },
        { key: 'draftName', label: '국문초안명', width: 'w-full', className: `text-center` },
        { key: 'org', label: '관련 표준화위원회', width: 'w-full', className: `text-center` },
        { key: 'contact', label: '연락책임자', width: 'w-[120px]', className: `text-center` },
        { key: 'status', label: '처리단계', width: 'w-[120px]', className: `text-center` },
    ];
    const handleReportModalOpen = () => {
        setIsModalOpen(true);
    };
    const handleSaveExcel = () => {
        //TODO: 클릭 시 체크박스 선택된 리스트 엑셀저장
    };
    const handleReSort = () => {
        //TODO: 재정렬 기존 ‘출력검색‘
    };

    return (
        <>
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex items-end justify-between self-stretch text-[15px]">
                    <h3 className="font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                    </h3>
                    <div className="flex items-center gap-[10px]">
                        <Button
                            width="w-[120px]"
                            fontWeight="bold"
                            variant="default"
                            onClick={() => {
                                handleReportModalOpen();
                            }}
                        >
                            경위서
                        </Button>
                        <Button
                            width="w-[120px]"
                            fontWeight="bold"
                            variant="default"
                            onClick={() => {
                                handleSaveExcel();
                            }}
                        >
                            <Image src="/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} />
                            엑셀 저장
                        </Button>
                        <Button
                            width="w-[120px]"
                            fontWeight="bold"
                            variant="default"
                            onClick={() => {
                                handleReSort();
                            }}
                        >
                            <Image src="/assets/icon/stc/RESET.svg" alt="RESET" width={18} height={18} />
                            재정렬
                        </Button>
                    </div>
                </div>
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                        <tr>
                            {columns.map((column) => {
                                return (
                                    <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                        {column.label}
                                    </TitleTopHeadTableCell>
                                );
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
                                    onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                    columns={columns}
                                />
                            );
                        })}
                    </tbody>
                </table>
            </section>
            {isModalOpen && <WrittenReportModal onClose={setIsModalOpen} />}
        </>
    );
};

export default TableSection;
