'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import Textarea from '@/components/ui/new-cms/Textarea';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import FilePicker from '@/components/new_cms/common/FilePicker';

const MailSenderSend = () => {
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    // TODO: 메일폼 선택 dropdown 템플릿 관리 정보 필요 (api 호출 및 정적 리소스 저장)

    return (
        <>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="발신일">YYYY-MM-DD HH:MM:SS</FormField>
                <FormField label="발신메일주소">test@tta.or.kr</FormField>
                <FormField label="제목" isRequired>
                    <Input name="title" />
                </FormField>
                <FormField label="수신 메일 입력" isRequired>
                    <div className="flex w-full flex-col gap-2">
                        <Textarea name="content" placeholder="test@tta.or.kr;test@tta.or.kr;" />
                        <li className="ml-2 text-[#58616A]">구분자는 ;를 이용해주세요 ex)test@email.com;test@email.com</li>
                    </div>
                </FormField>
                <FormField label="내용">
                    <div className="flex w-full flex-col gap-2">
                        <FormSubField hasBorder>
                            <Dropdown label="메일폼 선택" items={[]} currentValue="" onChangeValue={() => {}} className="h-11" />
                        </FormSubField>
                        <FormSubField hasBorder>
                            <FilePicker name="file" accept="application/pdf" />
                        </FormSubField>
                        <FormSubField>
                            <Textarea name="content" placeholder="웹 에디터 적용 구역" />
                        </FormSubField>
                    </div>
                </FormField>

                <BottomSection />
            </form>
        </>
    );
};

export default MailSenderSend;
