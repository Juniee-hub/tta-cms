import { useState } from 'react';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import FormField from '@/components/new_cms/common/form/FormField';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import Input from '@/components/ui/new-cms/Input';
import TextArea from '@/components/ui/new-cms/Textarea';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

// TODO: 메일 발송 api 연동 필요
const EmailSendingModalContent = ({ isOpen, onClose }: Props) => {
    //TODO: 추후 메일 템플릿에서 데이터 받아온 후 dropdown items 적용 필요
    const [dropdownItems, setDropdownItems] = useState({
        template: '선택',
    });
    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        const confirmed = window.confirm('메일을 발송 하시겠습니까?');
        if (!confirmed) {
            return;
        }

        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));

        return alert('메일을 발송 하였습니다.');
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="메일발송">
            <form className="flex w-[710px] flex-col items-center border-t border-[#1E2124] text-[15px]" onSubmit={onSubmit}>
                <FormField label="제목">
                    <div className="flex w-full flex-col gap-[10px] *:h-10">
                        <FormSubField>
                            <Dropdown
                                label={dropdownItems.template}
                                items={[]}
                                currentValue={dropdownItems.template}
                                onChangeValue={(value) => setDropdownItems({ ...dropdownItems, template: value })}
                            />
                        </FormSubField>
                        <FormSubField>
                            <Input name="title" />
                        </FormSubField>
                    </div>
                </FormField>

                <FormField label="수신인">
                    <p className="place-self-center">수신인 자동 표출 (수정불가)</p>
                </FormField>

                <FormField label="문의 내용">
                    <p className="h-40 content-center">사용자 문의 내용 (수정불가)</p>
                </FormField>

                <FormField label="내용">
                    <TextArea name="content" height="h-44" placeholder="웹 에디터 영역입니다." />
                </FormField>

                <FormField label="첨부파일">
                    <FilePicker name="files" />
                </FormField>

                <section className="mt-6 flex w-full justify-center gap-[10px]">
                    <Button width="w-[120px]" fontWeight="bold" onClick={onClose}>
                        취소
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit">
                        메일발송
                    </Button>
                </section>
            </form>
        </ModalLayout>
    );
};

export default EmailSendingModalContent;
