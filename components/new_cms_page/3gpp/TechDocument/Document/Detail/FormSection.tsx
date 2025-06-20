'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import FormImgFile from '@/components/new_cms/common/form/FormImgFile';
import Textarea from '@/components/ui/new-cms/Textarea';
import NewCmsIconPdf from '@/components/icon/new_cms/icon-pdf';
import NewCmsIconWord from '@/components/icon/new_cms/icon-word';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import { TECH_DOCUMENT } from '@/lib/data/3gpp/dropdown';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const FormSection = ({ children, state }: Props) => {
    const [dropdownItems, setDropdownItems] = useState({
        state: '',
        workingGroup: '',
    });
    const [publishDate, setPublishDate] = useState<Date | null>(null);
    const isUpdate = state === 'update';

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="기술문헌 종류" isRequired isFullWidth={false}>
                <div className="flex w-full gap-3">
                    <Dropdown
                        label="기술문헌 종류"
                        items={TECH_DOCUMENT.CATEGORY.slice(1)}
                        currentValue={dropdownItems.state}
                        width="flex-[1_0_0]"
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                    />
                    <Dropdown
                        label="기술문헌 하위 종류"
                        items={TECH_DOCUMENT.CATEGORY_DETAIL}
                        currentValue={dropdownItems.state}
                        width="flex-[1_0_0]"
                        onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                    />
                </div>
            </FormField>
            <FormField label="워킹 그룹" isRequired isFullWidth={false}>
                <Dropdown
                    label="선택"
                    items={TECH_DOCUMENT.WORKING.slice(1)}
                    currentValue={dropdownItems.workingGroup}
                    width="flex-[1_0_0]"
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, workingGroup: value })}
                />
            </FormField>

            <FormField label="문헌명" isRequired isFullWidth={false}>
                <Input name="title" placeholder="문헌 제목 입력란입니다." />
            </FormField>
            <FormField label="문헌 번호" isRequired isFullWidth={false}>
                <Input name="documentNumber" placeholder="문헌 번호 입력란입니다." />
            </FormField>

            <FormField label="출처/저자" isFullWidth={false}>
                <Input name="author" placeholder="출처/저자 입력란입니다." />
            </FormField>
            <FormField label="기술문헌 번호" isRequired isFullWidth={false}>
                <Input name="techDocumentNumber" placeholder="기술문헌 번호 입력란입니다." />
            </FormField>

            <FormField label="버전명" isFullWidth={false}>
                <Input name="techDocumentVersion" placeholder="버전명 입력란입니다." />
            </FormField>
            <FormField label="회의문서 번호" isFullWidth={false}>
                <Input name="meetingDocumentNumber" placeholder="회의문서 번호 입력란입니다." />
            </FormField>

            <FormField label="공개일자" isRequired isFullWidth={false}>
                <InputCalendar name="publishDate" onChange={(value) => setPublishDate(value)} />
            </FormField>
            <FormField label="기술분야 (Work item)" isFullWidth={false}>
                <Input name="workItem" placeholder="기술분야 입력란입니다." />
            </FormField>

            <FormField label="FTP" isRequired>
                <div className="flex w-full flex-col gap-2">
                    <Input name="ftp" placeholder="FTP 경로 입력란입니다." />
                    <li className="text-[15px] text-[#58616A]">입력 예시) /3GPP/tsg_ran/WG4_Radio/TSGR4_98_e/Docs/R4-2103595</li>
                </div>
            </FormField>

            <FormField label="첨부파일">
                <div className="flex w-full flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <FormSubField title="PDF" hasBorder LeftIcon={NewCmsIconPdf}>
                            <FormImgFile name="pdf" hasDiscription={false} isPreview={false} isDownload={isUpdate} accept=".pdf" />
                        </FormSubField>
                    </div>
                    <div className="flex items-center gap-2">
                        <FormSubField title="WORD" LeftIcon={NewCmsIconWord}>
                            <FormImgFile name="word" hasDiscription={false} isPreview={false} isDownload={isUpdate} accept=".doc,.docx" />
                        </FormSubField>
                    </div>
                </div>
            </FormField>

            <FormField label="ABSTRACTS">
                <Textarea name="abstracts" />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
