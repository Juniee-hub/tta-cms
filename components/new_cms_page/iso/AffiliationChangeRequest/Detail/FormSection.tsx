'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { AffiliationChangeRequestDetail } from '../api';
import { AffiliationChangeRequestFormValues } from './types';

interface Props {
    children: React.ReactNode;
    status: string;
    data: AffiliationChangeRequestDetail | null | undefined;
    formValues: AffiliationChangeRequestFormValues;
    onFormChange: (updates: Partial<AffiliationChangeRequestFormValues>) => void;
    emailOptions: string[];
}

type FormWrapperType = {
    children: React.ReactNode;
    className?: string;
    hasBorder?: boolean;
};

// 상태 코드를 텍스트로 변환
const getStatusText = (status: string) => {
    const statusMap: { [key: string]: string } = {
        '0': '승인대기',
        '1': '승인',
        '2': '미승인',
        '3': '반려',
        '4': '탈퇴',
        '5': '정지',
    };
    return statusMap[status] || status;
};

const FormSection = ({ children, status, data, formValues, onFormChange, emailOptions }: Props) => {
    const statusText = getStatusText(status);
    const isEditable = statusText === '승인대기' || statusText === '미승인';
    const isReject = statusText === '반려';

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

    // 데이터가 없을 경우 기본값
    if (!data) {
        return (
            <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={(e) => e.preventDefault()}>
                <div className="text-center text-gray-500">데이터가 없습니다.</div>
            </form>
        );
    }

    return (
        <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={(e) => e.preventDefault()}>
            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <FormField label="상태" labelColor="bg-[#ECF2FE]">
                    {statusText}
                </FormField>
                <FormField label="신청자" labelColor="bg-[#ECF2FE]">
                    {data.loginId}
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
                    <h3 className="w-1/2 border-r border-[#E6E8EA]">{data.beforeDepartment || '-'}</h3>
                    <h3 className="w-1/2">{data.afterDepartment || '-'}</h3>
                </FormWrapper>

                <FormWrapper>
                    <FormLabel label="직급/직책" />
                    <h3 className="w-1/2 border-r border-[#E6E8EA]">{data.beforeJobPosition || '-'}</h3>
                    <h3 className="w-1/2">{data.afterJobPosition || '-'}</h3>
                </FormWrapper>

                <FormWrapper>
                    <FormLabel label="연락처" />
                    <h3 className="w-[700px] border-r border-[#E6E8EA]">{data.beforeContact || '-'}</h3>
                    {isEditable ? (
                        <div className="flex w-[700px] p-[10px]">
                            <Input
                                name="afterContact"
                                placeholder="0100000000"
                                className="w-full"
                                value={formValues.afterContact}
                                onChange={(e) => onFormChange({ afterContact: e.target.value })}
                            />
                        </div>
                    ) : (
                        <h3 className="w-[700px]">{data.afterContact || '-'}</h3>
                    )}
                </FormWrapper>

                <FormWrapper>
                    <FormLabel label="이메일" />
                    <h3 className="w-[700px] border-r border-[#E6E8EA]">{data.beforeRepEmail || '-'}</h3>
                    {isEditable ? (
                        <div className="flex w-[700px] gap-[10px] p-[10px]">
                            <Input
                                name="afterEmailFront"
                                className="w-[212px]"
                                value={formValues.emailFront}
                                onChange={(e) => onFormChange({ emailFront: e.target.value })}
                            />
                            <span className="items-center self-center">@</span>
                            <Input
                                name="afterEmailBack"
                                className="w-[212px]"
                                disabled={formValues.emailDomain !== '직접입력'}
                                value={formValues.emailDomain === '직접입력' ? formValues.emailBack : formValues.emailDomain}
                                onChange={(e) => onFormChange({ emailBack: e.target.value })}
                            />
                            <Dropdown
                                label={formValues.emailDomain || '직접입력'}
                                width="w-[212px]"
                                items={emailOptions}
                                currentValue={formValues.emailDomain}
                                onChangeValue={(value) =>
                                    onFormChange({
                                        emailDomain: value,
                                        emailBack: value === '직접입력' ? '' : value,
                                    })
                                }
                            />
                        </div>
                    ) : (
                        <h3 className="w-[700px]">{data.afterRepEmail || '-'}</h3>
                    )}
                </FormWrapper>

                <FormWrapper>
                    <FormLabel label="이력사항 (첨부파일)" />
                    <div className="flex w-full p-[10px_24px]">
                        {data.fileId ? (
                            <FilePicker name="file" selectedFiles={[]} hasPickerButton={false} isDownloadOnly isDownload />
                        ) : (
                            <span className="text-gray-500">첨부파일 없음</span>
                        )}
                    </div>
                </FormWrapper>
                <FormWrapper>
                    <FormLabel label="변경사유" />
                    <div className="flex h-48 w-full p-[10px_24px]">{data.changeReason || '-'}</div>
                </FormWrapper>

                {isReject && (
                    <FormWrapper>
                        <FormLabel label="반려사유" />
                        <div className="flex h-48 w-full p-[10px_24px]">{data.rejectReason || '반려 사유 내용이 노출됩니다.'}</div>
                    </FormWrapper>
                )}
            </section>

            {children}
        </form>
    );
};

export default FormSection;
