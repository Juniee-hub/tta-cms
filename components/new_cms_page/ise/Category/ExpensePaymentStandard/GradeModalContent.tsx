import { useCallback, useEffect, useMemo, useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import TabSection from './GradeModalTapSection';
import { useInsertPositionStandard, useUpdatePositionStandard } from '@/components/new_cms_page/ise/Category/hooks';
import type { PositionStandardDisplayItem } from './PositionAllowanceSection';

export type TapType = string;

interface Props {
    type: 'create' | 'edit';
    onClose: () => void;
    initialTap?: TapType;
    initialPositionData?: Record<TapType, PositionStandardDisplayItem>;
    availableLevels?: string[];
    onAfterSave?: () => void | Promise<void>;
}

type FormValues = {
    university: string;
    nationalPublic: string;
    government: string;
    enterprise: string;
};

const createEmptyFormValues = (): FormValues => ({
    university: '',
    nationalPublic: '',
    government: '',
    enterprise: '',
});

const toFormValues = (data?: PositionStandardDisplayItem): FormValues => ({
    university: data?.universityCriteria ?? '',
    nationalPublic: data?.nationalResearchInstCriteria ?? '',
    government: data?.govResearchInstCriteria ?? '',
    enterprise: data?.companyCriteria ?? '',
});

const columns = [
    { key: 'label', label: '', width: 'w-[210px]' },
    { key: 'grade', label: '지역별 등급', width: 'w-[170px]' },
    { key: 'dailyAllowance', label: '일비', width: 'flex-[1_0_0]' },
    { key: 'mealAllowance', label: '식비', width: 'flex-[1_0_0]' },
    { key: 'subTotal', label: '소계', width: 'flex-[1_0_0]' },
    { key: 'accommodationAllowance', label: '숙박비', width: 'flex-[1_0_0]' },
    { key: 'total', label: '계', width: 'flex-[1_0_0]' },
];

const toApiCompatiblePayload = (data?: PositionStandardDisplayItem) => {
    if (!data) return {};
    // 직급별 계상기준에 필요한 필드만 포함 (areaLel, ddEpn, fdEpn, stayEpn 제외)
    const allowedKeys = ['lel', 'universityCriteria', 'nationalResearchInstCriteria', 'govResearchInstCriteria', 'companyCriteria'];
    return Object.entries(data).reduce<Record<string, any>>((acc, [key, value]) => {
        // 허용된 키이고, 값이 null/undefined/빈 문자열이 아닐 때만 포함
        if (allowedKeys.includes(key) && value !== null && value !== undefined && value !== '') {
            acc[key] = value;
        }
        return acc;
    }, {});
};

const GradeModalContent = ({ type, onClose, initialTap = '', initialPositionData = {}, availableLevels = [], onAfterSave }: Props) => {
    // API hooks
    const insertMutation = useInsertPositionStandard();
    const updateMutation = useUpdatePositionStandard();

    const tabs = useMemo(() => {
        if (availableLevels.length > 0) return availableLevels;
        const levelsFromData = Object.keys(initialPositionData ?? {}).filter(Boolean);
        if (levelsFromData.length > 0) return levelsFromData;
        return ['책임급', '선임급']; // 기본값(응답 없을 때만)
    }, [availableLevels, initialPositionData]);

    const fallbackTap = useMemo(() => {
        if (initialTap && tabs.includes(initialTap)) {
            return initialTap;
        }
        return tabs[0] ?? '';
    }, [initialTap, tabs]);

    const [currentTap, setCurrentTap] = useState<string>(fallbackTap);
    const [rowData, setRowData] = useState([
        { grade: '가', dailyAllowance: '0', mealAllowance: '0', subTotal: '0', accommodationAllowance: '0', total: '0' },
        { grade: '나', dailyAllowance: '0', mealAllowance: '0', subTotal: '0', accommodationAllowance: '0', total: '0' },
        { grade: '다', dailyAllowance: '0', mealAllowance: '0', subTotal: '0', accommodationAllowance: '0', total: '0' },
    ]);

    const buildInitialFormValues = useCallback((): Record<string, FormValues> => {
        const next: Record<string, FormValues> = {};

        if (tabs.length === 0) {
            next[''] = createEmptyFormValues();
            return next;
        }

        tabs.forEach((level) => {
            if (type === 'edit' && initialPositionData && initialPositionData[level]) {
                next[level] = toFormValues(initialPositionData[level]);
            } else {
                next[level] = createEmptyFormValues();
            }
        });

        return next;
    }, [initialPositionData, tabs, type]);

    const [formValues, setFormValues] = useState<Record<string, FormValues>>(buildInitialFormValues);

    useEffect(() => {
        setFormValues(buildInitialFormValues());
    }, [buildInitialFormValues]);

    useEffect(() => {
        setCurrentTap((prev) => {
            if (prev && tabs.includes(prev)) {
                return prev;
            }
            return fallbackTap;
        });
    }, [fallbackTap, tabs]);

    // 🔥 추가: formValues 변경 추적 (디버깅용)
    useEffect(() => {
        console.log('📝 [GradeModalContent] formValues 업데이트:', formValues);
    }, [formValues]);

    // 🔥 추가: currentTap 변경 추적
    useEffect(() => {
        console.log('🔄 [GradeModalContent] currentTap 변경:', currentTap, '현재 폼 값:', formValues[currentTap]);
    }, [currentTap, formValues]);

    const currentForm = formValues[currentTap] ?? createEmptyFormValues();

    const handleFormValueChange = (field: keyof FormValues, value: string) => {
        if (!currentTap) {
            return;
        }

        setFormValues((prev) => ({
            ...prev,
            [currentTap]: {
                ...(prev[currentTap] ?? createEmptyFormValues()),
                [field]: value,
            },
        }));
    };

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

        if (!currentTap) {
            alert('편집할 등급을 선택해주세요.');
            return;
        }

        // 🔥 수정: 현재 탭의 폼 데이터 검증
        const currentFormData = formValues[currentTap] ?? createEmptyFormValues();

        console.log('💾 [저장 시도]', {
            currentTap,
            currentFormData,
            type,
            allFormValues: formValues
        });

        // 🔥 추가: 필수 입력 검증
        if (!currentFormData.university && !currentFormData.nationalPublic &&
            !currentFormData.government && !currentFormData.enterprise) {
            alert('최소 하나 이상의 항목을 입력해주세요.');
            return;
        }

        // 수정 모드일 때만 '저장하시겠습니까? Y/N' 확인
        if (type === 'edit') {
            const userConfirm = confirm('저장하시겠습니까?');
            if (!userConfirm) {
                return; // N 선택 시 저장 취소
            }
        } else {
            // 추가 모드일 때는 기존 확인 메시지 사용
            const confirmMsg = '등급을 추가하시겠습니까?';
            if (!confirm(confirmMsg)) return;
        }

        try {
            if (type === 'create') {
                // 추가 모드: 현재 선택된 등급만 추가
                const baseData = initialPositionData?.[currentTap];
                const sanitizedBaseData = toApiCompatiblePayload(baseData);
                const positionStandardData = {
                    ...sanitizedBaseData,
                    lel: (baseData?.lel ?? currentTap) || currentTap,
                    universityCriteria: currentFormData.university || undefined,
                    nationalResearchInstCriteria: currentFormData.nationalPublic || undefined,
                    govResearchInstCriteria: currentFormData.government || undefined,
                    companyCriteria: currentFormData.enterprise || undefined,
                };

                const requestPayload = {
                    insertPositionStandardList: [positionStandardData],
                };

                console.log('📤 [API 전송 데이터 - 추가]', {
                    endpoint: 'POST /InsertPositionStandard',
                    payload: requestPayload,
                    payloadString: JSON.stringify(requestPayload, null, 2),
                });

                const result = await insertMutation.mutateAsync(requestPayload);
                console.log('✅ [등록 성공]', {
                    response: result,
                    responseString: JSON.stringify(result, null, 2),
                });
            } else {
                // 수정 모드: 모든 등급의 데이터를 한 번에 업데이트
                const updateList = tabs.map((level) => {
                    const levelFormData = formValues[level] ?? createEmptyFormValues();
                    const baseData = initialPositionData?.[level];
                    const sanitizedBaseData = toApiCompatiblePayload(baseData);

                    return {
                        ...sanitizedBaseData,
                        lel: (baseData?.lel ?? level) || level,
                        universityCriteria: levelFormData.university?.trim() || undefined,
                        nationalResearchInstCriteria: levelFormData.nationalPublic?.trim() || undefined,
                        govResearchInstCriteria: levelFormData.government?.trim() || undefined,
                        companyCriteria: levelFormData.enterprise?.trim() || undefined,
                    };
                });

                const requestPayload = {
                    updatePositionStandardList: updateList,
                };

                console.log('📤 [API 전송 데이터 - 수정]', {
                    endpoint: 'PUT /UpdatePositionStandard',
                    payload: requestPayload,
                    payloadString: JSON.stringify(requestPayload, null, 2),
                    tabs: tabs,
                    formValues: formValues,
                    initialPositionData: initialPositionData,
                });

                const result = await updateMutation.mutateAsync(requestPayload);
                console.log('✅ [수정 성공]', {
                    response: result,
                    responseString: JSON.stringify(result, null, 2),
                });

                // 🔥 수정: 저장 성공 후 명시적으로 refetch 실행
                console.log('🔄 [명시적 refetch 시작]');

                // 서버 반영을 위한 딜레이
                await new Promise(resolve => setTimeout(resolve, 300));

                if (onAfterSave) {
                    await onAfterSave(); // refetch 실행
                    console.log('✅ [명시적 refetch 완료]');
                }
            }

            alert(type === 'create' ? '등록되었습니다.' : '수정되었습니다.');

            onClose();
        } catch (error) {
            console.error('❌ [저장 실패]', {
                error: error,
                errorType: typeof error,
                errorString: JSON.stringify(error, Object.getOwnPropertyNames(error), 2),
                errorMessage: error instanceof Error ? error.message : String(error),
                errorStack: error instanceof Error ? error.stack : undefined,
            });

            // 🔥 추가: 상세 에러 메시지
            if (error instanceof Error) {
                alert(`저장에 실패했습니다.\n${error.message}`);
            } else {
                alert('저장에 실패했습니다.');
            }
        }
    };

    // 🔥 추가: 디버깅을 위한 현재 상태 표시
    console.log('🎯 [GradeModalContent 렌더링]', {
        type,
        currentTap,
        tabs,
        currentForm,
        allFormValues: formValues
    });

    return (
        <form onSubmit={handleSubmit}>
            {type === 'edit' && tabs.length > 0 && (
                <section className="mb-6">
                    <TabSection
                        currentTap={currentTap}
                        onTapChange={(newTap) => {
                            console.log('🔄 탭 변경:', currentTap, '→', newTap);
                            setCurrentTap(newTap);
                        }}
                        tabs={tabs}
                    />
                </section>
            )}

            <section className="flex flex-wrap border-t border-[#052561] text-[15px]">
                <FormField label="대학" isRequired>
                    <Input
                        name="university"
                        placeholder="대학 입력란입니다."
                        className="w-[470px]"
                        value={currentForm.university}
                        onChange={(e) => {
                            console.log('✏️ [대학 입력]', e.target.value);
                            handleFormValueChange('university', e.target.value);
                        }}
                    />
                </FormField>
                <FormField label="국 · 공립 연구 기관" isRequired>
                    <Input
                        name="nationalPublic"
                        placeholder="국 · 공립 연구 기관 입력란입니다."
                        className="w-[470px]"
                        value={currentForm.nationalPublic}
                        onChange={(e) => {
                            console.log('✏️ [국공립 입력]', e.target.value);
                            handleFormValueChange('nationalPublic', e.target.value);
                        }}
                    />
                </FormField>
                <FormField label="정부출연 연구기관" isRequired>
                    <Input
                        name="government"
                        placeholder="정부출연 연구기관 입력란입니다."
                        className="w-[470px]"
                        value={currentForm.government}
                        onChange={(e) => {
                            console.log('✏️ [정부출연 입력]', e.target.value);
                            handleFormValueChange('government', e.target.value);
                        }}
                    />
                </FormField>
                <FormField label="기업체" isRequired>
                    <Input
                        name="enterprise"
                        placeholder="기업체 입력란입니다."
                        className="w-[470px]"
                        value={currentForm.enterprise}
                        onChange={(e) => {
                            console.log('✏️ [기업체 입력]', e.target.value);
                            handleFormValueChange('enterprise', e.target.value);
                        }}
                    />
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