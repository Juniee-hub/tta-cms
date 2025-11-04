import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { useInsertStandardOrg } from '../hooks';

interface Props {
    onClose: () => void;
}

const CreateModalContent = ({ onClose }: Props) => {
    const insertMutation = useInsertStandardOrg();

    const [stndOrg, setStndOrg] = useState('01');
    const [orgNm, setOrgNm] = useState('');
    const [ordr, setOrdr] = useState('');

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

        if (!confirm('등록하시겠습니까?')) {
            return;
        }

        try {
            const result = await insertMutation.mutateAsync({
                stndOrg,
                orgNm: orgNm.trim(),
                ordr: ordrNumber,
                userId: 'admin', // TODO: 실제 사용자 ID로 변경
            });

            // resultMsg로 실제 성공/실패 확인
            if (result.resultMsg && result.resultMsg.includes('성공')) {
                alert('등록되었습니다.');
                onClose();
            } else {
                alert(result.resultMsg || '등록에 실패했습니다.');
            }
        } catch (error) {
            console.error('등록 실패:', error);
            alert('등록에 실패했습니다.');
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
                    disabled={insertMutation.isPending}
                >
                    {insertMutation.isPending ? '등록중...' : '등록'}
                </Button>
            </section>
        </form>
    );
};

export default CreateModalContent;
