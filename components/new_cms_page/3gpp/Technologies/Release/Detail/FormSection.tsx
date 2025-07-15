import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Textarea from '@/components/ui/new-cms/Textarea';

interface Props {
    children: React.ReactNode;
}

const FormSection = ({ children }: Props) => {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="제목">
                <Input name="title" placeholder="제목 입력란입니다." />
            </FormField>

            <FormField label="내용">
                <Textarea name="content" placeholder="웹 에디터 영역입니다." />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
