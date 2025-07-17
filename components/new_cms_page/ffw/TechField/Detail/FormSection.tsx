import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Textarea from '@/components/ui/new-cms/Textarea';
import ColorPicker from '@/components/new_cms/common/ColorPicker';
import FilePicker from '@/components/new_cms/common/FilePicker';

interface Props {
    children: React.ReactNode;
}

const ACTIVE_OPTIONS = {
    title: '활성여부',
    data: ['활성', '비활성'],
};

const FormSection = ({ children }: Props) => {
    const [active, setActive] = useState<string>('active');
    //TODO: 폼 제출 시 빈 파일 보내는 방식, 체크값을 포함한 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label={ACTIVE_OPTIONS.title} isRequired>
                <RadioBox datas={ACTIVE_OPTIONS.data} name="active" onChange={(e) => setActive(e.target.value)} checkedValue={active} />
            </FormField>

            <FormField label="색상" isRequired>
                <ColorPicker />
            </FormField>

            <FormField label="내용" isRequired>
                <Textarea name="content" placeholder="웹 에디터 영역 노출" height="h-40" />
            </FormField>

            <FormField label="대표 이미지 등록">
                <FilePicker name="mainImage" hasPreview accept="image/*" />
            </FormField>

            <FormField label="썸네일 등록">
                <FilePicker name="thumbnail" hasPreview accept="image/*" />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
