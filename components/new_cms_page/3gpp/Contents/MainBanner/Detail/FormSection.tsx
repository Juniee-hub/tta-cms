'use client';

import React, { useEffect, useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import { Controller, useForm } from 'react-hook-form';
import { InputNumber, message, Radio, Upload, UploadFile } from 'antd';
import Button from '@/components/ui/new-cms/Button';
import dayjs from 'dayjs';

interface Props {
    children: React.ReactNode;
    state?: string;
}

type BannerApiResponse = {
    siteCodeId: number;
    type: string;
    title: string;
    openType: string;
    url: string;
    activeFlag: string;
    displayOrder: number;
    createdDate: string;
    updatedDate: string;
    bannerContentList: Array<{
        contentId: number;
        contentName: string;
        contentOrder: number;
    }>;
    imageInfoList: Array<{
        imageApi: string;
        imageName: string;
    }>;
};

type FormData = {
    title: string;
    activeFlag: string;
    displayOrder: number;
    url: string;
    content1: string;
    content2: string;
    content3: string;
    imageFile: UploadFile[] | null;
    isImageChanged: string;
    createdDate: string;
    updatedDate: string;
};
const VALIDATION_MESSAGE = {
    REQUIRED: '필수값입니다.',
};

const FormSection = ({ children, state }: Props) => {
    const usePath = usePathname();
    const bannerId = usePath?.split('/').slice(-1)[0];
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const queryClient = useQueryClient();
    const fileBaseUrl = process.env.NEXT_PUBLIC_3GPP_API_URL?.replace('/api/v1/cms', '');
    const [isImageMissing, setIsImageMissing] = useState<boolean>(false);

    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
        setValue,
    } = useForm<FormData>({
        defaultValues: {
            title: '',
            activeFlag: 'Y',
            displayOrder: 1,
            url: '',
            content1: '',
            content2: '',
            content3: '',
            imageFile: [],
            createdDate: '',
            updatedDate: '',
            isImageChanged: 'N',
        },
        mode: 'onChange',
    });

    const dataFetchEnable = !!bannerId && !isNaN(Number(bannerId));
    const { data: bannerApiResponse, isLoading } = useQuery({
        queryKey: ['banners', 'detail', bannerId],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/banners/${bannerId}`;
                const response = await axios.get(apiUrl);

                return response.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        select: (data) => data.data as BannerApiResponse,
        enabled: dataFetchEnable,
    });

    useEffect(() => {
        if (isLoading || !dataFetchEnable) return;

        let imageFile: UploadFile[] = [];
        if (bannerApiResponse?.imageInfoList && bannerApiResponse?.imageInfoList.length > 0) {
            bannerApiResponse.imageInfoList.forEach((fileInfo, index) => {
                const antdFile: UploadFile = {
                    uid: index.toString(), // 파일 고유 ID (문자열로 변환)
                    name: fileInfo.imageName, // 파일 이름
                    status: 'done', // 업로드 완료 상태
                    url: `${fileBaseUrl}${fileInfo.imageApi}`, // 파일 다운로드 경로
                };
                imageFile.push(antdFile);
            });
        }
        let content1: string = '';
        let content2: string = '';
        let content3: string = '';

        if (bannerApiResponse?.bannerContentList && bannerApiResponse?.bannerContentList.length > 0) {
            bannerApiResponse.bannerContentList.forEach((content) => {
                switch (content.contentOrder) {
                    case 0:
                        content1 = content.contentName;
                        break;
                    case 1:
                        content2 = content.contentName;
                        break;
                    case 2:
                        content3 = content.contentName;
                        break;
                    default:
                }
            });
        }

        reset({
            title: bannerApiResponse?.title,
            activeFlag: bannerApiResponse?.activeFlag,
            displayOrder: bannerApiResponse?.displayOrder,
            url: bannerApiResponse?.url,
            content1: content1,
            content2: content2,
            content3: content3,
            imageFile: imageFile,
            createdDate: dayjs(bannerApiResponse?.createdDate).format('YYYY-MM-DD HH:mm:ss'),
            updatedDate: dayjs(bannerApiResponse?.updatedDate).format('YYYY-MM-DD HH:mm:ss'),
        });
    }, [bannerApiResponse, isLoading, dataFetchEnable, reset, fileBaseUrl]);
    const isUpdate = state === 'update';

    const onSubmit = async (data: FormData) => {
        if (!data.imageFile || data.imageFile.length === 0) {
            setIsImageMissing(true);
            return;
        }
        const formData = new FormData();
        const reqDTO = {
            bannerId: bannerId,
            title: data.title,
            openType: 'NEW TAB',
            url: data.url,
            activeFlag: data.activeFlag,
            displayOrder: data.displayOrder,
            contentList: [data.content1 ? data.content1 : '', data.content2 ? data.content2 : '', data.content3 ? data.content3 : ''],
            isImageChanged: data.isImageChanged,
        };
        const reqDTOBlob = new Blob([JSON.stringify(reqDTO)], { type: 'application/json' });
        formData.append('reqDTO', reqDTOBlob);

        data.imageFile?.forEach((file) => {
            if (file.originFileObj) {
                formData.append('file', file.originFileObj);
            } else {
                formData.append('file', new File([], ''));
            }
        });

        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/banners/${bannerId !== 'create' ? 'update' : 'create'}`;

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
                    queryClient.invalidateQueries(['banners']);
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
        if (!bannerId) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다.',
                key: 'msg',
                duration: 0,
            });
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/banners/delete`;
            await axios.post(apiUrl, {
                bannerId: bannerId,
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['banners']);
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
        <form id={'banner-form'} className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            <FormField label="제목" isRequired>
                <Controller
                    name={'title'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => (
                        <Input
                            {...field}
                            className={'w-2/3'}
                            placeholder={'제목을 입력해주세요'}
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                />
                {errors.title?.message && <span className="p-[10px] text-sm text-red-500">{errors.title.message}</span>}
            </FormField>
            <FormField label={'노출 여부'} isRequired>
                <Controller
                    name={'activeFlag'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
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
                {errors.activeFlag?.message && <span className="p-[10px] text-sm text-red-500">{errors.activeFlag.message}</span>}
            </FormField>
            <FormField label={'노출 순서'} isRequired>
                <Controller
                    name={'displayOrder'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => <InputNumber {...field} value={field.value} name={'displayOrder'} min={1} max={100} className={'h-[40px] justify-center'} />}
                />
                {errors.displayOrder?.message && <span className="p-[10px] text-sm text-red-500">{errors.displayOrder.message}</span>}
            </FormField>
            <FormField label="링크" isRequired>
                <Controller
                    name={'url'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => (
                        <Input
                            {...field}
                            className={'w-2/3'}
                            placeholder={'예시) http://www.3gpp.org'}
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                />
                {errors.url?.message && <span className="p-[10px] text-sm text-red-500">{errors.url.message}</span>}
            </FormField>
            <FormField label={'컨텐츠'}>
                <div className="flex w-full flex-col gap-[6px]">
                    <div className={'flex'}>
                        <Controller
                            name={'content1'}
                            control={control}
                            rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                            render={({ field }) => (
                                <Input
                                    {...field}
                                    className={'w-2/3'}
                                    placeholder={'[대제목]에 들어갈 내용을 입력하세요'}
                                    onChange={(e) => {
                                        field.onChange(e.target.value);
                                    }}
                                />
                            )}
                        />
                        {errors.content1?.message && <span className="p-[10px] text-sm text-red-500">{errors.content1.message}</span>}
                    </div>
                    <div className={'flex'}>
                        <Controller
                            name={'content2'}
                            control={control}
                            render={({ field }) => (
                                <Input
                                    {...field}
                                    className={'w-2/3'}
                                    placeholder={'[중제목]에 들어갈 내용을 입력하세요'}
                                    onChange={(e) => {
                                        field.onChange(e.target.value);
                                    }}
                                />
                            )}
                        />
                    </div>
                    <div className={'flex'}>
                        <Controller
                            name={'content3'}
                            control={control}
                            render={({ field }) => (
                                <Input
                                    {...field}
                                    className={'w-2/3'}
                                    placeholder={'[소제목]에 들어갈 내용을 입력하세요'}
                                    onChange={(e) => {
                                        field.onChange(e.target.value);
                                    }}
                                />
                            )}
                        />
                    </div>
                </div>
            </FormField>
            <FormField label="이미지" isRequired>
                <div className="pl-[10px]">
                    <Controller
                        name={'imageFile'}
                        control={control}
                        render={({ field }) => (
                            <Upload
                                maxCount={1} // 단일 파일 업로드
                                beforeUpload={() => false} // 파일이 자동으로 업로드되는 것을 막음
                                onChange={({ fileList }) => {
                                    const newFileList: UploadFile[] = fileList.filter((file) => file.originFileObj);
                                    field.onChange(newFileList);
                                    // 새로운 파일이 추가되었을 때만 'isFileChanged' 상태를 'Y'로 변경
                                    if (fileList.length > 0) {
                                        setValue('isImageChanged', 'Y');
                                    }
                                    setIsImageMissing(false);
                                }}
                                fileList={field.value || []} // react-hook-form의 값으로 파일 목록을 설정
                                onRemove={() => {
                                    field.onChange([]);
                                    setValue('isImageChanged', 'Y');
                                    setIsImageMissing(true);
                                }}
                            >
                                <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className={'cursor-pointer'}>
                                    파일 선택
                                </Button>
                            </Upload>
                        )}
                    />
                </div>
                {isImageMissing && <span className="p-[10px] text-sm text-red-500">{VALIDATION_MESSAGE.REQUIRED}</span>}
            </FormField>
            {isUpdate && (
                <>
                    <FormField label="등록일">
                        <Controller name={'createdDate'} control={control} render={({ field }) => <Input name="createdDate" value={field.value} placeholder="YYYY-MM-DD HH:MM:SS" disabled />} />
                    </FormField>
                    <FormField label="수정일">
                        <Controller name={'updatedDate'} control={control} render={({ field }) => <Input name="updatedDate" value={field.value} placeholder="YYYY-MM-DD HH:MM:SS" disabled />} />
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
