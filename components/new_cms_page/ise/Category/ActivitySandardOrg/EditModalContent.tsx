import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { useUpdateStandardOrg } from '../hooks';
import { StandardOrg } from '../api/codeManagement';

interface Props {
    org: StandardOrg;
    onClose: () => void;
}

const EditModalContent = ({ org, onClose }: Props) => {
    const updateMutation = useUpdateStandardOrg();

    const [stndOrg, setStndOrg] = useState(org.stndOrg);
    const [orgNm, setOrgNm] = useState(org.orgNm);
    const [useYn, setUseYn] = useState<'Y' | 'N'>(org.useYn);
    const [ordr, setOrdr] = useState(org.ordr.toString());

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!stndOrg) {
            alert('표준화기구를 선택해주세요.');
            return;
        }

        if (!orgNm.trim()) {
            alert('기구명을 입력해주세요.');
            return;
        }

        if (!ordr.trim()) {
            alert('순서를 입력해주세요.');
            return;
        }

        // 순서는 숫자여야 함
        const ordrNumber = parseInt(ordr.trim(), 10);
        if (isNaN(ordrNumber) || ordrNumber < 1) {
            alert('순서는 1 이상의 숫자만 입력 가능합니다.');
            return;
        }

        if (!confirm('수정하시겠습니까?')) {
            return;
        }

        try {
            const result = await updateMutation.mutateAsync({
                seq: org.seq,
                stndOrg,
                orgNm: orgNm.trim(),
                useYn,
                ordr: ordrNumber,
                userId: 'admin', // TODO: 실제 사용자 ID로 변경
            });

            // resultMsg로 실제 성공/실패 확인
            if (result.resultMsg && result.resultMsg.includes('성공')) {
                alert('수정되었습니다.');
                onClose();
            } else {
                alert(result.resultMsg || '수정에 실패했습니다.');
            }
        } catch (error) {
            console.error('수정 실패:', error);
            alert('수정에 실패했습니다.');
        }
    };

    return (
        <form className="w-[750px]" onSubmit={handleSubmit}>
            <section className="flex flex-wrap border-t border-[#052561] text-[15px]">
                <FormField label="표준화 기구" isRequired>
                    <select 
                        className="h-[38px] w-full rounded border border-[#D1D5DB] px-3"
                        value={stndOrg}
                        onChange={(e) => setStndOrg(e.target.value)}
                    >
                        <option value="01">국제</option>
                        <option value="02">사실</option>
                        <option value="03">기타</option>
                    </select>
                </FormField>
                <FormField label="기구명" isRequired>
                    <Input 
                        name="orgNm" 
                        placeholder="기구명을 입력하세요." 
                        value={orgNm}
                        onChange={(e) => setOrgNm(e.target.value)}
                    />
                </FormField>
                <FormField label="사용여부" isRequired>
                    <select 
                        className="h-[38px] w-full rounded border border-[#D1D5DB] px-3"
                        value={useYn}
                        onChange={(e) => setUseYn(e.target.value as 'Y' | 'N')}
                    >
                        <option value="Y">사용</option>
                        <option value="N">미사용</option>
                    </select>
                </FormField>
                <FormField label="순서" isRequired>
                    <Input 
                        name="ordr" 
                        placeholder="숫자만 입력 가능합니다. (예: 1)" 
                        value={ordr}
                        onChange={(e) => setOrdr(e.target.value)}
                        type="number"
                        min="1"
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
                    {updateMutation.isPending ? '수정중...' : '변경'}
                </Button>
            </section>
        </form>
    );
};

export default EditModalContent;
