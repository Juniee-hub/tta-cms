import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import { CATEGORY } from '@/lib/data/ise/dropdown';

interface Props {
    onClose: () => void;
}

const CreateModalContent = ({ onClose }: Props) => {
    const [dropdownItems, setDropdownItems] = useState({
        orgOldName: '선택',
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
        onClose();
    };

    const onCreate = (e: React.MouseEvent) => {
        const confirm = window.confirm('등록하시겠습니까?');
        if (confirm) {
            return;
        }

        e.preventDefault();
        return;
    };

    return (
        <form className="w-[750px]" onSubmit={handleSubmit}>
            <section className="flex flex-wrap border-t border-[#052561] text-[15px]">
                <FormField label="표준화 기구" isRequired>
                    <Input name="standardOrg" placeholder="표준화 기구 입력란입니다." />
                </FormField>
                <FormField label="기구명" isRequired>
                    <Input name="orgName" placeholder="기구명 입력란입니다." />
                </FormField>
                <FormField label="(구)기구명">
                    <Dropdown
                        label={dropdownItems.orgOldName}
                        items={CATEGORY.ACTIVITY_STANDARD_ORG.OLD_NAME_LIST}
                        currentValue={dropdownItems.orgOldName}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, orgOldName: value })}
                    />
                </FormField>
            </section>

            <section className="mt-5 flex justify-center gap-3">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
                <Button width="w-[108px]" fontWeight="bold" variant="navy" type="submit" onClick={(e: React.MouseEvent) => onCreate(e)}>
                    등록
                </Button>
            </section>
        </form>
    );
};

export default CreateModalContent;
