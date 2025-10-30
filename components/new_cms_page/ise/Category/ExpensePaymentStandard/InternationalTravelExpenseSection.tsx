'use client';

import { useState } from 'react';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';

const columns = [
    { key: 'label', label: '', width: 'w-[210px]' },
    { key: 'grade', label: '지역별 등급', width: 'w-[228px]' },
    { key: 'dailyAllowance', label: '일비', width: 'flex-[1_0_0]' },
    { key: 'mealAllowance', label: '식비', width: 'flex-[1_0_0]' },
    { key: 'subTotal', label: '소계', width: 'flex-[1_0_0]' },
    { key: 'accommodationAllowance', label: '숙박비', width: 'flex-[1_0_0]' },
    { key: 'total', label: '계', width: 'flex-[1_0_0]' },
];

const ttaRows = [
    {
        label: '책임급',
        grades: ['가', '나', '다'],
    },
    {
        label: '선임급',
        grades: ['가', '나', '다'],
    },
];

const InternationalTravelExpenseSection = () => {
    const [rowData, setRowData] = useState({
        책임급: [
            { grade: '가', dailyAllowance: '348', mealAllowance: '348', subTotal: '348', accommodationAllowance: '348', total: '348' },
            { grade: '나', dailyAllowance: '348', mealAllowance: '348', subTotal: '348', accommodationAllowance: '348', total: '348' },
            { grade: '다', dailyAllowance: '348', mealAllowance: '348', subTotal: '348', accommodationAllowance: '348', total: '348' },
        ],
        선임급: [
            { grade: '가', dailyAllowance: '348', mealAllowance: '348', subTotal: '348', accommodationAllowance: '348', total: '348' },
            { grade: '나', dailyAllowance: '348', mealAllowance: '348', subTotal: '348', accommodationAllowance: '348', total: '348' },
            { grade: '다', dailyAllowance: '348', mealAllowance: '348', subTotal: '348', accommodationAllowance: '348', total: '348' },
        ],
    });

    const renderTableElement = (data: string, key: string, width: string, rowLabel: string, grade: string) => {
        const inputKey = ['dailyAllowance', 'mealAllowance', 'accommodationAllowance'];

        if (key === 'grade') {
            return (
                <td key={key} className={`${width} bg-[#F4F5F6] font-bold`}>
                    {data}
                </td>
            );
        }

        if (inputKey.includes(key)) {
            return (
                <td key={key} className={`${width} font-medium`}>
                    <Input name={key} defaultValue={data} className="w-[208px]" onChange={(e) => onInputChange(rowLabel, grade, key, e.target.value)} />
                </td>
            );
        }

        return (
            <td key={key} className={`${width} font-medium`}>
                {data}
            </td>
        );
    };

    const onInputChange = (rowLabel: string, grade: string, key: string, value: string) => {
        setRowData((prev) => {
            const newData = { ...prev };
            const updatedRows = newData[rowLabel].map((item) => (item.grade === grade ? { ...item, [key]: value } : item));
            newData[rowLabel] = updatedRows;
            return newData;
        });
    };

    const onSave = () => {
        const onConfirm = confirm('저장하시겠습니까?');
        if (onConfirm) {
            return;
        }
        return;
    };

    return (
        <>
            <section>
                <SubTitle>1. TTA 국외여비정액표 준용</SubTitle>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <table className="table-fixed">
                        <thead>
                            <tr>
                                {columns.map((column) => (
                                    <th key={column.key} className={`${column.width} h-16 place-content-center border-b border-[#CDD1D0] bg-[#F4F5F6]`}>
                                        {column.label}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {ttaRows.map((row) =>
                                rowData[row.label].map((data, index) => (
                                    <tr key={row.label + data.grade} className="text-center">
                                        {index === 0 ? (
                                            <td rowSpan={row.grades.length} className="h-[192px] bg-[#D8E5FD] text-start font-bold">
                                                {row.label}
                                            </td>
                                        ) : null}
                                        {columns.slice(1).map((column) => renderTableElement(data[column.key], column.key, column.width, row.label, data.grade))}
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
            <Button width="w-[120px]" variant="navy" fontWeight="bold" className="mt-5 place-self-end" onClick={onSave}>
                저장
            </Button>
        </>
    );
};

export default InternationalTravelExpenseSection;
