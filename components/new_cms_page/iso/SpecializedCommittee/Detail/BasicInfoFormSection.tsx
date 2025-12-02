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
    registerDate?: string; // 등록일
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
    // 오늘 날짜를 등록일로 설정
    const getTodayDate = () => new Date().toISOString().split('T')[0].replace(/-/g, '.');

    const [viceSecretaryInfoDatas, setViceSecretaryInfoDatas] = useState<InfoDataType[]>([
        {
            id: 1,
            country: '선택',
            affiliation: '선택',
            convenerName: '',
            active: '선택',
            registerDate: getTodayDate(),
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
            registerDate: getTodayDate(),
        },
    ]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        console.log('🔍 [BasicInfoFormSection] handleSubmit 호출됨', { isCreate });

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

            // 기술심의회 문자열을 고유번호로 변환 (임시: 실제 API에서 고유번호를 가져와야 함)
            // TODO: 기술심의회 드롭다운에서 고유번호를 직접 가져오도록 수정 필요
            const councilRefMap: Record<string, string> = {
                'JTC1': '001', // 임시 값, 실제 고유번호로 변경 필요
                'ISO': '002',  // 임시 값, 실제 고유번호로 변경 필요
                'IEC': '003',  // 임시 값, 실제 고유번호로 변경 필요
            };
            const councilRef = dropdownItems.techCouncil !== '선택'
                ? (councilRefMap[dropdownItems.techCouncil] || dropdownItems.techCouncil)
                : '';

            // 간사정보와 의장정보를 JSON 문자열로 변환
            const chariManUnitList = JSON.stringify({
                viceSecretary: viceSecretaryInfoDatas.filter(item =>
                    item.country !== '선택' &&
                    item.affiliation !== '선택' &&
                    item.convenerName !== '' &&
                    item.active !== '선택'
                ),
                chairman: defaultInfoDatas.filter(item =>
                    item.country !== '선택' &&
                    item.affiliation !== '선택' &&
                    item.convenerName !== '' &&
                    item.active !== '선택'
                ),
            });

            const apiParams = {
                status: stateReverseMap[dropdownItems.state] || 'A',
                cmtType: typeReverseMap[dropdownItems.type] || 'A',
                cmtName: formData.get('scNo') as string,
                cmtNameKor: formData.get('scKor') as string,
                cmtNameEng: formData.get('scEng') as string,
                councilRef: councilRef,
                chariManUnitList: chariManUnitList,
            };

            console.log('📝 [BasicInfoFormSection] API 파라미터:', apiParams);
            console.log('📝 [BasicInfoFormSection] 드롭다운 상태:', dropdownItems);
            console.log('📝 [BasicInfoFormSection] 간사정보:', viceSecretaryInfoDatas);
            console.log('📝 [BasicInfoFormSection] 의장정보:', defaultInfoDatas);

            if (isCreate) {
                console.log('✅ [BasicInfoFormSection] 전문위원회 등록 API 호출 시작');
                // 전문위원회 등록
                await insertExpertCommittee(apiParams);
                console.log('✅ [BasicInfoFormSection] 전문위원회 등록 API 호출 완료');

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
