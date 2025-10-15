'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import { usePathname, useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { Controller, useForm } from 'react-hook-form';
import { message, Radio, Select, Upload, UploadFile } from 'antd';
import React, { useEffect, useState } from 'react';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';
import dayjs from 'dayjs';

type FormData = {
    mainContentsSeq: number | null;
    title: string;
    categorySeq: number | null;
    isUsed: string;
    contentsType: string;
    attachmentFiles: UploadFile[] | null;
    linkUrl: string;
    youtubeLinkUrl: string;
    imageFile: UploadFile[] | null;
    createdDate: string;
    updatedDate: string;
    imageFileDeleteYn: string;
    deleteAttachmentFileSeqs: number[];
};

interface Props {
    children: React.ReactNode;
    state?: string;
}

const VALIDATION_MESSAGE = {
    REQUIRED: '필수값입니다.',
};

const FormSection = ({ children, state }: Props) => {
    // 조회
    const usePath = usePathname();
    const mainContentsSeq = usePath?.split('/').slice(-1)[0];
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const queryClient = useQueryClient();
    const fileBaseUrl = process.env.NEXT_PUBLIC_3GPP_API_URL?.replace('/api/v1/cms', '');
    const [isImageMissing, setIsImageMissing] = useState<boolean>(false);
    const [isFileMissing, setIsFileMissing] = useState<boolean>(false);
    const [isLinkMissing, setIsLinkMissing] = useState<boolean>(false);
    const [isYoutubeMissing, setIsYoutubeMissing] = useState<boolean>(false);

    const {
        handleSubmit,
        control,
        reset,
        watch,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            mainContentsSeq: mainContentsSeq === 'create' ? null : Number(mainContentsSeq),
            title: '',
            categorySeq: null,
            isUsed: 'Y',
            contentsType: 'FILE',
            attachmentFiles: [],
            linkUrl: '',
            youtubeLinkUrl: '',
            imageFile: [],
            createdDate: '',
            updatedDate: '',
            imageFileDeleteYn: 'N',
            deleteAttachmentFileSeqs: [],
        },
        mode: 'onChange',
    });

    const contentsTypeWatch = watch('contentsType');
    // # Data Fetch
    // 1. Category Dropdown
    const { data: categoryApiResponse, isLoading: isCategoryLoading } = useQuery({
        queryKey: ['categoryApiResponse'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/main-contents/filters`;
            const returnData = await axios.get(apiUrl);
            return returnData.data.data.categoryList;
        },
    });
    const categoryDropdown = categoryApiResponse?.map((item) => ({
        value: item.categorySeq,
        label: item.categoryNm,
    }));

    // 2. Main Content Detail
    const dataFetchEnable = !!mainContentsSeq && !isNaN(Number(mainContentsSeq));
    const { data: contentRawData, isLoading: isContentLoading } = useQuery({
        queryKey: ['main-contents', 'detail', mainContentsSeq],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/main-contents/${mainContentsSeq}`;
                const response = await axios.get(apiUrl);
                return response.data.data;
            } catch (error) {
                console.error(error);
                throw error;
            }
        },
        enabled: dataFetchEnable,
    });

    // 3. Detail Mapping
    useEffect(() => {
        if (isContentLoading || !dataFetchEnable) return;

        let imageFile: UploadFile[] = [];
        const attachmentFiles: UploadFile[] = [];
        if (contentRawData?.fileList && contentRawData?.fileList.length > 0) {
            contentRawData.fileList.forEach((fileInfo: any) => {
                const antdFile: UploadFile = {
                    uid: fileInfo.fileSeq.toString(), // 파일 고유 ID (문자열로 변환)
                    name: fileInfo.originalName, // 파일 이름
                    status: 'done', // 업로드 완료 상태
                    url: `${fileBaseUrl}${fileInfo.imageUrl}`, // 파일 다운로드 경로
                };

                if (fileInfo.useType === 'THUMB') {
                    imageFile.push(antdFile);
                } else if (fileInfo.useType === 'ATTACH') {
                    attachmentFiles.push(antdFile);
                }
            });
        }

        reset({
            mainContentsSeq: contentRawData?.mainContentSeq,
            title: contentRawData?.title,
            categorySeq: contentRawData?.categorySeq,
            isUsed: contentRawData?.isUsed,
            contentsType: contentRawData?.contentsType,
            linkUrl: 'LINK' === contentRawData.contentsType ? contentRawData?.linkUrl : '',
            youtubeLinkUrl: 'YOUTUBE' === contentRawData.contentsType ? contentRawData?.linkUrl : '',
            imageFile: imageFile,
            attachmentFiles: attachmentFiles,
            createdDate: dayjs(contentRawData?.createdDate).format('YYYY-MM-DD HH:mm:ss').toString(),
            updatedDate: dayjs(contentRawData?.updatedDate).format('YYYY-MM-DD HH:mm:ss').toString(),
            imageFileDeleteYn: 'N',
            deleteAttachmentFileSeqs: [],
        });
    }, [isContentLoading, contentRawData, reset, dataFetchEnable, fileBaseUrl]);

    const handleDelete = async () => {
        if (!mainContentsSeq) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다.',
                key: 'msg',
                duration: 0,
            });
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/main-contents/delete`;
            await axios.post(apiUrl, {
                mainContentsSeqList: [mainContentsSeq],
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['main-contents']);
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

    const handleDeleteAtta = (file: UploadFile) => {
        reset({
            ...watch(),
            deleteAttachmentFileSeqs: [...watch().deleteAttachmentFileSeqs, Number(file.uid)],
            attachmentFiles: watch('attachmentFiles')?.filter((f) => f.uid !== file.uid) || [], // 파일 목록에서 제거
        });
    };

    const handleNewImageFile = (file: UploadFile) => {
        reset({
            ...watch(),
            imageFileDeleteYn: 'Y',
            imageFile: watch('imageFile')?.filter((f) => f.uid === file.uid) || [],
        });
    };
    const handleDeleteImageFile = (file: UploadFile) => {
        reset({
            ...watch(),
            imageFileDeleteYn: 'Y',
            imageFile: watch('imageFile')?.filter((f) => f.uid !== file.uid) || [],
        });
    };

    const onSubmit = async (data: any) => {
        if (data.imageFile.length === 0) {
            setIsImageMissing(true);
            return;
        }
        if (data.contentsType === 'FILE' && data.attachmentFiles.length === 0) {
            setIsFileMissing(true);
            return;
        }
        if (data.contentsType === 'LINK' && data.linkUrl === '') {
            setIsLinkMissing(true);
            return;
        }
        if (data.contentsType === 'YOUTUBE' && data.youtubeLinkUrl === '') {
            setIsYoutubeMissing(true);
            return;
        }
        const reqDTO = {
            mainContentsSeq: mainContentsSeq !== 'create' ? mainContentsSeq : null,
            title: data.title,
            categorySeq: data.categorySeq,
            isUsed: data.isUsed,
            contentsType: data.contentsType,
            linkUrl: '',
            imageFileDeleteYn: data.imageFileDeleteYn,
            deleteAttachmentFileSeqs: data.deleteAttachmentFileSeqs,
        };

        if (data.contentsType === 'LINK') {
            reqDTO.linkUrl = data.linkUrl;
        } else if (data.contentsType === 'YOUTUBE') {
            reqDTO.linkUrl = data.youtubeLinkUrl;
        }
        const reqDTOBlob = new Blob([JSON.stringify(reqDTO)], { type: 'application/json' });
        const formData = new FormData();

        data.imageFile?.forEach((file: any) => {
            if (watch().imageFileDeleteYn === 'N') {
                formData.append('imageFile', new File([], ''));
            }
            if (file.originFileObj) {
                formData.append('imageFile', file.originFileObj);
            }
        });

        if (data.contentsType === 'FILE' && data.attachmentFiles && data.attachmentFiles.length > 0) {
            data.attachmentFiles.forEach((file: any) => {
                if (file.originFileObj) {
                    formData.append('attachmentFiles', file.originFileObj);
                } else {
                    formData.append('attachmentFiles', new File([], ''));
                }
            });
        } else {
            formData.append('attachmentFiles', new File([], ''));
        }
        formData.append('reqDTO', reqDTOBlob);

        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/main-contents/${mainContentsSeq !== 'create' ? 'update' : 'create'}`;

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
                    queryClient.invalidateQueries(['main-contents']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '에러. 다시 시도해주세요.',
                key: 'msg',
            });
            throw error;
        }
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)} id={'contents-form'}>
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

            <FormField label="컨텐츠 분류" isRequired>
                <Controller
                    name={'categorySeq'}
                    control={control}
                    render={({ field }) => (
                        <Select
                            {...field}
                            className={'h-[40px] w-1/2'}
                            placeholder={'선택'}
                            options={!isCategoryLoading ? categoryDropdown : []}
                            onChange={(value) => {
                                field.onChange(value);
                            }}
                        />
                    )}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                />
                {errors.categorySeq?.message && <span className="p-[10px] text-sm text-red-500">{errors.categorySeq.message}</span>}
            </FormField>
            <FormField label="노출 여부">
                <Controller
                    name={'isUsed'}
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
                {errors.isUsed?.message && <span className="p-[10px] text-sm text-red-500">{errors.isUsed.message}</span>}
            </FormField>
            <FormField label="구분">
                <Controller
                    name={'contentsType'}
                    control={control}
                    render={({ field }) => (
                        <div className="flex w-full flex-col gap-[10px] pl-[10px] *:flex *:items-center *:gap-[60px]">
                            <div>
                                <CheckBox
                                    id="FILE"
                                    name={'contentsType'}
                                    onChange={(value) => {
                                        field.onChange(value);
                                        setIsLinkMissing(false);
                                        setIsYoutubeMissing(false);
                                        setIsFileMissing(false);
                                    }}
                                    isSelected={field.value === 'FILE'}
                                    content="File"
                                    type="radio"
                                    width={'w-[90px] flex-shrink-0'}
                                />
                                <Controller
                                    name={'attachmentFiles'}
                                    control={control}
                                    render={({ field }) => (
                                        <Upload
                                            multiple={true}
                                            beforeUpload={() => false} // 파일이 자동으로 업로드되는 것을 막음
                                            onChange={({ fileList }) => {
                                                // 파일 목록이 변경될 때마다 react-hook-form 상태 업데이트
                                                field.onChange(fileList);
                                                setIsFileMissing(false);
                                            }}
                                            fileList={field.value || []} // react-hook-form의 값으로 파일 목록을 설정
                                            onRemove={(file) => {
                                                handleDeleteAtta(file);
                                            }}
                                        >
                                            {/* 업로드 버튼 UI, 파일이 없거나 업로드 중일 때 표시 */}
                                            <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className={'cursor-pointer'}>
                                                파일 선택
                                            </Button>
                                        </Upload>
                                    )}
                                />
                                {isFileMissing && <span className="p-[10px] text-sm text-red-500">{VALIDATION_MESSAGE.REQUIRED}</span>}
                            </div>
                            <div>
                                <CheckBox
                                    id="LINK"
                                    name={'contentsType'}
                                    onChange={(value) => {
                                        field.onChange(value);
                                        setIsLinkMissing(false);
                                        setIsYoutubeMissing(false);
                                        setIsFileMissing(false);
                                    }}
                                    isSelected={field.value === 'LINK'}
                                    content="Link"
                                    type="radio"
                                    width={'w-[90px] flex-shrink-0'}
                                />
                                <Controller
                                    name={'linkUrl'}
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            name="linkUrl"
                                            placeholder="예시) https://www.3gpp.org"
                                            value={field.value}
                                            onChange={(e) => {
                                                field.onChange(e.target.value);
                                            }}
                                            disabled={contentsTypeWatch !== 'LINK'}
                                        />
                                    )}
                                />
                                {isLinkMissing && <span className="p-[10px] text-sm text-red-500">{VALIDATION_MESSAGE.REQUIRED}</span>}
                            </div>
                            <div>
                                <CheckBox
                                    id="YOUTUBE"
                                    name={'contentsType'}
                                    onChange={(value) => {
                                        field.onChange(value);
                                        setIsLinkMissing(false);
                                        setIsYoutubeMissing(false);
                                        setIsFileMissing(false);
                                    }}
                                    isSelected={field.value === 'YOUTUBE'}
                                    content="Youtube"
                                    type="radio"
                                    width={'w-[90px] flex-shrink-0'}
                                />
                                <Controller
                                    name={'youtubeLinkUrl'}
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            name="youtubeLinkUrl"
                                            placeholder="예시) https://www.3gpp.org"
                                            value={field.value}
                                            onChange={(e) => {
                                                field.onChange(e.target.value);
                                            }}
                                            disabled={contentsTypeWatch !== 'YOUTUBE'}
                                        />
                                    )}
                                />
                                {isYoutubeMissing && <span className="p-[10px] text-sm text-red-500">{VALIDATION_MESSAGE.REQUIRED}</span>}
                            </div>
                        </div>
                    )}
                />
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
                                    setIsImageMissing(false);
                                }}
                                fileList={field.value || []}
                                onRemove={(file) => {
                                    handleDeleteImageFile(file);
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
            {state === 'update' && (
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
