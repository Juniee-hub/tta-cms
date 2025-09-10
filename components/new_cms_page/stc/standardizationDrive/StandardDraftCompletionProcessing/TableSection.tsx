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
        { key: 'checkbox', label: '', width: 'w-[50px]', className: `text-center` },
        { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },

        { key: 'taskNum', label: '과제번호', width: 'w-full', className: `text-center` },

        { key: 'linkText', label: '초안명', width: 'w-[400px]', className: `text-center` },
        { key: 'org', label: '관련 표준화위원회', width: 'w-full', className: `text-center` },
        { key: 'editor', label: '주에디터', width: 'w-full', className: `text-center` },
        { key: 'status', label: '처리단계', width: 'w-full', className: `text-center` },
    ];
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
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
                                    ></TitleTopHeadTableCell>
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
