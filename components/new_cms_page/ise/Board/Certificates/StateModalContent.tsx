import FormField from '@/components/new_cms/common/form/FormField';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    onClose: () => void;
    onSave: () => void;
    selectedRowAdminName: string;
}

const StateModalContent = ({ onClose, onSave, selectedRowAdminName }: Props) => {
    return (
        <section className="w-[750px]">
            <div className="border-t border-[#052561]" />
            <FormField label="답변 내용">
                <Textarea name="answer" placeholder="내용 입력란입니다." height="h-[170px]" />
            </FormField>
            {selectedRowAdminName !== '' && <FormField label="처리자">{selectedRowAdminName}</FormField>}
            <div className="mt-5 flex justify-center gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onSave}>
                    저장
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClose}>
                    닫기
                </Button>
            </div>
        </section>
    );
};

export default StateModalContent;
