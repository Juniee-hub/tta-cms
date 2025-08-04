'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { AFFILIATION_CHANGE_REQUEST } from '@/lib/data/iso/dropdown';

interface Props {
    children: React.ReactNode;
    state: string;
}

type FormWrapperType = {
    children: React.ReactNode;
    className?: string;
    hasBorder?: boolean;
};

const mockData = {
    state: '미승인',
    name: '신청자명',
    beforeOrganization: '기관명',
    afterOrganization: '기관명',
    beforePosition: '직급/직책',
    afterPosition: '직급/직책',
    beforePhone: '010-0000-0000',
    afterPhone: '010-0000-0000',
    beforeEmail: 'email@email.com',
    afterEmail: 'email@email.com',
    reason: '변경 사유 내용이 노출됩니다.',
    file: new File([], '첨부파일.pdf'),
};

const FormSection = ({ children, state }: Props) => {
    const [isUnApproved, isReject] = [state === '미승인', state === '반려'];
    const [emailDropdown, setEmailDropdown] = useState<string>('직접입력');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    const FormLabel = ({ label }: { label: string }) => {
        return (
            <div className="flex min-w-[180px] flex-col justify-center border-b border-[#E6E8EA] bg-[#D8E5FD] font-bold">
                <h3>{label}</h3>
            </div>
        );
    };

    const FormWrapper = ({ children, className, hasBorder = true }: FormWrapperType) => {
        return <div className={`${hasBorder ? 'border-b border-[#E6E8EA]' : ''} flex w-full text-center *:min-h-16 *:content-center ${className}`}>{children}</div>;
    };

    return (
        <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <FormField label="상태" labelColor="bg-[#ECF2FE]">
                    {mockData.state}
                </FormField>
                <FormField label="신청자" labelColor="bg-[#ECF2FE]">
                    {mockData.name}
                </FormField>
            </section>

            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <div className="flex h-12 w-full content-center items-center border-b border-[#CDD1D0] bg-[#ECF2FE] text-center font-bold  text-[#052561]">
                    <h3 className="h-full min-w-[180px] content-center border-r border-[#E6E8EA]">구분</h3>
                    <h3 className="w-full">내용</h3>
                </div>

                <FormWrapper className="bg-[#D8E5FD]" hasBorder={false}>
                    <FormLabel label="내용" />
                    <h3 className="w-1/2 border-r border-[#E6E8EA] font-bold">변경 전</h3>
                    <h3 className="w-1/2 font-bold">변경 후</h3>
                </FormWrapper>

                <FormWrapper>
                    <FormLabel label="기관명" />
                    <h3 className="w-1/2 border-r border-[#E6E8EA]">{mockData.beforeOrganization}</h3>
                    <h3 className="w-1/2">{mockData.afterOrganization}</h3>
                </FormWrapper>

                <FormWrapper>
                    <FormLabel label="직급/직책" />
                    <h3 className="w-1/2 border-r border-[#E6E8EA]">{mockData.beforePosition}</h3>
                    <h3 className="w-1/2">{mockData.afterPosition}</h3>
                </FormWrapper>

                <FormWrapper>
                    <FormLabel label="연락처" />
                    <h3 className="w-[700px] border-r border-[#E6E8EA]">{mockData.beforePhone}</h3>
                    {isUnApproved ? (
                        <div className="flex w-[700px] p-[10px]">
                            <Input name="afterPhone" placeholder="0100000000" className="w-full" />
                        </div>
                    ) : (
                        <h3 className="w-[700px]">{mockData.afterPhone}</h3>
                    )}
                </FormWrapper>

                <FormWrapper>
                    <FormLabel label="이메일" />
                    <h3 className="w-[700px] border-r border-[#E6E8EA]">{mockData.beforeEmail}</h3>
                    {isUnApproved ? (
                        <div className="flex w-[700px] gap-[10px] p-[10px]">
                            <Input name="afterEmailFront" className="w-[212px]" />
                            <span className="items-center self-center">@</span>
                            <Input name="afterEmailBack" className="w-[212px]" disabled={emailDropdown !== '직접입력'} defaultValue={emailDropdown === '직접입력' ? '' : emailDropdown} />
                            <Dropdown
                                label={emailDropdown === '' ? '직접입력' : emailDropdown}
                                width="w-[212px]"
                                items={AFFILIATION_CHANGE_REQUEST.EMAIL}
                                currentValue={emailDropdown}
                                onChangeValue={(value) => setEmailDropdown(value)}
                            />
                        </div>
                    ) : (
                        <h3 className="w-[700px]">{mockData.afterEmail}</h3>
                    )}
                </FormWrapper>

                <FormWrapper>
                    <FormLabel label="이력사항 (첨부파일)" />
                    <div className="flex w-full p-[10px_24px]">
                        <FilePicker name="file" selectedFiles={[mockData.file]} hasPickerButton={false} isDownloadOnly isDownload />
                    </div>
                </FormWrapper>
                <FormWrapper>
                    <FormLabel label="변경사유" />
                    <div className="flex h-48 w-full p-[10px_24px]">{mockData.reason}</div>
                </FormWrapper>

                {isReject && (
                    <FormWrapper>
                        <FormLabel label="반려사유" />
                        <div className="flex h-48 w-full p-[10px_24px]">{mockData.reason}</div>
                    </FormWrapper>
                )}
            </section>
            {children}
        </form>
    );
};

export default FormSection;
