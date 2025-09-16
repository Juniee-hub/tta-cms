import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';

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
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },
        { key: '관련 번호', label: '관련 번호', width: 'w-full', className: `text-center` },
        { key: 'linkText', label: '관련 표준명', width: 'w-full', className: `text-center` },
        { key: '지식재산권자', label: '지식재산권자', width: 'w-full', className: `text-center` },
        { key: '건 수', label: '건 수', width: 'w-[100px]', className: `text-center` },
        { key: '제출일', label: '제출일', width: 'w-full', className: `text-center` },
    ];
    const handleSaveExcel = () => {
        //TODO: 클릭 시 체크박스 선택된 리스트 엑셀저장
    };

    return (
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
                            handleSaveExcel();
                        }}
                    >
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
    );
};

export default TableSection;
