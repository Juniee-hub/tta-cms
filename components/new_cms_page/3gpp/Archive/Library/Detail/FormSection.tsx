'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { usePathname, useRouter } from 'next/navigation';
import { message, Radio, Select, Upload, UploadFile } from 'antd';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import axios from '@/lib/axios';
import React, { useEffect, useState } from 'react';
import LoadingDialog from '@/components/common/form/Loading';
import Button from '@/components/ui/new-cms/Button';
import Textarea from '@/components/ui/new-cms/Textarea';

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
    const [showPatchNote, setShowPatchNote] = useState(true);
    const fileBaseUrl = process.env.NEXT_PUBLIC_3GPP_API_URL?.replace('/api/v1/cms', '');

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
        select: (data) => data.data.categoryList,
    });

    const dropdownItems = dropdownApiResponse?.map((item: any) => ({
        value: item.categorySeq,
        label: item.categoryNm,
    }));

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
    });

    useEffect(() => {
        if (dropdownItems?.length > 0) {
            setValue('categorySeq', dropdownItems[0].value);
        }
    }, [dropdownItems, setValue]);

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
                    url: `${fileBaseUrl}${file.fileUrl}`, // 파일 다운로드 경로
                };

                attachmentFiles.push(antdFile);
            });
        }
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
    }, [dataFetchEnable, isSimulatorLoading, reset, simulatorApiResponse, fileBaseUrl]);

    const onSubmit = async (data: FormData) => {
        console.log('onSubmit');
        console.log('data: ', data);
        const formData = new FormData();
        const reqDTO = {
            simulatorSeq: data.simulatorSeq,
            categorySeq: data.categorySeq,
            name: data.name,
            version: data.version,
            releasedAt: data.releasedAt,
            isUsed: data.isUsed,
            patchNote: showPatchNote ? data.patchNote : '',
            isFileChanged: data.isFileChanged,
        };

        const reqDTOBlob = new Blob([JSON.stringify(reqDTO)], { type: 'application/json' });
        formData.append('reqDTO', reqDTOBlob);
        data.attachmentFiles?.forEach((file: UploadFile) => {
            if (file.originFileObj) {
                formData.append('files', file.originFileObj);
            } else {
                formData.append('files', new File([], ''));
            }
        });

        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/simulators/${simulatorSeq !== 'create' ? 'update' : 'create'}`;

        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                key: 'msg',
                duration: 0,
            });

            await axios.post(apiUrl, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['simulators']);
                    router.back();
                },
            });
        } catch (e) {
            console.error(e);
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
            throw e;
        }
    };

    const handleDelete = async () => {
        if (isNaN(Number(simulatorSeq))) return;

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
                    rules={{ required: '필수 입력 항목입니다.' }}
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
                {errors.name?.message && <span className="p-[10px] text-sm text-red-500">{errors.name.message}</span>}
            </FormField>

            <FormField label="구분" isRequired>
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
                                if (value === 1000000350) {
                                    setShowPatchNote(false);
                                } else {
                                    setShowPatchNote(true);
                                }
                                console.log('categorySeq: ', value);
                            }}
                        />
                    )}
                    rules={{ required: '필수 입력 항목입니다.' }}
                />
                {errors.categorySeq?.message && <span className="p-[10px] text-sm text-red-500">{errors.categorySeq.message}</span>}
            </FormField>
            <FormField label="Version" isRequired>
                <Controller
                    name={'version'}
                    control={control}
                    rules={{
                        required: '필수 입력 항목입니다.',
                        validate: (value) => {
                            const regex = /^\d{1,2}\.\d{1,2}$/;
                            if (!regex.test(value)) {
                                return '버전 형식이 올바르지 않습니다. (예: 19.0)';
                            }
                            return true;
                        },
                    }}
                    render={({ field }) => (
                        <Input
                            {...field}
                            className={'w-[520px]'}
                            placeholder={'버젼을 입력해주세요'}
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                />
                {errors.version?.message && <span className="p-[10px] text-sm text-red-500">{errors.version.message}</span>}
            </FormField>
            <FormField label="Release Date" isRequired>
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
                    rules={{ required: '필수 입력 항목입니다.' }}
                />
            </FormField>

            <FormField label="노출 여부" isRequired>
                <Controller
                    name={'isUsed'}
                    control={control}
                    rules={{ required: '필수 입력 항목입니다.' }}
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
            <FormField label="첨부파일" isRequired>
                {/*<FilePicker name="files" multiple description="첨부파일은 gif, png, jpg, pdf, zip 파일만 선택 가능합니다." accept=".gif, .png, .jpg, .pdf, .zip" />*/}
                <Controller
                    name={'attachmentFiles'}
                    control={control}
                    render={({ field }) => (
                        <Upload
                            multiple={true}
                            beforeUpload={() => false} // 파일이 자동으로 업로드되는 것을 막음
                            onChange={({ fileList }) => {
                                const newFileList: UploadFile[] = fileList.filter((file) => file.originFileObj);
                                field.onChange(newFileList);
                                // 새로운 파일이 추가되었을 때만 'isFileChanged' 상태를 'Y'로 변경
                                if (fileList.length > 0) {
                                    setValue('isFileChanged', 'Y');
                                }
                            }}
                            fileList={field.value || []} // react-hook-form의 값으로 파일 목록을 설정
                            onRemove={() => {
                                field.onChange([]);
                                setValue('isFileChanged', 'Y');
                            }}
                        >
                            {/* 업로드 버튼 UI, 파일이 없거나 업로드 중일 때 표시 */}
                            <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className={'cursor-pointer'}>
                                파일 선택
                            </Button>
                        </Upload>
                    )}
                />
            </FormField>

            {showPatchNote && (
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
