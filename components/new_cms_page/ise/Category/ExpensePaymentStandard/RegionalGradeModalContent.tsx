'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import { CATEGORY } from '@/lib/data/ise/dropdown';

interface Props {
    onClose: () => void;
}

const RegionalGradeModalContent = ({ onClose }: Props) => {
    const [dropdownItems, setDropdownItems] = useState({
        region: '선택',
        grade: '선택',
    });

    const onSave = () => {
        const onConfirm = confirm('저장하시겠습니까?');
        if (onConfirm) {
            onClose();
            return;
        }
        return;
    };

    return (
        <>
            <section className="flex flex-wrap border-t border-[#052561] text-[15px]">
                <FormField label="지역별" isRequired>
                    <Dropdown
                        label={dropdownItems.region}
                        items={CATEGORY.EXENSE_PAYMENT_STANDARD.REGION}
                        currentValue={dropdownItems.region}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, region: value })}
                    />
                </FormField>
                <FormField label="등급" isRequired>
                    <Dropdown
                        label={dropdownItems.grade}
                        items={CATEGORY.EXENSE_PAYMENT_STANDARD.GRADE}
                        currentValue={dropdownItems.grade}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, grade: value })}
                    />
                </FormField>
                <FormField label="국가" isRequired>
                    <Input name="country" />
                </FormField>
                <FormField label="도시" isRequired>
                    <Input name="city" />
                </FormField>
            </section>
            <section className="mt-5 flex justify-center gap-3">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    취소
                </Button>
                <Button width="w-[108px]" fontWeight="bold" variant="navy" onClick={onSave}>
                    저장
                </Button>
            </section>
        </>
    );
};

export default RegionalGradeModalContent;
