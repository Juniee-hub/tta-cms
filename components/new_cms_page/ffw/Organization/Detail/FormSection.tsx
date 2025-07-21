import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';

interface Props {
    children: React.ReactNode;
}

const FormSection = ({ children }: Props) => {
    //TODO: 폼 제출 시 빈 파일 보내는 방식, 체크값을 포함한 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="기구명" isRequired>
                <Input name="title" placeholder="기구명을 입력하세요." />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
