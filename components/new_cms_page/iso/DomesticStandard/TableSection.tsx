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
import { NationalStandardItem, DownloadExcelParams } from './api/nationalStandard';
import { useDownloadNationalStandardExcel } from './hooks/useNationalStandard';

interface Props {
    data: NationalStandardItem[];
    isLoading: boolean;
    totalCount: number;
    selectedRows: number[];
    setSelectedRows: React.Dispatch<React.SetStateAction<number[]>>;
    handleRowSelect: (id: number) => void;
    searchParams: DownloadExcelParams;
}

const TableSection = ({ data, isLoading, totalCount, selectedRows, handleRowSelect, setSelectedRows, searchParams }: Props) => {
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[60px]' },
        { key: 'no', label: 'No', width: 'w-[80px]' },
        { key: 'cmtName', label: '전문위원회', width: 'w-[180px]' },
        { key: 'stdNo', label: '표준번호', width: 'w-[200px]' },
        { key: 'stdName', label: '표준명', width: 'w-[250px]' },
        { key: 'enactDate', label: '제정일', width: 'flex-[1_0_0]' },
        { key: 'revisionDate', label: '개정일', width: 'flex-[1_0_0]' },
        { key: 'confirmDate', label: '확인일', width: 'flex-[1_0_0]' },
        { key: 'status', label: '상태', width: 'w-[170px]' },
    ];

    const [versionDropdown, setVersionDropdown] = useState('1.0');
    const [isAllSelected, setIsAllSelected] = useState(false);
    const downloadExcelMutation = useDownloadNationalStandardExcel();
    
    const allRowIds = data.map((item) => item.no).filter((no): no is number => no !== undefined);

    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        setSelectedRows(allRowIds);
        setIsAllSelected(true);
        return;
    };

    const handleExcelDownload = () => {
        downloadExcelMutation.mutate(searchParams);
    };

    // 상태 매핑 (A:제정, B:개정, C:확인, D:폐지, E:이관)
    const statusMap: Record<string, string> = {
        'A': '제정',
        'B': '개정',
        'C': '확인',
        'D': '폐지',
        'E': '이관',
    };

    // 테이블 데이터 변환
    const tableData = data.map((item) => ({
        ...item,
        id: item.no,
        status: statusMap[item.status || ''] || item.status || '-',
        enactDate: item.enactDate || '-',
        revisionDate: item.revisionDate || '-',
        confirmDate: item.confirmDate || '-',
    }));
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
                    <Button 
                        leftIcon={<NewCmsIconExcel />} 
                        width="w-[133px]" 
                        fontWeight="bold"
                        onClick={handleExcelDownload}
                        disabled={downloadExcelMutation.isPending}
                    >
                        {downloadExcelMutation.isPending ? '다운로드 중...' : '엑셀 저장'}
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
                    {isLoading ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                로딩 중...
                            </td>
                        </tr>
                    ) : tableData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        tableData.map((item) => (
                            <TableRowCell
                                key={item.id}
                                data={item}
                                columns={columns}
                                isSelected={selectedRows.includes(item.no as number)}
                                onSelect={(id: string | number) => handleRowSelect(Number(id))}
                                isUnClickable
                            />
                        ))
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
