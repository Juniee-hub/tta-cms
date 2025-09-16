import { useState } from 'react';
import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';
import ReviewResultExcelUploadModal from '@/components/new_cms/stc/modal/ReviewResultExcelUploadModal';
import CheckChangedDataModal from '@/components/new_cms/stc/modal/CheckChangedDataModal';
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
    const [isResultModalOpen, setIsResultModalOpen] = useState(false);
    const [isCheckModalOpen, setIsCheckModalOpen] = useState(false);
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[60px]', className: `text-center` },
        { key: '표준구분', label: '표준\n구분', width: 'w-[70px]', className: `text-center` },
        { key: '구분', label: '구분', width: 'w-[110px]', className: `text-center` },
        { key: '표준명', label: '표준명', width: 'w-[180px]', className: `text-center` },
        { key: '제/개정일', label: '제/개정일', width: 'w-[110px]', className: `text-center` },
        { key: '제정PG', label: '제정PG', width: 'w-[110px]', className: `text-center` },
        { key: '현담당PG', label: '현담당PG', width: 'w-[110px]', className: `text-center` },
        { key: 'input-검토결과', label: '검토결과', width: 'w-[130px]', className: `text-center` },
        { key: 'input-완료예정일', label: '완료예정일', width: 'w-[130px]', className: `text-center` },
        { key: 'input-검토내용(1)(2)', label: '검토내용(1)(2)', width: 'w-[300px]', className: `text-center` },
        { key: 'input-비고', label: '비고', width: 'w-[130px]', className: `text-center` },
        { key: '검토이력', label: '검토\n이력', width: 'w-[70px]', className: `text-center` },
    ];
    const handleSaveExcel = () => {
        //TODO: 클릭 시 체크박스 선택된 리스트 엑셀저장
    };
    const handleUploadExcel = () => {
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
                        <Button width="w-[188px]" fontWeight="bold" variant="default" onClick={handleUploadExcel}>
                            <Image src="/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} />
                            검토결과 엑셀 업로드
                        </Button>
                        <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleSaveExcel}>
                            <Image src="/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} />
                            엑셀 저장
                        </Button>
                    </div>
                </div>
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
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
            {isResultModalOpen && <ReviewResultExcelUploadModal onClose={setIsResultModalOpen} onSave={setIsCheckModalOpen} />}
            {isCheckModalOpen && <CheckChangedDataModal onClose={setIsCheckModalOpen} onBack={setIsResultModalOpen} />}
        </>
    );
};

export default TableSection;
