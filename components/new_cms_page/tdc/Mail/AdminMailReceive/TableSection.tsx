import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import CheckBox from '@/components/new_cms/common/CheckBox';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCellDetail from '@/components/new_cms/common/table/TableRowCellDetail';
import Button from '@/components/ui/new-cms/Button';
import { useEffect, useState } from 'react';
import { TapType } from '.';

const baseMockData = {
    id: '00',
    name: '이름',
    position: '직급',
    affiliation: '소속',
    affiliationType: '소속기관명',
    activityField: '세부활동분야명',
    email: '이메일',
    state: 'txt',
    type: '전문가',
    createdAt: 'YYYY-MM-DD',
    historyManagement: '이력',
};

const TYPE_MOCK_DATA = ['전문가', '준명장', '-', '-', '-', '-', '-', '준명장', '준명장', '준명장'];

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    type: TYPE_MOCK_DATA[i],
    id: `00${i}`,
}));

interface Props {
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    currentTap: TapType;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직급', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'affiliationType', label: '소속기관 구분', width: 'flex-[1_0_0]' },
    { key: 'activityField', label: '세부활동분야', width: 'flex-[1_0_0]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'state', label: '상태', width: 'flex-[1_0_0]' },
    { key: 'type', label: '구분', width: 'flex-[1_0_0]' },
    { key: 'createdAt', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'historyManagement', label: '이력관리', width: 'flex-[1_0_0]' },
];

const TableSection = ({ totalCount, selectedRows, handleRowSelect, setSelectedRows, currentTap }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const [isHistoryManagementModalOpen, setIsHistoryManagementModalOpen] = useState(false);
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

    const [filteredData, setFilteredData] = useState(mockData);

    useEffect(() => {
        setFilteredData(currentTap === '전체' ? mockData : mockData.filter((data) => data.type === currentTap));
    }, [currentTap]);

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-3">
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
                                        <CheckBox isSelected={isAllSelected} id={0} onChange={handleSelectAll} className="w-full" content={''} />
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
                    {filteredData.map((data, index) => {
                        return (
                            <tr key={data.id} className="text-center">
                                {columns.map((column) => {
                                    if (column.key === 'checkbox') {
                                        return (
                                            <TableRowCellDetail key={column.key} width={column.width}>
                                                <CheckBox
                                                    isSelected={selectedRows.includes(data.id.toString())}
                                                    id={data.id}
                                                    onChange={() => handleRowSelect(data.id.toString())}
                                                    className="w-full"
                                                    content={''}
                                                />
                                            </TableRowCellDetail>
                                        );
                                    }
                                    if (column.key === 'type' && data.type !== '-') {
                                        return (
                                            <></>
                                            // <TableRowCellDetail key={column.key} width={column.width}>
                                            //     <Dropdown
                                            //         label={data.type}
                                            //         items={MEMBER.MEMBER_TYPE.slice(1)}
                                            //         currentValue={data.type}
                                            //         onChangeValue={(value) => {
                                            //             const newData = [...filteredData];
                                            //             newData[index].type = value;
                                            //             setFilteredData(newData);
                                            //         }}
                                            //         className="h-10 w-full !px-3"
                                            //     />
                                            // </TableRowCellDetail>
                                        );
                                    }
                                    if (column.key === 'historyManagement') {
                                        return (
                                            <TableRowCellDetail key={column.key} width={column.width}>
                                                <div className="cursor-pointer text-[#0B50D0] underline underline-offset-2" onClick={() => setIsHistoryManagementModalOpen(true)}>
                                                    이력
                                                </div>
                                            </TableRowCellDetail>
                                        );
                                    }
                                    return (
                                        <TableRowCellDetail key={column.key} width={column.width}>
                                            {data[column.key]}
                                        </TableRowCellDetail>
                                    );
                                })}
                            </tr>
                        );
                    })}
                </tbody>
                <ModalLayout title="이력관리" isOpen={isHistoryManagementModalOpen} onClose={() => setIsHistoryManagementModalOpen(false)} width="w-[750px]">
                    {/*<HistoryManagementModalContent />*/}
                </ModalLayout>
            </table>
        </section>
    );
};

export default TableSection;
