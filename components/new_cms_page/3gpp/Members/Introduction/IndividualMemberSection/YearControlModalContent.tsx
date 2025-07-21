import { useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import TableRowCellDetail from '@/components/new_cms/common/table/TableRowCellDetail';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    years: string[];
    actions: {
        YearControlModalSave: () => void;
    };
}

const columns = [
    { key: 'year', label: '연도', width: 'flex-[1_0_0]', type: 'number' },
    { key: 'delete', label: '관리', width: 'w-[106px]' },
];

const YearControlModalContent = ({ isOpen, onClose, years, actions }: Props) => {
    const [tableData, setTableData] = useState(years);

    const onConfirm = (message: string) => {
        const confirm = window.confirm(message);
        if (!confirm) {
            return;
        }

        return;
    };

    const tmpActions = {
        handleInputChange: (id: number, value: string) => {
            setTableData(tableData.map((item, index) => (index === id ? value : item)));
        },
        YearAdd: () => {
            setTableData([...tableData, '']);
        },
        YearDelete: (id: number) => {
            onConfirm('삭제하시겠습니까?');
            setTableData(tableData.filter((_, i) => i !== id));
        },
    };

    const handleClose = () => {
        setTableData(years);
        onClose();
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={handleClose} title="연도관리">
            <div>
                <table className="w-[632px] table-fixed">
                    <thead className="h-12 border-t border-[#052561]">
                        <tr>
                            {columns.map((column) => (
                                <TableHeaderCell key={column.key} width={column.width} className="bg-[#F4F5F6] text-[#131416]">
                                    {column.label}
                                    {column.key === 'year' && (
                                        <Button width="w-[55px]" fontWeight="bold" onClick={tmpActions.YearAdd}>
                                            추가
                                        </Button>
                                    )}
                                </TableHeaderCell>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {tableData.map((year, index) => {
                            return (
                                <tr key={index}>
                                    {columns.map((column) => {
                                        if (column.key === 'delete') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width}>
                                                    <Button width="w-[66px]" fontWeight="bold" variant="red" onClick={() => tmpActions.YearDelete(index)}>
                                                        삭제
                                                    </Button>
                                                </TableRowCellDetail>
                                            );
                                        }
                                        return (
                                            <TableRowCellDetail key={column.key} width={column.width}>
                                                <Input name={column.key} value={year} onChange={(e) => tmpActions.handleInputChange(index, e.target.value)} />
                                            </TableRowCellDetail>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <section className="mt-8 flex justify-center gap-3">
                <Button width="w-[108px]" fontWeight="bold" onClick={handleClose}>
                    닫기
                </Button>

                <Button width="w-[108px]" fontWeight="bold" variant="navy" onClick={actions.YearControlModalSave}>
                    저장
                </Button>
            </section>
        </ModalLayout>
    );
};

export default YearControlModalContent;
