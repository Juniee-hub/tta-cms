'use client';

import React, { useEffect, useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import { usePathname, useRouter } from 'next/navigation';
import { message, Radio, Upload, UploadFile } from 'antd';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';
import axios from '@/lib/axios';
import dayjs from 'dayjs';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    children: React.ReactNode;
    state?: string;
}

enum ERROR_MESSAGE {
    REQUIRED = '필수값입니다.',
}

type FormData = {
    memberSeq: number | null;
    name: string;
    isUsed: string;
    linkUrl: string;
    linkTarget: string;
    createdDate: string;
    creator: string;
    updatedDate: string;
    updater: string;

    imageFile: UploadFile[];
    isFileChanged: string;
};

type ApiResponseData = {
    memberSeq: number;
    name: string;
    isUsed: string;
    linkUrl: string;
    linkTarget: string;
    imageUrl: string;
    originalName: string;
    createdDate: string;
    creator: string;
    updatedDate: string;
    updater: string;
};

const FormSection = ({ children, state }: Props) => {
    const usePath = usePathname();
    const memberSeq = usePath?.split('/').slice(-1)[0];
    console.log('memberSeq: ', memberSeq);
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const queryClient = useQueryClient();
    const fileBaseUrl = process.env.NEXT_PUBLIC_3GPP_API_URL?.replace('/api/v1/cms', '');
    const [isImageMissing, setIsImageMissing] = useState(false);

    const {
        control,
        reset,
        handleSubmit,
        setError,
        setValue,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            memberSeq: memberSeq === 'create' ? null : Number(memberSeq),
            name: '',
            isUsed: 'Y',
            linkUrl: '',
            linkTarget: 'blank',
            createdDate: '',
            creator: '',
            updatedDate: '',
            updater: '',

            imageFile: [],
            isFileChanged: 'N',
        },
        mode: 'onChange',
    });

    const dataFetchEnable = !!memberSeq && !isNaN(Number(memberSeq));

    const { data: memberDetail, isLoading } = useQuery({
        queryKey: ['im-of-tta', 'detail', memberSeq],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/individual-members/${memberSeq}`;
                const response = await axios.get(apiUrl);

                return response.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
        select: (data) => data.data as ApiResponseData,
    });

    useEffect(() => {
        if (!dataFetchEnable || isLoading) return;

        let imageFile: UploadFile[] = [];
        if (memberDetail?.imageUrl) {
            const antdFile: UploadFile = {
                uid: memberDetail.memberSeq.toString(),
                name: memberDetail.originalName,
                status: 'done',
                url: `${fileBaseUrl}${memberDetail.imageUrl}`,
            };
            imageFile.push(antdFile);
        }

        reset({
            memberSeq: memberDetail?.memberSeq || null,
            name: memberDetail?.name || '',
            isUsed: memberDetail?.isUsed || '',
            linkUrl: memberDetail?.linkUrl || '',
            linkTarget: memberDetail?.linkTarget || 'blank',
            createdDate: dayjs(memberDetail?.createdDate).format('YYYY-MM-DD HH:mm:ss') || '',
            creator: memberDetail?.creator || '',
            updatedDate: dayjs(memberDetail?.updatedDate).format('YYYY-MM-DD HH:mm:ss') || '',
            updater: memberDetail?.updater || '',
            imageFile: imageFile,
            isFileChanged: 'N',
        });
    }, [dataFetchEnable, isLoading, memberDetail, memberSeq, reset, fileBaseUrl]);

    const isUpdate = state === 'update';

    const onSubmit = async (data: FormData) => {
        if (data.imageFile.length === 0) {
            setIsImageMissing(true);
            return;
        }
        const reqDTO = {
            memberSeq: data.memberSeq,
            name: data.name,
            isUsed: data.isUsed,
            linkUrl: data.linkUrl,
            linkTarget: data.linkTarget,
            isFileChanged: data.isFileChanged,
        };
        const reqDTOBlob = new Blob([JSON.stringify(reqDTO)], { type: 'application/json' });
        const formData = new FormData();
        data.imageFile.forEach((file: UploadFile) => {
            if (file.originFileObj) {
                formData.append('file', file.originFileObj);
            } else {
                formData.append('file', new File([], ''));
            }
        });
        formData.append('reqDTO', reqDTOBlob);

        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/individual-members/${memberSeq !== 'create' ? 'update' : 'create'}`;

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
                    queryClient.invalidateQueries(['im-of-tta']);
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
        if (!memberSeq) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다.',
                key: 'msg',
                duration: 0,
            });
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/individual-members/delete`;
            await axios.post(apiUrl, {
                memberSeq: Number(memberSeq),
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['im-of-tta']);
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

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)} id={'im-of-tta-form'}>
            {contextHolder}
            <FormField label="기업/단체명" isRequired>
                <Controller
                    render={({ field }) => (
                        <Input
                            name={'name'}
                            value={field.value}
                            placeholder="기업/단체명을 입력해주세요."
                            className="w-[520px]"
                            onChange={(e) => {
                                console.log('name: ', e.target.value);
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                    name={'name'}
                    control={control}
                    rules={{ required: ERROR_MESSAGE.REQUIRED }}
                />
                {errors.name && <span className="p-[10px] text-sm text-red-500">{errors.name.message}</span>}
            </FormField>

            <FormField label={'노출 여부'} isRequired>
                <Controller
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
                    name={'isUsed'}
                    control={control}
                    rules={{ required: ERROR_MESSAGE.REQUIRED }}
                />
            </FormField>
            <FormField label="사이트 URL" isRequired>
                <Controller
                    render={({ field }) => (
                        <Input
                            name={'linkUrl'}
                            value={field.value}
                            placeholder={'예시) http://www.3gpp.org'}
                            className="w-[520px]"
                            onChange={(e) => {
                                console.log('linkUrl: ', e.target.value);
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                    name={'linkUrl'}
                    control={control}
                    rules={{ required: ERROR_MESSAGE.REQUIRED }}
                />
                {errors.linkUrl && <span className="p-[10px] text-sm text-red-500">{errors.linkUrl.message}</span>}
            </FormField>
            <FormField label="구분" isRequired>
                <Controller
                    render={({ field }) => (
                        <div className="flex gap-20 p-[10px]">
                            <Radio.Group
                                {...field}
                                options={[
                                    { value: 'blank', label: '새창' },
                                    { value: 'self', label: '현재창' },
                                ]}
                            />
                        </div>
                    )}
                    name={'linkTarget'}
                    control={control}
                    rules={{ required: ERROR_MESSAGE.REQUIRED }}
                />
            </FormField>
            <FormField label="이미지" isRequired>
                <div className="pl-[10px]">
                    {/*<FilePicker name="image" description="권장 사이즈 450x300 (jpg, jpeg, png, gif 10MB 이하)" isDownload={isUpdate} hasPreview />*/}
                    <Controller
                        name={'imageFile'}
                        control={control}
                        render={({ field }) => (
                            <>
                                <Upload
                                    maxCount={1} // 단일 파일 업로드
                                    beforeUpload={() => false} // 파일이 자동으로 업로드되는 것을 막음
                                    onChange={({ fileList }) => {
                                        field.onChange(fileList);
                                        // 새로운 파일이 추가되었을 때만 'isFileChanged' 상태를 'Y'로 변경
                                        if (fileList.length > 0) {
                                            setValue('isFileChanged', 'Y');
                                        }
                                        setIsImageMissing(false);
                                    }}
                                    fileList={field.value || []}
                                    onRemove={() => {
                                        field.onChange([]);
                                        setValue('isFileChanged', 'Y');
                                        setIsImageMissing(true);
                                    }}
                                >
                                    <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className={'cursor-pointer'}>
                                        파일 선택
                                    </Button>
                                </Upload>
                            </>
                        )}
                    />
                </div>
                {isImageMissing && <span className="p-[10px] text-sm text-red-500">{ERROR_MESSAGE.REQUIRED}</span>}
            </FormField>

            {isUpdate && (
                <>
                    <FormField label="등록일">
                        <Controller
                            render={({ field }) => <Input name={'createdDate'} value={field.value} placeholder={'YYYY-MM-DD HH:MM:SS'} className="w-[520px]" disabled={true} />}
                            name={'createdDate'}
                            control={control}
                        />
                    </FormField>

                    <FormField label="수정일">
                        <Controller
                            render={({ field }) => <Input name={'updatedDate'} value={field.value} placeholder={'YYYY-MM-DD HH:MM:SS'} className="w-[520px]" disabled={true} />}
                            name={'updatedDate'}
                            control={control}
                        />
                    </FormField>
                </>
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
