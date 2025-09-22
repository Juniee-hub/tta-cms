import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import { CATEGORY } from '@/lib/data/ise/dropdown';

interface Props {
    onClose: () => void;
}

const EditModalContent = ({ onClose }: Props) => {
    const [dropdownItems, setDropdownItems] = useState({
        codeOldName: '선택',
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
        onClose();
    };

    const onSave = (e: React.MouseEvent) => {
        const confirm = window.confirm('저장 하시겠습니까?');
        if (confirm) {
            return;
        }

        e.preventDefault();
        return;
    };

    return (
        <form className="w-[750px]" onSubmit={handleSubmit}>
            <section className="flex flex-wrap border-t border-[#052561] text-[15px]">
                <FormField label="코드" isRequired>
                    <Input name="code" placeholder="코드 입력란입니다." />
                </FormField>
                <FormField label="코드명" isRequired>
                    <Input name="codeName" placeholder="코드명 입력란입니다." />
                </FormField>
                <FormField label="(구)코드명">
                    <Dropdown
                        label={dropdownItems.codeOldName}
                        items={CATEGORY.CODE_DETAIL.CODE_OLD_NAME_LIST}
                        currentValue={dropdownItems.codeOldName}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, codeOldName: value })}
                    />
                </FormField>
            </section>

            <section className="mt-5 flex justify-center gap-3">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
                <Button width="w-[108px]" fontWeight="bold" variant="navy" type="submit" onClick={(e: React.MouseEvent) => onSave(e)}>
                    저장
                </Button>
            </section>
        </form>
    );
};

export default EditModalContent;
