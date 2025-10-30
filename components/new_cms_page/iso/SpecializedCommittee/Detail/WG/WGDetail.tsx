'use client';

import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TabSection from '../TabSection';
import BasicInfoFormSection from '../BasicInfoFormSection';
import BottomSection from './BottomSection';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { SPECIALIZED_COMMITTEE } from '@/lib/data/iso/dropdown';
import InfoSection from '../InfoSection';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import { InfoDataType } from '../BasicInfoFormSection';
import { insertWG, updateWG, deleteWG } from '../../api';
import { useToast } from '@/hooks/use-toast';
import { ISO } from '@/constants/routes';

export type TapType = 'TS/SC 기본 정보' | 'WG 세팅';

const WGDetail = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('WG 세팅');
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();

    // URL에서 ID 추출
    // 경로: /cms/apps/ISO/specialized-committee/create/wg/{id}
    // 등록: id='create', query: ?committeeId={committeeId}
    // 수정: id={wgId}
    const pathSegments = pathname?.split('/') || [];
    const wgId = pathSegments[pathSegments.length - 1];
    const isCreate = wgId === 'create';
    
    // committeeId는 쿼리 파라미터에서 가져옴
    const committeeId = searchParams?.get('committeeId') || '';

    const [dropdownItems, setDropdownItems] = useState({
        category: '선택',
        state: '선택',
    });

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
        
        // 수정/등록 확인
        const confirmMessage = isCreate 
            ? 'WG를 등록하시겠습니까?' 
            : '수정하시겠습니까?';
        
        if (!window.confirm(confirmMessage)) {
            return;
        }

        try {
            const formData = new FormData(e.currentTarget);

            // 드롭다운 값을 API 파라미터 값으로 변환
            const categoryReverseMap: Record<string, string> = {
                'WG': 'A',
                'AG': 'B',
                'AHG': 'C',
                'JWG': 'D',
            };

            const stateReverseMap: Record<string, string> = {
                '사용함': 'Y',
                '사용안함': 'N',
            };

            if (isCreate) {
                // WG 등록
                await insertWG({
                    tbExpCmtRef: committeeId,
                    status: stateReverseMap[dropdownItems.state] || 'Y',
                    wgType: categoryReverseMap[dropdownItems.category] || 'A',
                    wgName: formData.get('abbreviation') as string,
                    wgNameKor: formData.get('nameKo') as string,
                    wgNameEng: formData.get('nameEng') as string,
                    userId: 'admin', // TODO: 실제 사용자 ID로 변경
                });

                toast({
                    title: '성공',
                    description: 'WG가 등록되었습니다.',
                });
            } else {
                // WG 수정
                await updateWG({
                    idx: wgId,
                    status: stateReverseMap[dropdownItems.state] || 'Y',
                    wgType: categoryReverseMap[dropdownItems.category] || 'A',
                    wgName: formData.get('abbreviation') as string,
                    wgNameKor: formData.get('nameKo') as string,
                    wgNameEng: formData.get('nameEng') as string,
                });

                toast({
                    title: '성공',
                    description: 'WG가 수정되었습니다.',
                });
            }

            // 전문위원회 상세 페이지의 WG 세팅 탭으로 이동
            router.push(`${ISO.SPECIALIZED_COMMITTEE}/${committeeId}`);
        } catch (error: any) {
            toast({
                title: '오류',
                description: error.message || `WG ${isCreate ? '등록' : '수정'}에 실패했습니다.`,
                variant: 'destructive',
            });
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('삭제하시겠습니까?')) {
            return;
        }

        try {
            await deleteWG({ idx: wgId });

            toast({
                title: '성공',
                description: 'WG가 삭제되었습니다.',
            });

            // 전문위원회 상세 페이지의 WG 세팅 탭으로 이동
            router.push(`${ISO.SPECIALIZED_COMMITTEE}/${committeeId}`);
        } catch (error: any) {
            toast({
                title: '오류',
                description: error.message || 'WG 삭제에 실패했습니다.',
                variant: 'destructive',
            });
        }
    };

    return (
        <>
            <Title>전문위원회 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />
            {currentTap === 'TS/SC 기본 정보' ? (
                <BasicInfoFormSection isCreate={isCreate} committeeId={committeeId}>
                    <BottomSection isCreate={isCreate} />
                </BasicInfoFormSection>
            ) : (
                <form className="mt-5 flex flex-wrap text-[15px]" onSubmit={handleSubmit}>
                    <section className="flex w-full flex-col gap-[10px]">
                        <SubTitle>기본 정보</SubTitle>
                        <div className="border-t border-[#052561]">
                            <FormField label="WG 구분">
                                <Dropdown
                                    label={dropdownItems.category}
                                    items={SPECIALIZED_COMMITTEE.TS_SC_TYPE}
                                    currentValue={dropdownItems.category}
                                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, category: value })}
                                    width="w-[520px]"
                                />
                            </FormField>
                            <FormField label="WG 약어">
                                <div className="flex flex-col gap-[10px]">
                                    <FormSubField>
                                        <Input name="abbreviation" placeholder="WG 약어 입력란입니다." className="w-[520px]" />
                                    </FormSubField>
                                    <FormSubField>
                                        <p className="font-normal text-[#0B50D0]">* 입력한 약어는 위원회의 워킹그룹명으로 반영됩니다.</p>
                                    </FormSubField>
                                </div>
                            </FormField>
                            <FormField label="WG 국문">
                                <Input name="nameKo" placeholder="WG 국문 입력란입니다." className="w-[520px]" />
                            </FormField>
                            <FormField label="WG 영문">
                                <Input name="nameEng" placeholder="WG 영문 입력란입니다." className="w-[520px]" />
                            </FormField>
                            <FormField label="처리상태">
                                <Dropdown
                                    label={dropdownItems.state}
                                    items={SPECIALIZED_COMMITTEE.TS_SC_STATE}
                                    currentValue={dropdownItems.state}
                                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                                    width="w-[520px]"
                                />
                            </FormField>
                        </div>
                    </section>

                    <InfoSection label="의장 정보" infoDatas={defaultInfoDatas} setInfoDatas={setDefaultInfoDatas} />
                    <BottomSection isCreate={isCreate} onDelete={isCreate ? undefined : handleDelete} />
                </form>
            )}
        </>
    );
};

export default WGDetail;
