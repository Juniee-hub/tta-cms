'use client';

import { useState, useEffect } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import { CATEGORY } from '@/lib/data/ise/dropdown';
import { useGetCMSCommonCodeList } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';

interface Props {
    onClose: () => void;
}

const RegionalGradeModalContent = ({ onClose }: Props) => {
    const [dropdownItems, setDropdownItems] = useState({
        region: '선택',
        grade: '선택',
    });

    // 공통 코드 조회 - 지역별 (세계지역 코드그룹 사용 예시, 실제 codeGrpSeq는 확인 필요)
    const { data: regionCodeList, isLoading: isRegionLoading } = useGetCMSCommonCodeList({
        codeGrpSeq: '48', // '세계지역' 코드 그룹 시퀀스
    });

    // 공통 코드 조회 - 등급
    const { data: gradeCodeList, isLoading: isGradeLoading } = useGetCMSCommonCodeList({
        codeGrpSeq: '31', // '등급' 코드 그룹 시퀀스
    });

    const [regionOptions, setRegionOptions] = useState<string[]>(CATEGORY.EXENSE_PAYMENT_STANDARD.REGION);
    const [gradeOptions, setGradeOptions] = useState<string[]>(CATEGORY.EXENSE_PAYMENT_STANDARD.GRADE);

    // API에서 받은 데이터로 드롭다운 옵션 업데이트
    useEffect(() => {
        if (regionCodeList && regionCodeList.length > 0) {
            const options = regionCodeList
                .filter(code => code.useYn === 'Y')
                .map(code => code.cdNm);
            setRegionOptions(options);
        }
    }, [regionCodeList]);

    useEffect(() => {
        if (gradeCodeList && gradeCodeList.length > 0) {
            const options = gradeCodeList
                .filter(code => code.useYn === 'Y')
                .map(code => code.cdNm);
            setGradeOptions(options);
        }
    }, [gradeCodeList]);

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
                        items={regionOptions}
                        currentValue={dropdownItems.region}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, region: value })}
                        disabled={isRegionLoading}
                    />
                </FormField>
                <FormField label="등급" isRequired>
                    <Dropdown
                        label={dropdownItems.grade}
                        items={gradeOptions}
                        currentValue={dropdownItems.grade}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, grade: value })}
                        disabled={isGradeLoading}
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
