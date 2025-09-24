'use client';

import React, { useEffect } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import { useQuery } from '@tanstack/react-query';
import { usePathname } from 'next/navigation';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import { Controller, useForm } from 'react-hook-form';
import { InputNumber, Radio, Upload, UploadFile } from 'antd';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const VALIDATION_MESSAGE = {
    required: '필수값입니다.',
};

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
    createdDate: string;
    updatedDate: string;
};
const FormSection = ({ children, state }: Props) => {
    const usePath = usePathname();
    const bannerId = usePath?.split('/').slice(-1)[0];
    console.log('bannerId', bannerId);

    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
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
                    url: `${process.env.NEXT_PUBLIC_3GPP_SERVER}${fileInfo.imageApi}`, // 파일 다운로드 경로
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
                    case 1:
                        content1 = content.contentName;
                        break;
                    case 2:
                        content2 = content.contentName;
                        break;
                    case 3:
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
            createdDate: bannerApiResponse?.createdDate,
            updatedDate: bannerApiResponse?.updatedDate,
        });
    }, [bannerApiResponse, isLoading, dataFetchEnable, reset]);
    const isUpdate = state === 'update';

    const handleNewImageFile = (file: UploadFile) => {
        console.log('handleNewImageFile: ', file);
        // reset({
        //     ...watch(),
        //     imageFileDeleteYn: 'Y',
        //     imageFile: watch('imageFile')?.filter((f) => f.uid === file.uid) || [],
        // });
    };
    const handleDeleteImageFile = (file: UploadFile) => {
        console.log('handleDeleteImageFile: ', file);
        // reset({
        //     ...watch(),
        //     imageFileDeleteYn: 'Y',
        //     imageFile: watch('imageFile')?.filter((f) => f.uid !== file.uid) || [],
        // });
    };

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const onSubmit = (data: FormData) => {
        console.log('onSubmit: ', data);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            <FormField label="제목" isRequired>
                <Controller
                    name={'title'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.required }}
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
                    rules={{ required: VALIDATION_MESSAGE.required }}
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
                    rules={{ required: VALIDATION_MESSAGE.required }}
                    render={({ field }) => <InputNumber {...field} value={field.value} name={'displayOrder'} min={1} max={100} />}
                />
                {errors.displayOrder?.message && <span className="p-[10px] text-sm text-red-500">{errors.displayOrder.message}</span>}
            </FormField>
            <FormField label="링크" isRequired>
                <Controller
                    name={'url'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.required }}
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
                            rules={{ required: VALIDATION_MESSAGE.required }}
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
                                onChange={({ file, fileList }) => {
                                    field.onChange(fileList);
                                    handleNewImageFile(file);
                                }}
                                fileList={field.value || []}
                                onRemove={(file) => {
                                    handleDeleteImageFile(file);
                                }}
                            >
                                {/* 업로드 버튼 UI, 파일이 없거나 업로드 중일 때 표시 */}
                                {/*{field.value ? null : (*/}
                                <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className={'cursor-pointer'}>
                                    파일 선택
                                </Button>
                                {/*)}*/}
                            </Upload>
                        )}
                    />
                </div>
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
            {children}
        </form>
    );
};

export default FormSection;
