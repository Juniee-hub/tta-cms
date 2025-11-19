'use client';

import { useState, useEffect } from 'react';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { useGetForeignTripCostList, useUpdateForeignTripCostList } from '@/components/new_cms_page/ise/Category/hooks';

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
    // API hooks
    const { data: foreignTripCostData, error: foreignTripCostError, isLoading, refetch } = useGetForeignTripCostList();
    const updateMutation = useUpdateForeignTripCostList();

    const [rowData, setRowData] = useState({
        책임급: [
            { grade: '가', seq: '', dailyAllowance: '', mealAllowance: '', subTotal: '', accommodationAllowance: '', total: '' },
            { grade: '나', seq: '', dailyAllowance: '', mealAllowance: '', subTotal: '', accommodationAllowance: '', total: '' },
            { grade: '다', seq: '', dailyAllowance: '', mealAllowance: '', subTotal: '', accommodationAllowance: '', total: '' },
        ],
        선임급: [
            { grade: '가', seq: '', dailyAllowance: '', mealAllowance: '', subTotal: '', accommodationAllowance: '', total: '' },
            { grade: '나', seq: '', dailyAllowance: '', mealAllowance: '', subTotal: '', accommodationAllowance: '', total: '' },
            { grade: '다', seq: '', dailyAllowance: '', mealAllowance: '', subTotal: '', accommodationAllowance: '', total: '' },
        ],
    });

    // API 데이터로 초기화
    useEffect(() => {
        const foreignTripCostList = Array.isArray(foreignTripCostData)
            ? foreignTripCostData
            : Array.isArray((foreignTripCostData as any)?.result)
            ? (foreignTripCostData as any).result
            : [];

        if (foreignTripCostList.length > 0) {
            // API 데이터를 UI 형식으로 변환
            const transformedData = {
                책임급: [] as any[],
                선임급: [] as any[],
            };

            foreignTripCostList.forEach((item: any) => {
                const ddEpn = item.ddEpn || 0;
                const fdEpn = item.fdEpn || 0;
                const stayEpn = item.stayEpn || 0;
                
                const row = {
                    grade: item.areaLel || '',        // 지역별 등급 (가/나/다)
                    seq: String(item.seq || ''),      // 순번
                    dailyAllowance: String(ddEpn),    // 일비
                    mealAllowance: String(fdEpn),     // 식비
                    subTotal: String(ddEpn + fdEpn),  // 소계
                    accommodationAllowance: String(stayEpn), // 숙박비
                    total: String(ddEpn + fdEpn + stayEpn),  // 계
                };

                // lel로 책임급/선임급 구분
                if (item.lel?.includes('책임') || item.lel === '01') {
                    transformedData.책임급.push(row);
                } else if (item.lel?.includes('선임') || item.lel === '02') {
                    transformedData.선임급.push(row);
                }
            });

            if (transformedData.책임급.length > 0 || transformedData.선임급.length > 0) {
                setRowData(transformedData);
            }
        }
    }, [foreignTripCostData]);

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
            const updatedRows = newData[rowLabel].map((item) => {
                if (item.grade === grade) {
                    const updatedItem = { ...item, [key]: value };
                    
                    // 소계와 합계 자동 계산
                    const daily = parseFloat(updatedItem.dailyAllowance) || 0;
                    const meal = parseFloat(updatedItem.mealAllowance) || 0;
                    const accommodation = parseFloat(updatedItem.accommodationAllowance) || 0;
                    
                    updatedItem.subTotal = String(daily + meal);
                    updatedItem.total = String(daily + meal + accommodation);
                    
                    return updatedItem;
                }
                return item;
            });
            newData[rowLabel] = updatedRows;
            return newData;
        });
    };

    const onSave = async () => {
        const onConfirm = confirm('저장하시겠습니까?');
        if (!onConfirm) {
            return;
        }

        try {
            // rowData를 API 형식으로 변환
            const updateList: any[] = [];
            
            Object.entries(rowData).forEach(([label, rows]) => {
                rows.forEach((row) => {
                    // seq가 있는 항목만 업데이트 (API에서 데이터를 받아온 경우에만)
                    if (row.seq && row.seq.trim() !== '') {
                        updateList.push({
                            seq: row.seq,
                            ddEpn: row.dailyAllowance || '0',
                            fdEpn: row.mealAllowance || '0',
                            stayEpn: row.accommodationAllowance || '0',
                        });
                    }
                });
            });

            // 업데이트할 데이터가 없으면 경고
            if (updateList.length === 0) {
                alert('수정할 데이터가 없습니다. API 데이터를 먼저 로드해주세요.');
                return;
            }

            await updateMutation.mutateAsync({
                updateForeignTripCostList: updateList,
            });

            await refetch();

            alert('저장되었습니다.');
        } catch (error) {
            console.error('저장 실패:', error);
            alert('저장에 실패했습니다.');
        }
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
