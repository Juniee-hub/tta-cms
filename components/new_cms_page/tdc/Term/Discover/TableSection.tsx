import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconDownload from '@/components/icon/new_cms/icon-download';
import CheckBox from '@/components/new_cms/common/CheckBox';

const baseMockData = {
    title: '데이터복구 프로그램',
    content: '용례 내용',
    discoverDate: '2025-03-03',
    count: 13,
    state: '신규',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    ...baseMockData,
}));

const columns = [
    { key: 'checkbox', label: '', width: 'w-[50px]' },
    { key: 'title', label: '용어', width: 'w-[300px]' },
    { key: 'content', label: '용례', width: 'flex-[1_0_0]' },
    { key: 'discoverDate', label: '최초 발굴일', width: 'w-[180px]' },
    { key: 'count', label: '빈도', width: 'w-[120px]' },
    { key: 'state', label: '상태', width: 'w-[120px]' },
    { key: 'tdcDiscover', label: '', width: 'w-[200px]' },
];

interface Props {
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
}

const TableSection = ({ totalCount, selectedRows, handleRowSelect, setSelectedRows }: Props) => {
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

    const onConfirm = (message: string) => {
        const confirm = window.confirm(message);

        if (confirm) {
            return;
        }

        return;
    };

    const onCellClick = (id?: string | number, key?: string) => {
        if (key === 'discover') {
            onConfirm('용어를 제안 상태로 변경하시겠습니까?');
        }

        if (key === 'delete') {
            onConfirm('용어를 삭제 상태로 변경하시겠습니까?');
        }
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconDownload />} width="w-[148px]" fontWeight="bold">
                        전체 다운로드
                    </Button>
                    <Button leftIcon={<NewCmsIconDownload isSelectDownload />} width="w-[148px]" fontWeight="bold">
                        선택 다운로드
                    </Button>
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
                            isUnClickable
                            onClick={onCellClick}
                            isSelected={selectedRows.includes(data.id.toString())}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
