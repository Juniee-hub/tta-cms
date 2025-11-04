'use client';

import { useState, useEffect } from 'react';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import FormField from '@/components/new_cms/common/form/FormField';
import Button from '@/components/ui/new-cms/Button';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import GradeModalContent from './GradeModalContent';
import { useGetPositionStandardList } from '@/components/new_cms_page/ise/Category/hooks';

const PositionAllowanceSection = () => {
    // API hooks
    const { data: positionStandardData, error: positionStandardError, isLoading } = useGetPositionStandardList();

    const [isGradeModalOpen, setIsGradeModalOpen] = useState(false);
    const [gradeModalType, setGradeModalType] = useState<'create' | 'edit'>('create');
    const [displayData, setDisplayData] = useState({
        positionAllowance: {
            university: {
                lead: '',
                senior: '',
            },
            nationalPublic: {
                lead: '',
                senior: '',
            },
            government: '',
            enterprise: {
                lead: [],
                senior: [],
            },
        },
    });

    // API 데이터로 초기화
    useEffect(() => {
        if (positionStandardData && positionStandardData.length > 0) {
            // API 데이터를 UI 형식으로 변환
            const apiData = positionStandardData[0];
            
            setDisplayData({
                positionAllowance: {
                    university: {
                        lead: apiData.universityCriteria || '부교수 이상',
                        senior: apiData.universityCriteria || '조교수 이상',
                    },
                    nationalPublic: {
                        lead: apiData.nationalResearchInstCriteria || '4급 이상 직원',
                        senior: apiData.nationalResearchInstCriteria || '5급 이하 직원',
                    },
                    government: apiData.govResearchInstCriteria || '해당 연구기관의 연구 직급',
                    enterprise: {
                        lead: apiData.companyCriteria ? [apiData.companyCriteria] : ['학사학위 취득 후 10년 이상의 연구 경력 소유자'],
                        senior: apiData.companyCriteria ? [apiData.companyCriteria] : ['학사 학위 취득자'],
                    },
                },
            });
        }
    }, [positionStandardData]);
    const actions = {
        onEdit: () => {
            setGradeModalType('edit');
            setIsGradeModalOpen(true);
        },
        onCreate: () => {
            setGradeModalType('create');
            setIsGradeModalOpen(true);
        },
    };

    const handleModalClose = () => {
        setIsGradeModalOpen(false);
    };
    return (
        <>
            <section>
                <SubTitle>2. 직급별 계상기준</SubTitle>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField label="구분" labelColor="bg-[#ECF2FE]" className="bg-[#ECF2FE]">
                        <div className="flex w-full justify-around font-bold text-[#052561]">
                            <h3>책임급</h3>
                            <h3>선임급</h3>
                        </div>
                    </FormField>
                    <FormField label="대학" labelColor="bg-[#D8E5FD]">
                        <div className="flex w-full justify-around">
                            <p>{displayData.positionAllowance.university.lead}</p>
                            <p>{displayData.positionAllowance.university.senior}</p>
                        </div>
                    </FormField>
                    <FormField label="국 · 공립 연구 기관" labelColor="bg-[#D8E5FD]">
                        <div className="flex w-full justify-around">
                            <p>{displayData.positionAllowance.nationalPublic.lead}</p>
                            <p>{displayData.positionAllowance.nationalPublic.senior}</p>
                        </div>
                    </FormField>
                    <FormField label="정부출연 연구기관" labelColor="bg-[#D8E5FD]">
                        <div className="w-full text-center">{displayData.positionAllowance.government}</div>
                    </FormField>
                    <FormField label="기업체" labelColor="bg-[#D8E5FD]">
                        <div className="flex w-full">
                            <div className="w-1/2 text-center">
                                {displayData.positionAllowance.enterprise.lead.map((item, idx) => (
                                    <p key={idx}>- {item}</p>
                                ))}
                            </div>
                            <div className="w-1/2 text-center">
                                {displayData.positionAllowance.enterprise.senior.map((item, idx) => (
                                    <p key={idx}>- {item}</p>
                                ))}
                            </div>
                        </div>
                    </FormField>
                </div>
            </section>
            <section className="mt-5 flex justify-end gap-3">
                <Button width="w-[120px]" fontWeight="bold" onClick={actions.onEdit}>
                    수정
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onCreate}>
                    추가
                </Button>
            </section>
            <ModalLayout isOpen={isGradeModalOpen} onClose={handleModalClose} title={gradeModalType === 'create' ? '등급 추가' : '등급 수정'} width="w-[1228px]">
                <GradeModalContent type={gradeModalType} onClose={handleModalClose} />
            </ModalLayout>
        </>
    );
};

export default PositionAllowanceSection;
