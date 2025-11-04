import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import TabSection from './GradeModalTapSection';
import { useInsertPositionStandard, useUpdatePositionStandard } from '@/components/new_cms_page/ise/Category/hooks';

interface Props {
    type: 'create' | 'edit';
    onClose: () => void;
}

export type TapType = '책임급' | '선임급';

const columns = [
    { key: 'label', label: '', width: 'w-[210px]' },
    { key: 'grade', label: '지역별 등급', width: 'w-[170px]' },
    { key: 'dailyAllowance', label: '일비', width: 'flex-[1_0_0]' },
    { key: 'mealAllowance', label: '식비', width: 'flex-[1_0_0]' },
    { key: 'subTotal', label: '소계', width: 'flex-[1_0_0]' },
    { key: 'accommodationAllowance', label: '숙박비', width: 'flex-[1_0_0]' },
    { key: 'total', label: '계', width: 'flex-[1_0_0]' },
];

const GradeModalContent = ({ type, onClose }: Props) => {
    // API hooks
    const insertMutation = useInsertPositionStandard();
    const updateMutation = useUpdatePositionStandard();

    const [currentTap, setCurrentTap] = useState<TapType>('책임급');
    const [rowData, setRowData] = useState([
        { grade: '가', dailyAllowance: '0', mealAllowance: '0', subTotal: '0', accommodationAllowance: '0', total: '0' },
        { grade: '나', dailyAllowance: '0', mealAllowance: '0', subTotal: '0', accommodationAllowance: '0', total: '0' },
        { grade: '다', dailyAllowance: '0', mealAllowance: '0', subTotal: '0', accommodationAllowance: '0', total: '0' },
    ]);

    const renderTableElement = (data: string, key: string, width: string, grade: string) => {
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
                    <Input name={key} defaultValue={data} className="w-[140px]" onChange={(e) => onInputChange(key, e.target.value, grade)} />
                </td>
            );
        }

        return (
            <td key={key} className={`${width} font-medium`}>
                {data}
            </td>
        );
    };

    const onInputChange = (key: string, value: string, grade: string) => {
        setRowData(rowData.map((row) => {
            if (row.grade === grade) {
                const updatedRow = { ...row, [key]: value };
                
                // 소계와 합계 자동 계산
                const daily = parseFloat(updatedRow.dailyAllowance) || 0;
                const meal = parseFloat(updatedRow.mealAllowance) || 0;
                const accommodation = parseFloat(updatedRow.accommodationAllowance) || 0;
                
                updatedRow.subTotal = String(daily + meal);
                updatedRow.total = String(daily + meal + accommodation);
                
                return updatedRow;
            }
            return row;
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (!confirm('저장하시겠습니까?')) {
            return;
        }

        try {
            const formData = new FormData(e.currentTarget);
            const { university, nationalPublic, government, enterprise } = Object.fromEntries(formData);

            // API 형식으로 데이터 변환
            const positionStandardData = {
                lel: currentTap, // 레벨 (책임급/선임급)
                universityCriteria: university as string,
                nationalResearchInstCriteria: nationalPublic as string,
                govResearchInstCriteria: government as string,
                companyCriteria: enterprise as string,
            };

            if (type === 'create') {
                await insertMutation.mutateAsync({
                    insertPositionStandardList: [positionStandardData],
                });
                alert('등록되었습니다.');
            } else {
                await updateMutation.mutateAsync({
                    updatePositionStandardList: [positionStandardData],
                });
                alert('수정되었습니다.');
            }

            onClose();
        } catch (error) {
            console.error('저장 실패:', error);
            alert('저장에 실패했습니다.');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {type === 'edit' && (
                <section className="mb-6">
                    <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
                </section>
            )}

            <section className="flex flex-wrap border-t border-[#052561] text-[15px]">
                <FormField label="대학" isRequired>
                    <Input name="university" placeholder="대학 입력란입니다." className="w-[470px]" />
                </FormField>
                <FormField label="국 · 공립 연구 기관" isRequired>
                    <Input name="nationalPublic" placeholder="국 · 공립 연구 기관 입력란입니다." className="w-[470px]" />
                </FormField>
                <FormField label="정부출연 연구기관" isRequired>
                    <Input name="government" placeholder="정부출연 연구기관 입력란입니다." className="w-[470px]" />
                </FormField>
                <FormField label="기업체" isRequired>
                    <Input name="enterprise" placeholder="기업체 입력란입니다." className="w-[470px]" />
                </FormField>
            </section>

            <section className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                <table className="table-fixed">
                    <thead>
                        <tr>
                            {columns.map((column) => (
                                <th key={column.key} className={`${column.width} h-12 place-content-center border-b border-[#CDD1D0] bg-[#F4F5F6] text-[15px]`}>
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td rowSpan={rowData.length + 1} className="h-[180px] bg-[#D8E5FD] font-bold">
                                체제비 지급 기준
                            </td>
                        </tr>
                        {rowData.map((row) => (
                            <tr key={row.grade} className="text-center">
                                {columns.slice(1).map((column, index) =>
                                    index === 0 ? (
                                        <td key={column.key} className="bg-[#F4F5F6] font-bold">
                                            {row.grade}
                                        </td>
                                    ) : (
                                        renderTableElement(row[column.key], column.key, column.width, row.grade)
                                    )
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
            <section className="mt-5 flex justify-center gap-3">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    취소
                </Button>
                <Button width="w-[108px]" variant="navy" fontWeight="bold" type="submit">
                    저장
                </Button>
            </section>
        </form>
    );
};

export default GradeModalContent;
