'use client';

import { useState, useEffect } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import { CATEGORY } from '@/lib/data/ise/dropdown';
import { useGetCodeDetail, useUpdateCode } from '../hooks';

interface Props {
    cdSeq: number | null;
    onClose: () => void;
}

const EditModalContent = ({ cdSeq, onClose }: Props) => {
    const { data: codeData, isLoading } = useGetCodeDetail(cdSeq || 0);
    const updateMutation = useUpdateCode();

    const [cdNm, setCdNm] = useState('');
    const [cd, setCd] = useState('');
    const [useYn, setUseYn] = useState<string>('사용');

    // 데이터 로드 시 폼 초기화
    useEffect(() => {
        if (codeData) {
            setCdNm(codeData.cdNm || '');
            setCd(codeData.cd || '');
            setUseYn(codeData.useYn === 'Y' ? '사용' : '미사용');
        }
    }, [codeData]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!cd.trim()) {
            alert('코드를 입력해주세요.');
            return;
        }

        // 코드는 숫자 문자열이어야 함
        if (!/^\d+$/.test(cd.trim())) {
            alert('코드는 숫자만 입력 가능합니다.');
            return;
        }

        if (!cdNm.trim()) {
            alert('코드명을 입력해주세요.');
            return;
        }

        if (!confirm('저장하시겠습니까?')) {
            return;
        }

        if (!cdSeq) {
            alert('코드 시퀀스가 없습니다.');
            return;
        }

        try {
            const useYnValue = useYn === '사용' ? 'Y' : 'N';

            const result = await updateMutation.mutateAsync({
                cdSeq,
                cdNm: cdNm.trim(),
                cd: cd.trim(),
                useYn: useYnValue,
            });

            // resultMsg로 실제 성공/실패 확인
            if (result.resultMsg && result.resultMsg.includes('성공')) {
                alert('저장되었습니다.');
                onClose();
            } else {
                alert(result.resultMsg || '저장에 실패했습니다.');
            }
        } catch (error) {
            console.error('저장 실패:', error);
            alert('저장에 실패했습니다.');
        }
    };

    if (isLoading) {
        return (
            <div className="w-[750px] p-5 text-center">
                로딩중...
            </div>
        );
    }

    return (
        <form className="w-[750px]" onSubmit={handleSubmit}>
            <section className="flex flex-wrap border-t border-[#052561] text-[15px]">
                <FormField label="코드그룹">
                    {codeData?.codeGrpNm || '-'}
                </FormField>
                <FormField label="코드" isRequired>
                    <Input 
                        name="cd" 
                        placeholder="숫자만 입력 가능합니다. (예: 10)" 
                        value={cd}
                        onChange={(e) => setCd(e.target.value)}
                    />
                </FormField>
                <FormField label="코드명" isRequired>
                    <Input 
                        name="cdNm" 
                        placeholder="코드명 입력란입니다." 
                        value={cdNm}
                        onChange={(e) => setCdNm(e.target.value)}
                    />
                </FormField>
                <FormField label="사용여부">
                    <Dropdown 
                        label={useYn} 
                        items={CATEGORY.STATE} 
                        currentValue={useYn} 
                        onChangeValue={(value) => setUseYn(value)} 
                    />
                </FormField>
            </section>

            <section className="mt-5 flex justify-center gap-3">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose} type="button">
                    닫기
                </Button>
                <Button 
                    width="w-[108px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    type="submit"
                    disabled={updateMutation.isPending}
                >
                    {updateMutation.isPending ? '저장중...' : '저장'}
                </Button>
            </section>
        </form>
    );
};

export default EditModalContent;
