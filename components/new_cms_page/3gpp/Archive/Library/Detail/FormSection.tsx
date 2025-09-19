'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import FilePicker from '@/components/new_cms/common/FilePicker';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Textarea from '@/components/ui/new-cms/Textarea';
import { usePathname, useRouter } from 'next/navigation';
import { message, Radio, Select, UploadFile } from 'antd';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import axios from '@/lib/axios';
import React, { useEffect } from 'react';
import LoadingDialog from '@/components/common/form/Loading';

interface Props {
    children: React.ReactNode;
    state: string;
}
type FormData = {
    simulatorSeq: number;
    categorySeq: number;
    name: string;
    version: string;
    releasedAt: string;
    isUsed: string;
    patchNote: string;
    createdDate: string;
    attachmentFiles: UploadFile[] | null;
    isFileChanged: string;
};

const FormSection = ({ children, state }: Props) => {
    const usePath = usePathname();
    const simulatorSeq = usePath.split('/').pop();

    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const queryClient = useQueryClient();

    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
        setValue,
        watch,
    } = useForm<FormData>({
        defaultValues: {
            simulatorSeq: 0,
            categorySeq: 0,
            name: '',
            version: '',
            releasedAt: dayjs().format('YYYY-MM-DD'),
            isUsed: 'Y',
            patchNote: '',
            createdDate: '',
            attachmentFiles: [],
            isFileChanged: 'N',
        },
        mode: 'onChange',
    });
    const { data: dropdownApiResponse, isLoading: isDropdownLoading } = useQuery({
        queryKey: ['simulator-category'],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/simulators/categories`;
                const response = await axios.get(apiUrl);

                return response.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        select: (data) => {
            console.log('data.data.categoryList', data.data.categoryList);
            return data.data.categoryList;
        },
    });

    const dropdownItems = dropdownApiResponse?.map((item: any) => ({
        value: item.categorySeq,
        label: item.categoryNm,
    }));

    const dataFetchEnable = !!simulatorSeq && !isNaN(Number(simulatorSeq));
    const { data: simulatorApiResponse, isLoading: isSimulatorLoading } = useQuery({
        queryKey: ['simulators', 'detail', simulatorSeq],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/simulators/${simulatorSeq}`;
                const response = await axios.get(apiUrl);

                return response.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
        select: (data) => data.data,
    });

    useEffect(() => {
        if (!dataFetchEnable || isSimulatorLoading) return;

        const attachmentFiles: UploadFile[] = [];

        if (simulatorApiResponse?.fileList && simulatorApiResponse?.fileList.length > 0) {
            simulatorApiResponse.fileList.forEach((file: any) => {
                const antdFile: UploadFile = {
                    uid: file.fileId.toString(), // 파일 고유 ID (문자열로 변환)
                    name: file.fileNm, // 파일 이름
                    status: 'done', // 업로드 완료 상태
                    url: `${process.env.NEXT_PUBLIC_3GPP_SERVER}${file.fileUrl}`, // 파일 다운로드 경로
                };

                attachmentFiles.push(antdFile);
            });
        }
        // console.log('simulatorApiResponse', simulatorApiResponse);
        reset({
            simulatorSeq: simulatorApiResponse?.simulatorSeq,
            categorySeq: simulatorApiResponse?.categorySeq,
            name: simulatorApiResponse?.name,
            version: simulatorApiResponse?.version,
            releasedAt: simulatorApiResponse?.releasedAt,
            isUsed: simulatorApiResponse?.isUsed,
            patchNote: simulatorApiResponse?.patchNote,
            createdDate: dayjs(simulatorApiResponse?.createdDate).format('YYYY-MM-DD HH:mm:ss'),
            attachmentFiles: attachmentFiles,
            isFileChanged: 'N',
        });
    }, [dataFetchEnable, isSimulatorLoading, simulatorApiResponse, reset]);

    const onSubmit = async (data: FormData) => {
        console.log('onSubmit');
    };

    const handleDelete = async () => {
        console.log('handleDelete');
        if (!simulatorSeq) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다.',
                key: 'msg',
                duration: 0,
            });
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/simulators/delete`;
            console.log('apiUrl: ', apiUrl);
            await axios.post(apiUrl, {
                simulatorSeq: simulatorSeq,
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['simulators']);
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

    if (isDropdownLoading || isSimulatorLoading) return <LoadingDialog isLoading={true} />;
    return (
        <form id={'simulator-form'} className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            <FormField label="제목" isRequired>
                <Controller
                    name={'name'}
                    control={control}
                    rules={{ required: '필수값 입니다.' }}
                    render={({ field }) => (
                        <Input
                            {...field}
                            className={'w-[520px]'}
                            placeholder={'제목을 입력해주세요'}
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                />
            </FormField>

            <FormField label="구분">
                <Controller
                    name={'categorySeq'}
                    control={control}
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={'h-[45px] w-[520px]'}
                            placeholder={'선택'}
                            options={!isDropdownLoading ? dropdownItems : []}
                            onChange={(value) => {
                                field.onChange(value);
                                console.log('categorySeq: ', value);
                            }}
                        />
                    )}
                />
            </FormField>

            <FormField label="Release Date">
                <Controller
                    render={({ field }) => (
                        <InputCalendar
                            name={'releasedAt'}
                            defaultValue={field.value}
                            width={'w-[520px]'}
                            onChange={(value) => {
                                field.onChange(dayjs(value).format('YYYY-MM-DD'));
                            }}
                        />
                    )}
                    name={'releasedAt'}
                    control={control}
                />
            </FormField>

            <FormField label="노출 여부">
                <Controller
                    name={'isUsed'}
                    control={control}
                    rules={{ required: '필수값 입니다.' }}
                    render={({ field }) => (
                        <div className="flex gap-20 p-[10px]">
                            <Radio.Group
                                {...field}
                                options={[
                                    { value: 'Y', label: '노출' },
                                    { value: 'N', label: '미노출' },
                                ]}
                            />
                        </div>
                    )}
                />
                {errors.isUsed?.message && <span className="p-[10px] text-sm text-red-500">{errors.isUsed.message}</span>}
            </FormField>
            {/*TODO : 첨부파일 부분*/}
            <FormField label="첨부파일">
                <FilePicker name="files" multiple description="첨부파일은 gif, png, jpg, pdf, zip 파일만 선택 가능합니다." accept=".gif, .png, .jpg, .pdf, .zip" />
                {/*</div>*/}
            </FormField>

            {watch('categorySeq') !== 1000000350 && (
                <FormField label="Patch Note">
                    <Controller
                        render={({ field }) => (
                            <Textarea
                                name="patchNote"
                                value={field.value}
                                placeholder="웹 에디터 영역"
                                className="w-[520px]"
                                onChange={(e) => {
                                    field.onChange(e.target.value);
                                }}
                            />
                        )}
                        name={'patchNote'}
                        control={control}
                    />
                </FormField>
            )}

            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      //@ts-ignore
                      onDelete: handleDelete,
                      state: dataFetchEnable ? 'update' : 'create',
                  })
                : children}
        </form>
    );
};

export default FormSection;
