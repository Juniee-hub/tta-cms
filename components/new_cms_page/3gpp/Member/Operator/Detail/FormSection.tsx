import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import FormFile from '@/components/new_cms/common/form/FormFile';
import Button from '@/components/ui/new-cms/Button';
import RadioBox from '@/components/new_cms/common/RadioBox';
interface Props {
    children: React.ReactNode;
    defaultType?: string | null;
    defaultState?: string | null;
}

const FormSection = ({ children, defaultType, defaultState }: Props) => {
    const [type, setType] = useState<string>(defaultType || '');
    const [memberState, setMemberState] = useState<string>(defaultState || '');

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="유형" isRequired>
                <RadioBox datas={['관리자', '슈퍼 관리자']} name="type" onChange={(e) => setType(e.target.value)} checkedValue={type} />
            </FormField>

            <FormField label="아이디" isRequired>
                <Input name="id" className="mr-[10px] w-[520px]" placeholder="아이디를 입력해주세요." />
                <Button variant="navy" width="w-[112px]" fontWeight="bold">
                    중복확인
                </Button>
            </FormField>

            <FormField label="비밀번호" isRequired>
                <Input name="password" className="w-[520px]" placeholder="비밀번호를 입력해주세요." />
            </FormField>

            <FormField label="비밀번호 확인" isRequired>
                <Input name="passwordCheck" className="w-[520px]" placeholder="비밀번호를 입력해주세요." />
            </FormField>

            <FormField label="이름" isRequired>
                <Input name="name" className="w-[520px]" placeholder="홍길동" />
            </FormField>

            <FormField label="연락처" isRequired>
                <Input name="phone" className="w-[520px]" placeholder="010-1234-5678" />
            </FormField>

            <FormField label="이메일" isRequired>
                <Input name="email" className="w-[520px]" placeholder="test@test.com" />
            </FormField>

            <FormField label="상태">
                <RadioBox datas={['사용중', '사용안함']} name="state" onChange={(e) => setMemberState(e.target.value)} checkedValue={memberState} />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
