import FormField from '@/components/new_cms/common/form/FormField';
import FormImgFile from '@/components/new_cms/common/form/FormImgFile';
import Textarea from '@/components/ui/new-cms/Textarea';

interface Props {
    children: React.ReactNode;
}

const FormSection = ({ children }: Props) => {
    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]">
            <FormField label="제목" isRequired>
                <h3 className="place-content-center">제목 영역입니다. (단순 표출, 수정불가)</h3>
            </FormField>

            <FormField label="내용">
                <Textarea name="content" placeholder="웹에디터 영역입니다." />
            </FormField>

            <FormField label="첨부파일">
                <FormImgFile name="file" hasDiscription={false} isPreview={false} isDownload />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
