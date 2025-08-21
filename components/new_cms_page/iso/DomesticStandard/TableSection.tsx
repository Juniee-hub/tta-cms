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
    id: '00',
    specializedCommittee: 'JTC1 > JTC1',
    standardNumber: '표준번호',
    name: '표준명',
    enactmentDate: 'YYYY-MM-DD',
    revisionDate: 'YYYY-MM-DD',
    verificationDate: 'YYYY-MM-DD',
    state: '',
};

const stateMockData = ['제정', '개정', '확인', '폐지', '이관', '제정', '개정', '확인', '폐지', '이관'];

const mockData = Array.from({ length: 10 }, (_, index) => ({
    ...baseMockData,
    id: `${baseMockData.id}${index}`,
    specializedCommittee: index === 2 ? 'JTC1 > SC32' : baseMockData.specializedCommittee,
    state: stateMockData[Math.floor(Math.random() * stateMockData.length)],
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
        { key: 'id', label: 'No', width: 'w-[80px]' },
        { key: 'specializedCommittee', label: '전문위원회', width: 'w-[180px]' },
        { key: 'standardNumber', label: '표준번호', width: 'w-[200px]' },
        { key: 'name', label: '표준명', width: 'w-[250px]' },
        { key: 'enactmentDate', label: '제정일', width: 'flex-[1_0_0]' },
        { key: 'revisionDate', label: '개정일', width: 'flex-[1_0_0]' },
        { key: 'verificationDate', label: '확인일', width: 'flex-[1_0_0]' },
        { key: 'state', label: '상태', width: 'w-[170px]' },
    ];

    const [versionDropdown, setVersionDropdown] = useState('1.0');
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
                <div className="flex items-center gap-3">
                    <h3 className="h-11 content-center font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                    </h3>
                    <Dropdown label={versionDropdown} items={DOMESTIC_STANDARD.VERSION} currentValue={versionDropdown} onChangeValue={(value) => setVersionDropdown(value)} width="w-[250px]" />
                </div>
                <div className="flex gap-3">
                    <LinkButton leftIcon={<NewCmsIconDownload />} width="w-[148px]" fontWeight="bold" href={ISO.DOMESTIC_STANDARD_EXCEL_UPLOAD}>
                        엑셀 업로드
                    </LinkButton>
                    <Button leftIcon={<NewCmsIconExcel />} width="w-[133px]" fontWeight="bold">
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
        </section>
    );
};

export default TableSection;
