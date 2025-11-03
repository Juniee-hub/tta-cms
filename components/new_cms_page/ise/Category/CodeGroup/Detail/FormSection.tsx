'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Textarea from '@/components/ui/new-cms/Textarea';
import { CATEGORY } from '@/lib/data/ise/dropdown';
import BottomSection from './BottomSection';
import { useGetCodeGroupDetail, useInsertCodeGroup, useUpdateCodeGroup } from '../../hooks';
import { ISE } from '@/constants/routes';

interface Props {
    state: string;
}

const FormSection = ({ state }: Props) => {
    const router = useRouter();
    const isCreate = state === 'create';
    const codeGrpSeq = !isCreate ? state : '';

    // API hooks
    const { data: codeGroupData, isLoading } = useGetCodeGroupDetail(codeGrpSeq);
    const insertMutation = useInsertCodeGroup();
    const updateMutation = useUpdateCodeGroup();

    // Form state
    const [codeGrpNm, setCodeGrpNm] = useState<string>('');
    const [codeGrpInfo, setCodeGrpInfo] = useState<string>('');
    const [useYn, setUseYn] = useState<string>('사용');

    // 수정 모드일 때 데이터 로드
    useEffect(() => {
        if (codeGroupData && !isCreate) {
            setCodeGrpNm(codeGroupData.codeGrpNm || '');
            setCodeGrpInfo(codeGroupData.codeGrpInfo || '');
            setUseYn(codeGroupData.useYn === 'Y' ? '사용' : '미사용');
        }
    }, [codeGroupData, isCreate]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!codeGrpNm.trim()) {
            alert('코드 그룹명을 입력해주세요.');
            return;
        }

        if (!confirm(isCreate ? '등록하시겠습니까?' : '수정하시겠습니까?')) {
            return;
        }

        try {
            // 사용여부 변환 (사용 → Y, 미사용 → N)
            const useYnValue = useYn === '사용' ? 'Y' : 'N';

            if (isCreate) {
                // 등록
                const result = await insertMutation.mutateAsync({
                    codeGrpNm: codeGrpNm.trim(),
                    codeGrpInfo: codeGrpInfo.trim() || undefined,
                    useYn: useYnValue,
                });
                
                // resultMsg로 실제 성공/실패 확인
                if (result.resultMsg && result.resultMsg.includes('성공')) {
                    alert('등록되었습니다.');
                    router.push(ISE.CATEGORY.CODE_GROUP);
                } else {
                    alert(result.resultMsg || '등록에 실패했습니다.');
                }
            } else {
                // 수정
                const result = await updateMutation.mutateAsync({
                    codeGrpSeq: codeGrpSeq,
                    codeGrpNm: codeGrpNm.trim(),
                    codeGrpInfo: codeGrpInfo.trim() || undefined,
                    useYn: useYnValue,
                });
                
                // resultMsg로 실제 성공/실패 확인
                if (result.resultMsg && result.resultMsg.includes('성공')) {
                    alert('수정되었습니다.');
                    router.push(ISE.CATEGORY.CODE_GROUP);
                } else {
                    alert(result.resultMsg || '수정에 실패했습니다.');
                }
            }
        } catch (error) {
            console.error('저장 실패:', error);
            alert('저장에 실패했습니다.');
        }
    };

    if (isLoading && !isCreate) {
        return <div className="mt-5 text-center">로딩중...</div>;
    }

    return (
        <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <FormField label="코드 그룹명" isRequired>
                    <Input 
                        name="codeGrpNm" 
                        placeholder="코드 그룹명 입력란입니다." 
                        value={codeGrpNm}
                        onChange={(e) => setCodeGrpNm(e.target.value)}
                    />
                </FormField>
                {!isCreate && (
                    <FormField label="코드 번호">
                        {codeGroupData?.codeGrpSeq || '-'} (자동생성)
                    </FormField>
                )}
                <FormField label="사용여부">
                    <Dropdown 
                        label={useYn} 
                        items={CATEGORY.STATE} 
                        currentValue={useYn} 
                        onChangeValue={(value) => setUseYn(value)} 
                    />
                </FormField>
                <FormField label="코드 그룹 설명">
                    <Textarea 
                        name="codeGrpInfo" 
                        placeholder="코드 그룹 설명 입력란입니다." 
                        value={codeGrpInfo}
                        onChange={(e) => setCodeGrpInfo(e.target.value)}
                    />
                </FormField>
                <BottomSection state={state} />
            </section>
        </form>
    );
};

export default FormSection;
