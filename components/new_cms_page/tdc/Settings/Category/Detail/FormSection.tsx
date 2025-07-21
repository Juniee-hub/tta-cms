import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const FormSection = ({ children }: Props) => {
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="카테고리명" isRequired>
                <Input name="title" placeholder="카테고리명 입력란입니다." className="w-[520px]" />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
