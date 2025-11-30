import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import CheckBox from '@/components/new_cms/common/CheckBox';
import LoadingDialog from '@/components/common/form/Loading';
import { ISO } from '@/constants/routes';
import { PopupItem } from '../api/siteManagement';

interface Props {
    totalCount: number;
    listData: PopupItem[];
    isLoading: boolean;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
}

const TableSection = ({ totalCount, listData, isLoading, selectedRows, handleRowSelect, setSelectedRows }: Props) => {
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[60px]' },
        { key: 'popupId', label: 'No', width: 'w-[100px]' },
        { key: 'title', label: '제목', width: 'flex-[1_0_0]' },
        { key: 'activeFlag', label: '사용여부', width: 'w-[180px]' },
        { key: 'startDate', label: '게시기간', width: 'w-[500px]' },
        { key: 'displayOrder', label: '순서', width: 'w-[180px]' },
    ];

    const [isAllSelected, setIsAllSelected] = useState(false);
    const allRowIds = listData
        .map((data) => data.popupId?.toString())
        .filter((id): id is string => id != null && id !== '');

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

    if (isLoading) return <LoadingDialog isLoading={true} />;

    // 표시용 데이터 변환
    const displayData = listData.map((item) => ({
        ...item,
        id: item.popupId, // TableRowCell의 checkbox에서 사용하는 id 필드
        popupId: item.popupId || '-',
        title: item.title || '-',
        activeFlag: item.activeFlag === 'Y' ? '사용' : '미사용',
        startDate: item.startDate && item.endDate
            ? `${item.startDate.split('T')[0]} ~ ${item.endDate.split('T')[0]}`
            : item.startDate
                ? item.startDate.split('T')[0]
                : '-',
        displayOrder: item.displayOrder || 0,
    }));

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <div className="flex items-center gap-3">
                    <h3 className="font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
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
                    {displayData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                검색 결과가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        displayData.map((data) => {
                            const popupIdString = data.id != null ? String(data.id) : '';

                            return (
                                <TableRowCell
                                    key={data.id || data.popupId}
                                    data={data}
                                    columns={columns}
                                    isSelected={popupIdString ? selectedRows.includes(popupIdString) : false}
                                    onSelect={(id: string | number) => handleRowSelect(String(id))}
                                    redirectUrl={data.id ? `${ISO.SITE_MANAGEMENT.POPUP}/${data.id}` : '#'}
                                />
                            );
                        })
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
