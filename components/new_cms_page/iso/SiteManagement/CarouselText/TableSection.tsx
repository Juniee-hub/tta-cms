import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import NewCmsIconDownload from '@/components/icon/new_cms/icon-download';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { ISO } from '@/constants/routes';
import { DOMESTIC_STANDARD } from '@/lib/data/iso/dropdown';

const baseMockData = {
    id: '0',
    title: '제목명',
    state: '사용',
    registerDate: 'YYYY.MM.DD HH:MM:SS',
    order: 0,
};

const mockData = Array.from({ length: 5 }, (_, index) => ({
    ...baseMockData,
    id: `${baseMockData.id}${index}`,
    order: index + 1,
}));

interface Props {
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
}

const TableSection = ({ totalCount, selectedRows, handleRowSelect, setSelectedRows }: Props) => {
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[60px]' },
        { key: 'id', label: 'No', width: 'w-[100px]' },
        { key: 'title', label: '제목명', width: 'flex-[1_0_0]' },
        { key: 'state', label: '사용여부', width: 'w-[180px]' },
        { key: 'registerDate', label: '등록일', width: 'w-[500px]' },
        { key: 'order', label: '순서', width: 'w-[180px]' },
    ];

    const [isAllSelected, setIsAllSelected] = useState(false);
    const allRowIds = mockData.map((data) => data.id);

    const handleSelectAll = () => {
        const allRowIdsString = allRowIds.map((id) => id.toString());

        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        setSelectedRows(allRowIdsString);
        setIsAllSelected(true);
        return;
    };
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <div className="flex h-11 items-center gap-3">
                    <h3 className="font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                    </h3>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        <CheckBox isSelected={isAllSelected} id={0} content="" onChange={handleSelectAll} className="w-full" />
                                    </TableHeaderCell>
                                );
                            }
                            return (
                                <TableHeaderCell key={column.key} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            columns={columns}
                            isSelected={selectedRows.includes(data.id.toString())}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            redirectUrl={`${ISO.SITE_MANAGEMENT.CAROUSEL_TEXT}/${data.id}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
