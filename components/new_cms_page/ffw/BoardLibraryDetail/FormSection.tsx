import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import TextArea from '@/components/ui/new-cms/Textarea';
import FormFile from '@/components/new_cms/common/form/FormFile';

interface Props {
    children: React.ReactNode;
    state: string;
}

const FormSection = ({ children, state }: Props) => {
    const isUpdate = state === 'update';
    const today = new Date().toISOString().split('T')[0];
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            {isUpdate && (
                <>
                    <FormField label="작성자">
                        <Input name="writer" disabled={isUpdate} className="w-[520px]" value="홍길동" />
                    </FormField>
                </>
            )}
            <FormField label="등록일">
                <InputCalendar name="registerDate" disabled width="w-[520px]" defaultValue={today} />
            </FormField>

            <FormField label="제목" isRequired>
                <Input name="title" />
            </FormField>

            <FormField label="내용" isRequired>
                <TextArea name="content" placeholder="웹 에디터 영역 노출" />
            </FormField>

            <FormField label="첨부파일">
                <FormFile name="files" />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
