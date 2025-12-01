'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { useInsertCode, useGetCodeGroupList } from '../hooks';

interface Props {
    onClose: () => void;
}

const CreateModalContent = ({ onClose }: Props) => {
    const insertMutation = useInsertCode();
    const { data: codeGroupData } = useGetCodeGroupList({ page: 0, size: 100 }); // 코드그룹 목록

    const [cdNm, setCdNm] = useState('');
    const [cd, setCd] = useState('');
    const [codeGrpSeq, setCodeGrpSeq] = useState('');

    const codeGroups = codeGroupData?.content ?? [];

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!codeGrpSeq) {
            alert('코드그룹을 선택해주세요.');
            return;
        }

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

        if (!confirm('등록하시겠습니까?')) {
            return;
        }

        try {
            // codeGrpSeq를 string으로 명시적 변환 (API가 string 타입을 요구)
            const codeGrpSeqValue = String(codeGrpSeq).trim();

            if (!codeGrpSeqValue || codeGrpSeqValue === '0') {
                alert('코드그룹을 선택해주세요.');
                return;
            }

            const requestParams = {
                cdNm: cdNm.trim(),
                codeGrpSeq: codeGrpSeqValue,
                cd: cd.trim(),
            };

            console.log('📤 [CreateModalContent] 코드 등록 요청:', requestParams);

            const result = await insertMutation.mutateAsync(requestParams);

            console.log('📥 [CreateModalContent] 코드 등록 응답:', result);

            // resultMsg로 실제 성공/실패 확인
            if (result?.resultMsg) {
                if (result.resultMsg.includes('성공')) {
                    alert('등록되었습니다.');
                    onClose();
                } else {
                    // 실패 메시지를 명확하게 표시
                    const errorMsg = result.resultMsg;
                    console.error('❌ [CreateModalContent] 코드 등록 실패:', {
                        requestParams,
                        result,
                        errorMsg,
                    });
                    alert(errorMsg);
                }
            } else {
                // resultMsg가 없는 경우
                console.error('❌ [CreateModalContent] 응답에 resultMsg가 없음:', result);
                alert('등록에 실패했습니다. 서버 응답을 확인해주세요.');
            }
        } catch (error: any) {
            console.error('❌ [CreateModalContent] 코드 등록 예외 발생:', error);
            const errorMsg = error?.response?.data?.result?.resultMsg || error?.message || '등록에 실패했습니다.';
            alert(errorMsg);
        }
    };

    return (
        <form className="w-[750px]" onSubmit={handleSubmit}>
            <section className="flex flex-wrap border-t border-[#052561] text-[15px]">
                <FormField label="코드그룹" isRequired>
                    <select
                        className="h-[38px] w-full rounded border border-[#D1D5DB] px-3"
                        value={codeGrpSeq}
                        onChange={(e) => setCodeGrpSeq(e.target.value)}
                    >
                        <option value="">선택</option>
                        {codeGroups.map((group) => (
                            <option key={group.codeGrpSeq} value={group.codeGrpSeq}>
                                {group.codeGrpNm}
                            </option>
                        ))}
                    </select>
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
                    disabled={insertMutation.isPending}
                >
                    {insertMutation.isPending ? '등록중...' : '등록'}
                </Button>
            </section>
        </form>
    );
};

export default CreateModalContent;
