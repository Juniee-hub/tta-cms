'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Textarea from '@/components/ui/new-cms/Textarea';
import { TERM } from '@/lib/data/tdc/dropdown';
import FormFile from '@/components/new_cms/common/form/FormFile';
import Button from '@/components/ui/new-cms/Button';
import BottomSection from './BottomSection';
import FormulaCreateModalContent from './FormulaCreateModalContent';
import RelatedTermModalContent from './RelatedTermModalContent';
import CommitteeSearchModalContent from './CommitteeSearchModalContent';
import PreviewModalContent from './PreviewModalContent';

interface Props {
    state: string;
}

const RADIO_ITEMS = {
    mainTitle: ['국문 표제어', '한문 표제어', '영문 표제어', '약어'],
    newNotice: ['예', '아니오'],
    changeType: ['신규', '개정', '정정'],
};

const FormSection = ({ state }: Props) => {
    const [radioItems, setRadioItems] = useState({
        mainTitle: '선택',
        newNotice: '선택',
        changeType: '선택',
    });

    const [dropdownItems, setDropdownItems] = useState({
        state: '선택',
        mainTitle: '선택',
        mainCategory: '선택',
        subCategory: '선택',
        committee: '선택',
        source: '카테고리 선택',
    });
    const [committee, setCommittee] = useState('');
    const [formula, setFormula] = useState('');
    const [relatedTerms, setRelatedTerms] = useState<string[]>([]);
    const [isCommitteeSearchModalOpen, setIsCommitteeSearchModalOpen] = useState(false);
    const [isFormulaCreateModalOpen, setIsFormulaCreateModalOpen] = useState(false);
    const [isRelatedTermModalOpen, setIsRelatedTermModalOpen] = useState(false);
    const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    const handleMainCategory = (value: string) => {
        setDropdownItems({
            ...dropdownItems,
            mainCategory: value,
            subCategory: '선택',
        });
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="용어번호" isFullWidth={false} isRequired>
                <Input name="termNumber" placeholder="용어번호를 입력해주세요." />
            </FormField>
            <FormField label="상태" isFullWidth={false}>
                <Dropdown
                    label={dropdownItems.state}
                    items={TERM.DETAIL_STATE.slice(1)}
                    currentValue={dropdownItems.state}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                />
            </FormField>

            <FormField label="대표 표제어">
                <RadioBox name="mainTitle" datas={RADIO_ITEMS.mainTitle} checkedValue={dropdownItems.mainTitle} onChange={(e) => setDropdownItems({ ...dropdownItems, mainTitle: e.target.value })} />
            </FormField>

            <FormField label="국문 표제어" isRequired>
                <Input name="koTitle" placeholder="국문 표제어를 입력해주세요." />
            </FormField>

            <FormField label="한문 표제어" isRequired>
                <Input name="hanCharacterTitle" placeholder="한문 표제어를 입력해주세요." />
            </FormField>

            <FormField label="영문 표제어" isRequired>
                <Input name="enTitle" placeholder="영문 표제어를 입력해주세요." />
            </FormField>

            <FormField label="약어" isRequired>
                <Input name="abbreviation" placeholder="약어를 입력해주세요." />
            </FormField>

            <FormField label="동의어" isRequired>
                <Input name="synonym" placeholder="동의어를 입력해주세요." />
            </FormField>

            <FormField label="대분류" isFullWidth={false} isRequired>
                <Dropdown label={dropdownItems.mainCategory} items={TERM.MAIN_CATEGORY.slice(1)} currentValue={dropdownItems.mainCategory} onChangeValue={handleMainCategory} />
            </FormField>
            <FormField label="소분류" isFullWidth={false}>
                <Dropdown
                    label={dropdownItems.subCategory}
                    items={TERM.SUB_CATEGORY[dropdownItems.mainCategory.replace(/\s/g, '')] || ['선택']}
                    currentValue={dropdownItems.subCategory}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, subCategory: value })}
                />
            </FormField>

            <FormField label="수식입력">
                <div className="flex w-full flex-col gap-[10px]">
                    <Textarea name="formula" placeholder="웹 에디터 영역" value={formula} onChange={(e) => setFormula(e.target.value)} />
                    <Button width="w-[139px]" variant="blue" fontWeight="bold" onClick={() => setIsFormulaCreateModalOpen(true)} className="self-end">
                        수식입력
                    </Button>
                </div>
            </FormField>

            <FormField label="첨부파일">
                <FormFile name="file" hasDiscription={false} />
            </FormField>

            <FormField label="비고">
                <Input name="note" placeholder="비고 내용을 입력해주세요." />
            </FormField>

            <FormField label="관련어">
                <Button width="w-[139px]" variant="allBlue" fontWeight="bold" onClick={() => setIsRelatedTermModalOpen(true)}>
                    찾아보기
                </Button>
                <div className="ml-5 flex flex-wrap items-center gap-2">
                    {relatedTerms.map((term) => (
                        <div key={term} className="rounded-[5px] border border-[#CDD1D9] bg-[#F5F6F8] p-[5px_10px] text-[15px] font-medium text-[#8A949E]">
                            {term}
                        </div>
                    ))}
                </div>
            </FormField>

            <FormField label="날짜" isFullWidth={false}>
                <InputCalendar name="date" />
            </FormField>
            <FormField label="위원" isFullWidth={false}>
                <div className="flex gap-2">
                    <Dropdown
                        label={dropdownItems.committee}
                        items={TERM.COMMITTEE.slice(1)}
                        currentValue={dropdownItems.committee}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, committee: value })}
                        width="w-[250px]"
                    />
                    <Input name="committeeSearch" placeholder="내용을 입력해주세요." value={committee} onChange={(e) => setCommittee(e.target.value)} />
                    <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={() => setIsCommitteeSearchModalOpen(true)}>
                        검색
                    </Button>
                </div>
            </FormField>

            <FormField label="의견">
                <Input name="opinion" placeholder="의견 내용을 입력해주세요." />
            </FormField>

            <FormField label="출처" isRequired>
                <Input name="source" placeholder="출처를 입력해주세요." className="mr-[10px] w-[560px]" />
                <Dropdown
                    label={dropdownItems.source}
                    items={TERM.SUB_CATEGORY.시사용어집.slice(1)}
                    currentValue={dropdownItems.source}
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, source: value })}
                    width="w-[200px]"
                />
            </FormField>

            <FormField label="출처 URL" isRequired>
                <Input name="sourceUrl" placeholder="출처 URL 주소를 입력해주세요." />
            </FormField>

            <FormField label="용어심의">
                <Input name="termReview" placeholder="용어심의를 입력해주세요." />
            </FormField>

            <FormField label="구DB용어">
                <Input name="oldTerm" placeholder="구DB용어를 입력해주세요." />
            </FormField>

            <FormField label="신규 공지">
                <RadioBox name="newNotice" datas={RADIO_ITEMS.newNotice} checkedValue={radioItems.newNotice} onChange={(e) => setRadioItems({ ...radioItems, newNotice: e.target.value })} />
            </FormField>

            <FormField label="참고사항" isRequired>
                <Input name="notes" placeholder="참고사항을 입력해주세요." />
            </FormField>

            <FormField label="변동 구분">
                <RadioBox name="changeType" datas={RADIO_ITEMS.changeType} checkedValue={radioItems.changeType} onChange={(e) => setRadioItems({ ...radioItems, changeType: e.target.value })} />
            </FormField>

            <BottomSection state={state} setIsPreviewModalOpen={setIsPreviewModalOpen} />

            <CommitteeSearchModalContent isOpen={isCommitteeSearchModalOpen} onClose={() => setIsCommitteeSearchModalOpen(false)} setCommittee={setCommittee} />
            <FormulaCreateModalContent isOpen={isFormulaCreateModalOpen} onClose={() => setIsFormulaCreateModalOpen(false)} setFormula={setFormula} />
            <RelatedTermModalContent isOpen={isRelatedTermModalOpen} onClose={() => setIsRelatedTermModalOpen(false)} setRelatedTerms={setRelatedTerms} />
            <PreviewModalContent isOpen={isPreviewModalOpen} onClose={() => setIsPreviewModalOpen(false)} />
        </form>
    );
};

export default FormSection;
