import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import CheckBox from '@/components/new_cms/common/CheckBox';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';

const baseMockData = {
    id: '00',
    specializedCommittee: 'JTC1/SC32',
    wg: 'WG1',
    memberType: '',
    affiliation: '(주)퓨처플랫폼',
    name: '회원명',
    userId: '아이디',
    acquisitionDate: 'YYYY-MM-DD',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    memberType: i < 2 ? '대표 전문위원' : '전문위원',
    wg: i === 0 ? 'WG1' : i === 1 ? 'WG2' : '-',
    id: `0${i}`,
}));

interface Props {
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[80px]' },
    { key: 'specializedCommittee', label: '전문위원회', width: 'w-[180px]' },
    { key: 'wg', label: 'WG', width: 'w-[200px]' },
    { key: 'memberType', label: '구분(회원)', width: 'w-[250px]' },
    { key: 'affiliation', label: '소속', width: 'w-[300px]' },
    { key: 'name', label: '이름', width: 'w-[180px]' },
    { key: 'userId', label: '아이디', width: 'w-[180px]' },
    { key: 'acquisitionDate', label: '취득일', width: 'w-[140px]' },
];

const TableSection = ({ totalCount, selectedRows, handleRowSelect, setSelectedRows }: Props) => {
    const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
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

    const onDownload = () => {
        const confirmed = window.confirm('제출 하시겠습니까?');
        if (!confirmed) return;

        setIsDownloadModalOpen(false);
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconExcel />} width="w-[133px]" fontWeight="bold" onClick={() => setIsDownloadModalOpen(true)}>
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
                            isUnClickable
                        />
                    ))}
                </tbody>
            </table>
            <ReasonInputModal type="download" isOpen={isDownloadModalOpen} onClose={() => setIsDownloadModalOpen(false)} onSave={onDownload} />
        </section>
    );
};

export default TableSection;
