'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { SPECIALIZED_COMMITTEE } from '@/lib/data/iso/dropdown';
import InfoSection from './InfoSection';
import { updateExpertCommittee, insertExpertCommittee } from '../api';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

export type InfoDataType = {
    id: number;
    country: string;
    affiliation: string;
    convenerName: string;
    active: string;
    termStartDate?: string;
    termEndDate?: string;
};

interface Props {
    children: React.ReactNode;
    isCreate?: boolean;
    committeeId: string;
}

const BasicInfoFormSection = ({ children, isCreate, committeeId }: Props) => {
    const { toast } = useToast();
    const router = useRouter();

    const [dropdownItems, setDropdownItems] = useState({
        state: '선택',
        type: '선택',
        techCouncil: '선택',
        active: '선택',
    });
    const [viceSecretaryInfoDatas, setViceSecretaryInfoDatas] = useState<InfoDataType[]>([
        {
            id: 1,
            country: '선택',
            affiliation: '선택',
            convenerName: '',
            active: '선택',
        },
    ]);
    const [defaultInfoDatas, setDefaultInfoDatas] = useState<InfoDataType[]>([
        {
            id: 1,
            country: '선택',
            affiliation: '선택',
            convenerName: '',
            active: '선택',
            termStartDate: '',
            termEndDate: '',
        },
    ]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const formData = new FormData(e.currentTarget);
            
            // 드롭다운 값을 API 파라미터 값으로 변환
            const stateReverseMap: Record<string, string> = {
                '운영': 'A',
                '정지': 'B',
                '폐지': 'C',
            };

            const typeReverseMap: Record<string, string> = {
                'JTC1': 'A',
                'ISO': 'B',
                'IEC': 'C',
            };

            const apiParams = {
                status: stateReverseMap[dropdownItems.state] || 'A',
                cmtType: typeReverseMap[dropdownItems.type] || 'A',
                cmtName: formData.get('scNo') as string,
                cmtNameKor: formData.get('scKor') as string,
                cmtNameEng: formData.get('scEng') as string,
                councilRef: dropdownItems.techCouncil,
                viewMenu: '[]', // TODO: viewMenu 처리 필요
            };

            if (isCreate) {
                // 전문위원회 등록
                await insertExpertCommittee(apiParams);

                toast({
                    title: '성공',
                    description: '전문위원회가 등록되었습니다.',
                });
            } else {
                // 전문위원회 수정
                await updateExpertCommittee({
                    idx: committeeId,
                    ...apiParams,
                });

                toast({
                    title: '성공',
                    description: '전문위원회 정보가 수정되었습니다.',
                });
            }

            // 목록으로 이동
            router.push(ISO.SPECIALIZED_COMMITTEE);
        } catch (error: any) {
            toast({
                title: '오류',
                description: error.message || `전문위원회 ${isCreate ? '등록' : '수정'}에 실패했습니다.`,
                variant: 'destructive',
            });
        }
    };

    return (
        <form className="mt-5 flex flex-wrap text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-col gap-[10px]">
                <SubTitle>기본 정보</SubTitle>
                <div className="border-t border-[#052561]">
                    <FormField label="상태">
                        <Dropdown
                            label={dropdownItems.state}
                            items={SPECIALIZED_COMMITTEE.TS_SC_STATE}
                            currentValue={dropdownItems.state}
                            onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                            width="w-[520px]"
                        />
                    </FormField>
                    <FormField label="위원회 구분">
                        <Dropdown
                            label={dropdownItems.type}
                            items={SPECIALIZED_COMMITTEE.TS_SC_TYPE}
                            currentValue={dropdownItems.type}
                            onChangeValue={(value) => setDropdownItems({ ...dropdownItems, type: value })}
                            width="w-[520px]"
                        />
                    </FormField>
                    <FormField label="위원회명(SC_NO)">
                        <Input name="scNo" placeholder="위원회명 입력란입니다." className="w-[520px]" />
                    </FormField>
                    <FormField label="SC 국문">
                        <Input name="scKor" placeholder="SC 국문 입력란입니다." className="w-[520px]" />
                    </FormField>
                    <FormField label="SC 영문">
                        <Input name="scEng" placeholder="SC 영문 입력란입니다." className="w-[520px]" />
                    </FormField>
                    <FormField label="기술심의회">
                        <Dropdown
                            label={dropdownItems.techCouncil}
                            items={SPECIALIZED_COMMITTEE.TS_SC_TYPE}
                            currentValue={dropdownItems.techCouncil}
                            onChangeValue={(value) => setDropdownItems({ ...dropdownItems, techCouncil: value })}
                            width="w-[520px]"
                        />
                    </FormField>
                    {isCreate ? (
                        <>
                            <FormField label="대표 전문위원">
                                <Input name="chiefExpert" placeholder="대표 전문위원 입력란입니다." className="w-[520px]" />
                            </FormField>
                        </>
                    ) : (
                        <>
                            <FormField label="대표 전문위원">대표 전문위원명</FormField>
                            <FormField label="생성일/폐지일">YYYY-MMDD HH:MM:SS / YYYY-MMDD HH:MM:SS</FormField>
                        </>
                    )}
                </div>
            </section>

            <InfoSection label="간사 정보" type="viceSecretary" infoDatas={viceSecretaryInfoDatas} setInfoDatas={setViceSecretaryInfoDatas} />
            <InfoSection label="의장 정보" infoDatas={defaultInfoDatas} setInfoDatas={setDefaultInfoDatas} />

            {children}
        </form>
    );
};

export default BasicInfoFormSection;
