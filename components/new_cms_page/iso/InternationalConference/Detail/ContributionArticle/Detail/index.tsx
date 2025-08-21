import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import { DOMESTIC_CONFERENCE } from '@/lib/data/iso/dropdown';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import SubTableSection from '../../SubTableSection';
import BottomSection from './BottomSection';

interface DropdownItemType {
    type: string;
    affiliationField: string;
    character: string;
}

interface Props {
    isCreate: boolean;
}

const ContributionArticleDetail = ({ isCreate }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        type: '선택',
        affiliationField: '선택',
        character: '선택',
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    //TODO: 자동완성 입력 및 모든 데이터 연결 필요

    return (
        <>
            <SubTitle>기고서 정보</SubTitle>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="회의명">[자동완성]</FormField>
                <FormField label="기고서명">
                    <Input name="contributionArticleName" placeholder="" className="w-[520px]" />
                </FormField>
                <FormField label="제출일">[자동완성]</FormField>
                <FormField label="주요내용">
                    <Input name="contributionArticleContent" placeholder="" className="w-[520px]" />
                </FormField>
                <FormField label="기고서 N문서">
                    <Input name="contributionArticleCount" placeholder="" className="w-[520px]" />
                </FormField>
                <FormField label="기고서 소속 분야">
                    <Dropdown
                        label={dropdownItems.affiliationField}
                        items={DOMESTIC_CONFERENCE.CONTRIBUTION_ARTICLE_AFFILIATION_FIELD}
                        currentValue={dropdownItems.affiliationField}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, affiliationField: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="기고서 종류">
                    <Dropdown
                        label={dropdownItems.type}
                        items={DOMESTIC_CONFERENCE.CONTRIBUTION_ARTICLE_TYPE}
                        currentValue={dropdownItems.type}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, type: value })}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="기고서 성격">
                    <Dropdown
                        label={dropdownItems.character}
                        items={DOMESTIC_CONFERENCE.CONTRIBUTION_ARTICLE_CHARACTER}
                        currentValue={dropdownItems.character}
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, character: value })}
                        width="w-[520px]"
                    />
                </FormField>
            </form>

            <SubTableSection type="contributionFile" title="기고서 파일" />
            <SubTableSection type="contributionRegistrant" title="기고서 등록자" />
            <BottomSection isCreate={isCreate} />
        </>
    );
};

export default ContributionArticleDetail;
