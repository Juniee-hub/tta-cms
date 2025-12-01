'use client';

import { useEffect, useMemo, useState } from 'react';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import FormField from '@/components/new_cms/common/form/FormField';
import Button from '@/components/ui/new-cms/Button';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import GradeModalContent, { type TapType } from './GradeModalContent';
import { useGetPositionStandardList } from '@/components/new_cms_page/ise/Category/hooks';

export type PositionStandardDisplayItem = {
    lel?: string | null;
    areaLel?: string | null;
    ddEpn?: string | number | null;
    fdEpn?: string | number | null;
    stayEpn?: string | number | null;
    universityCriteria?: string | null;
    nationalResearchInstCriteria?: string | null;
    govResearchInstCriteria?: string | null;
    companyCriteria?: string | null;
    [key: string]: any;
};

const createEmptyPositionStandard = (): PositionStandardDisplayItem => ({
    lel: '',
    areaLel: '',
    ddEpn: '',
    fdEpn: '',
    stayEpn: '',
    universityCriteria: '',
    nationalResearchInstCriteria: '',
    govResearchInstCriteria: '',
    companyCriteria: '',
});

const DEFAULT_LEVELS = ['책임급', '선임급'];

const PositionAllowanceSection = () => {
    // API hooks
    const { data: positionStandardData, refetch: refetchPositionStandardList } = useGetPositionStandardList();

    const [isGradeModalOpen, setIsGradeModalOpen] = useState(false);
    const [gradeModalType, setGradeModalType] = useState<'create' | 'edit'>('create');
    const [gradeModalInitialTap, setGradeModalInitialTap] = useState<TapType>('책임급');
    const [positionStandards, setPositionStandards] = useState<Record<string, PositionStandardDisplayItem>>({});
    const [levelOrder, setLevelOrder] = useState<string[]>(DEFAULT_LEVELS);

    // API 데이터로 초기화
    useEffect(() => {
        console.log('📊 [PositionAllowanceSection] positionStandardData 업데이트:', positionStandardData);

        if (!Array.isArray(positionStandardData) || positionStandardData.length === 0) {
            setPositionStandards({});
            setLevelOrder(DEFAULT_LEVELS);
            return;
        }

        const nextStandards: Record<string, PositionStandardDisplayItem> = {};
        const orderedLevels: string[] = [];

        positionStandardData.forEach((item) => {
            if (!item) {
                return;
            }

            const rawLevel = typeof item.lel === 'string' ? item.lel.trim() : item.lel;
            const levelKey = rawLevel || '';
            if (!levelKey) {
                return;
            }

            if (!orderedLevels.includes(levelKey)) {
                orderedLevels.push(levelKey);
            }

            nextStandards[levelKey] = {
                ...createEmptyPositionStandard(),
                ...item,
                lel: item.lel ?? levelKey,
            };
        });

        console.log('✅ [PositionAllowanceSection] 변환된 데이터:', {
            nextStandards,
            orderedLevels,
        });

        setPositionStandards(nextStandards);
        setLevelOrder(orderedLevels.length > 0 ? orderedLevels : DEFAULT_LEVELS);

    }, [positionStandardData]);

    const resolvedLevels = useMemo(() => (levelOrder.length > 0 ? levelOrder : DEFAULT_LEVELS), [levelOrder]);

    const enterpriseList = useMemo(() => {
        const parse = (value?: string | null): string[] =>
            value
                ? value
                    .split(/\r?\n|,/)
                    .map((text) => text.trim())
                    .filter(Boolean)
                    .map((text) => text.replace(/^[\-\u2022]+\s*/, '').trim())
                    .filter(Boolean)
                : [];

        const result: Record<string, string[]> = {};
        resolvedLevels.forEach((level) => {
            result[level] = parse(positionStandards[level]?.companyCriteria);
        });
        return result;
    }, [positionStandards, resolvedLevels]);

    const hasMeaningfulData = (level: string) => {
        const item = positionStandards[level];
        if (!item) {
            return false;
        }

        const targets: Array<keyof PositionStandardDisplayItem> = [
            'universityCriteria',
            'nationalResearchInstCriteria',
            'govResearchInstCriteria',
            'companyCriteria',
        ];

        return targets.some((key) => {
            const value = item[key];
            if (typeof value === 'string') {
                return value.trim().length > 0;
            }
            return value !== undefined && value !== null;
        });
    };

    const resolveInitialTapForEdit = (): TapType => {
        const levelWithData = resolvedLevels.find((level) => hasMeaningfulData(level));
        return levelWithData ?? resolvedLevels[0] ?? '책임급';
    };

    const getCriteriaValue = (level: string, key: keyof PositionStandardDisplayItem) => {
        const value = positionStandards[level]?.[key];

        if (value === undefined || value === null) {
            return '-';
        }

        if (typeof value === 'string') {
            const trimmed = value.trim();
            return trimmed.length > 0 ? trimmed : '-';
        }

        return String(value);
    };

    const handleEditClick = () => {
        console.log('✏️ [수정 버튼 클릭]', {
            positionStandards,
            resolvedLevels,
        });
        setGradeModalType('edit');
        setGradeModalInitialTap(resolveInitialTapForEdit());
        setIsGradeModalOpen(true);
    };

    const handleCreateClick = () => {
        console.log('➕ [추가 버튼 클릭]');
        setGradeModalType('create');
        setGradeModalInitialTap(resolvedLevels[0] ?? '책임급');
        setIsGradeModalOpen(true);
    };

    const handleModalClose = () => {
        console.log('🚪 [모달 닫힘] refetch 실행');
        setIsGradeModalOpen(false);
        // 🔥 모달 닫힐 때 refetch (안전장치)
        refetchPositionStandardList();
    };

    const renderEnterpriseItems = (items: string[]) => {
        if (items.length === 0) {
            return <p>-</p>;
        }

        return items.map((item, idx) => (
            <p key={`${item}-${idx}`} className="text-left">
                - {item}
            </p>
        ));
    };

    return (
        <>
            <section>
                <SubTitle>2. 직급별 계상기준</SubTitle>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField label="구분" labelColor="bg-[#ECF2FE]" className="bg-[#ECF2FE]">
                        <div className="flex w-full flex-wrap justify-around gap-4 font-bold text-[#052561]">
                            {resolvedLevels.map((level) => (
                                <h3 key={level} className="min-w-[120px] flex-1 text-center">
                                    {level}
                                </h3>
                            ))}
                        </div>
                    </FormField>
                    <FormField label="대학" labelColor="bg-[#D8E5FD]">
                        <div className="flex w-full flex-wrap justify-around gap-4">
                            {resolvedLevels.map((level) => (
                                <p key={`${level}-university`} className="min-w-[120px] flex-1 text-center">
                                    {getCriteriaValue(level, 'universityCriteria')}
                                </p>
                            ))}
                        </div>
                    </FormField>
                    <FormField label="국 · 공립 연구 기관" labelColor="bg-[#D8E5FD]">
                        <div className="flex w-full flex-wrap justify-around gap-4">
                            {resolvedLevels.map((level) => (
                                <p key={`${level}-national`} className="min-w-[120px] flex-1 text-center">
                                    {getCriteriaValue(level, 'nationalResearchInstCriteria')}
                                </p>
                            ))}
                        </div>
                    </FormField>
                    <FormField label="정부출연 연구기관" labelColor="bg-[#D8E5FD]">
                        <div className="flex w-full flex-wrap justify-around gap-4">
                            {resolvedLevels.map((level) => (
                                <p key={`${level}-government`} className="min-w-[120px] flex-1 text-center">
                                    {getCriteriaValue(level, 'govResearchInstCriteria')}
                                </p>
                            ))}
                        </div>
                    </FormField>
                    <FormField label="기업체" labelColor="bg-[#D8E5FD]">
                        <div className="flex w-full flex-wrap gap-4">
                            {resolvedLevels.map((level) => (
                                <div key={`${level}-enterprise`} className="min-w-[150px] flex-1 text-left">
                                    {renderEnterpriseItems(enterpriseList[level] ?? [])}
                                </div>
                            ))}
                        </div>
                    </FormField>
                </div>
            </section>
            <section className="mt-5 flex justify-end gap-3">
                <Button width="w-[120px]" fontWeight="bold" onClick={handleEditClick}>
                    수정
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleCreateClick}>
                    추가
                </Button>
            </section>
            <ModalLayout
                isOpen={isGradeModalOpen}
                onClose={handleModalClose}
                title={gradeModalType === 'create' ? '등급 추가' : '등급 수정'}
                width="w-[1228px]"
            >
                <GradeModalContent
                    type={gradeModalType}
                    onClose={handleModalClose}
                    initialTap={gradeModalInitialTap}
                    initialPositionData={positionStandards}
                    availableLevels={resolvedLevels}
                    onAfterSave={async () => {
                        console.log('🔄 [onAfterSave 실행]');
                        // 서버 반영을 위한 딜레이
                        await new Promise(resolve => setTimeout(resolve, 300));
                        const result = await refetchPositionStandardList();
                        console.log('✅ [refetch 결과]', {
                            data: result.data,
                            status: result.status,
                            isSuccess: result.isSuccess,
                            isError: result.isError,
                        });
                    }}
                />
            </ModalLayout>
        </>
    );
};

export default PositionAllowanceSection;