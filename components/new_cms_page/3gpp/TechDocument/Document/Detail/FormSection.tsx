'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import axios from '@/lib/axios';
import { TECH_DOCUMENT } from '@/lib/data/3gpp/dropdown';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, DatePicker, Input, message, Select, Upload } from 'antd';
import locale from 'antd/es/date-picker/locale/ko_KR';
import dayjs from 'dayjs';
import { usePathname, useRouter } from 'next/navigation';
import React, { PropsWithChildren, useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';

interface Props {
    state?: string;
}

const FormSection = ({ children, state }: PropsWithChildren<Props>) => {
    const isUpdate = state === 'update';
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const usePath = usePathname();
    const releaseId = usePath?.split('/').slice(-1)[0];
    const queryClient = useQueryClient();

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            state: null,
            stateDetail: null,
            workingGroup: null,
            title: '',
            documentNumber: '',
            author: '',
            techDocumentNumber: '',
            techDocumentVersion: '',
            meetingDocumentNumber: '',
            publishDate: null,
            workItem: '',
            ftp: '',
            abstracts: '',
            pdf: null,
            word: null,
        },
    });

    // create,update 확인하여 react-query enable 처리
    const dataFetchEnable = !!releaseId && !isNaN(Number(releaseId));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['documents', 'detail', releaseId],
        queryFn: async () => {
            try {
                const response = await axios(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/documents/${releaseId}`);
                return await response.data.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
    });

    useEffect(() => {
        if (rawData && !isLoading) {
            reset({
                state: null,
                stateDetail: null,
                workingGroup: null,
                title: '',
                documentNumber: '',
                author: '',
                techDocumentNumber: '',
                techDocumentVersion: '',
                meetingDocumentNumber: '',
                publishDate: null,
                workItem: '',
                ftp: '',
                abstracts: '',
                pdf: null,
                word: null,
            });
        }
    }, [rawData, isLoading, reset]);

    const onSubmit = async (data: any) => {
        console.log('Form Data:', data);

        const formData = new FormData();

        // 일반 필드 추가
        formData.append('state', data.state);
        formData.append('stateDetail', data.stateDetail);

        formData.append('workGroup', data.workingGroup);
        formData.append('title', data.title);
        formData.append('docNum', data.documentNumber);
        formData.append('source', data.author);
        formData.append('specNum', data.techDocumentNumber);
        formData.append('version', data.techDocumentVersion);
        formData.append('meetingNum', data.meetingDocumentNumber);

        if (data.publishDate) {
            formData.append('publishedAt', data.publishDate.format('YYYY-MM-DD'));
        }

        formData.append('workItem', data.workItem);
        formData.append('ftp', data.ftp);
        formData.append('abstracts', data.abstracts);

        // 파일 추가
        if (data.pdf instanceof File) {
            formData.append('pdf', data.pdf);
        }

        if (data.word instanceof File) {
            formData.append('word', data.word);
        }

        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                duration: 0,
                key: 'msg',
            });
            await axios.post(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/documents/create`, formData);
            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['documents']);
                    router.back();
                },
            });
        } catch (error) {
            console.error('Error creating document:', error);
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
            throw error;
        }
    };

    const handleDelete = async () => {
        if (!releaseId) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다...',
                duration: 0,
                key: 'msg',
            });

            await axios.post(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/documents/delete`, {
                docSeq: releaseId,
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['documents']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '삭제 중 오류가 발생했습니다.',
                key: 'msg',
            });
        }
    };

    const renderError = (name: keyof typeof errors) => errors[name] && <p className="mt-1 min-w-40 p-1 text-sm text-red-500">{errors[name].message}</p>;

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" id="release-form">
            {contextHolder}
            <FormField label="기술문헌 종류" isRequired isFullWidth={false}>
                <div className="flex w-full gap-3">
                    <div className="flex-1">
                        <Controller
                            control={control}
                            name="state"
                            rules={{ required: '필수 값 입니다.' }}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    placeholder="기술문헌 종류"
                                    className="w-full"
                                    options={TECH_DOCUMENT.CATEGORY.slice(1).map((item) => {
                                        return {
                                            value: item,
                                            label: item,
                                        };
                                    })}
                                />
                            )}
                        />
                        {renderError('state')}
                    </div>
                    <div className="flex-1">
                        <Controller
                            control={control}
                            name="stateDetail"
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    placeholder="기술문헌 하위 종류"
                                    className="w-full"
                                    options={TECH_DOCUMENT.CATEGORY_DETAIL.map((item) => {
                                        return {
                                            value: item,
                                            label: item,
                                        };
                                    })}
                                />
                            )}
                        />
                    </div>
                </div>
            </FormField>

            <FormField label="워킹 그룹" isRequired isFullWidth={false}>
                <Controller
                    control={control}
                    name="workingGroup"
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field }) => (
                        <Select
                            {...field}
                            placeholder="워킹 그룹"
                            className="w-full"
                            options={TECH_DOCUMENT.WORKING.map((item) => {
                                return {
                                    value: item,
                                    label: item,
                                };
                            })}
                        />
                    )}
                />
                {renderError('workingGroup')}
            </FormField>

            <FormField label="문헌명" isRequired isFullWidth={false}>
                <Controller control={control} name="title" rules={{ required: '필수 값 입니다.' }} render={({ field }) => <Input {...field} placeholder="문헌 제목 입력란입니다." />} />
                {renderError('title')}
            </FormField>

            <FormField label="문헌 번호" isRequired isFullWidth={false}>
                <Controller control={control} name="documentNumber" rules={{ required: '필수 값 입니다.' }} render={({ field }) => <Input {...field} placeholder="문헌 번호 입력란입니다." />} />
                {renderError('documentNumber')}
            </FormField>

            <FormField label="출처/저자" isFullWidth={false}>
                <Controller control={control} name="author" render={({ field }) => <Input {...field} placeholder="출처/저자 입력란입니다." />} />
            </FormField>

            <FormField label="기술문헌 번호" isRequired isFullWidth={false}>
                <Controller
                    control={control}
                    name="techDocumentNumber"
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field }) => <Input {...field} placeholder="기술문헌 번호 입력란입니다." />}
                />
                {renderError('techDocumentNumber')}
            </FormField>

            <FormField label="버전명" isFullWidth={false}>
                <Controller control={control} name="techDocumentVersion" render={({ field }) => <Input {...field} placeholder="버전명 입력란입니다." />} />
            </FormField>

            <FormField label="회의문서 번호" isFullWidth={false}>
                <Controller control={control} name="meetingDocumentNumber" render={({ field }) => <Input {...field} placeholder="회의문서 번호 입력란입니다." />} />
            </FormField>

            <FormField label="공개일자" isRequired isFullWidth={false}>
                <Controller
                    control={control}
                    name="publishDate"
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field }) => (
                        <DatePicker locale={locale} className="w-full" onChange={(date) => field.onChange(date)} value={field.value ? dayjs(field.value) : null} format="YYYY-MM-DD" />
                    )}
                />
                {renderError('publishDate')}
            </FormField>

            <FormField label="기술분야 (Work item)" isFullWidth={false}>
                <Controller control={control} name="workItem" render={({ field }) => <Input {...field} placeholder="기술분야 입력란입니다." />} />
            </FormField>

            <FormField label="FTP" isRequired>
                <div className="flex w-full flex-col gap-2">
                    <Controller control={control} name="ftp" rules={{ required: '필수 값 입니다.' }} render={({ field }) => <Input {...field} placeholder="FTP 경로 입력란입니다." />} />
                    {renderError('ftp')}
                    <li className="text-[15px] text-[#58616A]">입력 예시) /3GPP/tsg_ran/WG4_Radio/TSGR4_98_e/Docs/R4-2103595</li>
                </div>
            </FormField>

            <FormField label="첨부파일">
                <div className="flex w-full flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <FormSubField title="PDF" hasBorder>
                            <Controller
                                control={control}
                                name="pdf"
                                render={({ field }) => (
                                    <Upload
                                        beforeUpload={(file) => {
                                            field.onChange(file);
                                            return false;
                                        }}
                                        showUploadList={true}
                                        accept=".pdf"
                                    >
                                        <Button>PDF 파일 업로드</Button>
                                    </Upload>
                                )}
                            />
                        </FormSubField>
                    </div>
                    <div className="flex items-center gap-2">
                        <FormSubField title="WORD">
                            <Controller
                                control={control}
                                name="word"
                                render={({ field }) => (
                                    <Upload
                                        beforeUpload={(file) => {
                                            field.onChange(file);
                                            return false;
                                        }}
                                        showUploadList={true}
                                        accept=".doc,.docx"
                                    >
                                        <Button>WORD 파일 업로드</Button>
                                    </Upload>
                                )}
                            />
                        </FormSubField>
                    </div>
                </div>
            </FormField>

            <FormField label="ABSTRACTS">
                <Controller control={control} name="abstracts" render={({ field }) => <Input.TextArea {...field} rows={4} placeholder="요약 내용 입력" />} />
            </FormField>

            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete, // 여기서 props 주입
                      state: dataFetchEnable ? 'update' : 'create',
                  })
                : children}
        </form>
    );
};

export default FormSection;
