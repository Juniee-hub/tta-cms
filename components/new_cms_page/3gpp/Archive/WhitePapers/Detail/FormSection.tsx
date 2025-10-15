'use client';

import React, { useEffect, useRef, useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import CheckBox from '@/components/new_cms/common/CheckBox';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { usePathname, useRouter } from 'next/navigation';
import { message, Radio, Upload, UploadFile } from 'antd';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import axios from '@/lib/axios';
import Button from '@/components/ui/new-cms/Button';
import LoadingDialog from '@/components/common/form/Loading';
import { uniqId } from '@/lib/functions';
import DEXT5Editor from '@/components/Dext5EditorWrapper';

interface Props {
    children: React.ReactNode;
    state?: string;
}

type FormData = {
    wnSeq: number;
    title: string;
    publisher: string;
    publishedDt: string;
    isUsed: string;
    dataType: string;
    linkUrl: string;
    contentHtml: string;
    createdDate: string;
    updatedDate: string;
    attachmentFiles: UploadFile[];
    imageFile: UploadFile[];
    isImageChanged: string;
    isFileChanged: string;
};

enum VALIDATION_MESSAGE {
    REQUIRED = '필수값입니다.',
}

const FormSection = ({ children, state }: Props) => {
    const usePath = usePathname();
    const wnSeq = usePath.split('/').pop(); // wnSeq 는 id 또는 create

    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const queryClient = useQueryClient();
    const fileBaseUrl = process.env.NEXT_PUBLIC_3GPP_API_URL?.replace('/api/v1/cms', '');

    // 웹 에디터
    const [editorLoad, setEditorLoad] = useState(false);
    const [isContentSet, setIsContentSet] = useState(false);
    const editorIdRef = useRef(`dext5-editor_whitePaperForm${uniqId()}`);

    const [isImageMissing, setIsImageMissing] = useState<boolean>(false);
    const [isFileMissing, setIsFileMissing] = useState<boolean>(false);
    const [isLinkMissing, setIsLinkMissing] = useState<boolean>(false);
    const [isEditorMissing, setIsEditorMissing] = useState<boolean>(false);

    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
        getValues,
        setValue,
    } = useForm<FormData>({
        defaultValues: {
            wnSeq: 0,
            title: '',
            publisher: '',
            publishedDt: dayjs().format('YYYY-MM-DD'),
            isUsed: 'Y',
            dataType: 'FILE',
            linkUrl: '',
            contentHtml: '',
            createdDate: '',
            updatedDate: '',
            attachmentFiles: [],
            imageFile: [],

            isImageChanged: 'N',
            isFileChanged: 'N',
        },
        mode: 'onChange',
    });
    const dataFetchEnable = !!wnSeq && !isNaN(Number(wnSeq));

    const { data: paperApiResponse, isLoading } = useQuery({
        queryKey: ['white-papers', 'detail', wnSeq],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/white-newss/${wnSeq}`;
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
        if (!dataFetchEnable || isLoading) return;

        const imageFile: UploadFile[] = [];
        const attachmentFiles: UploadFile[] = [];

        if (paperApiResponse?.fileList && paperApiResponse?.fileList.length > 0) {
            paperApiResponse.fileList.forEach((file: any) => {
                const antdFile: UploadFile = {
                    uid: file.fileId.toString(), // 파일 고유 ID (문자열로 변환)
                    name: file.fileNm, // 파일 이름
                    status: 'done', // 업로드 완료 상태
                    url: `${fileBaseUrl}${file.fileUrl}`, // 파일 다운로드 경로
                };

                if (file.useType === 'THUMB') {
                    imageFile.push(antdFile);
                } else if (file.useType === 'ATTACH') {
                    attachmentFiles.push(antdFile);
                }
            });
        }
        reset({
            wnSeq: paperApiResponse?.wnSeq,
            title: paperApiResponse?.title,
            publisher: paperApiResponse?.publisher,
            publishedDt: paperApiResponse?.publishedDt,
            isUsed: paperApiResponse?.isUsed,
            dataType: paperApiResponse?.dataType,
            linkUrl: paperApiResponse?.linkUrl,
            contentHtml: paperApiResponse?.contentHtml,
            createdDate: dayjs(paperApiResponse?.createdDate).format('YYYY-MM-DD HH:mm:ss'),
            updatedDate: dayjs(paperApiResponse?.updatedDate).format('YYYY-MM-DD HH:mm:ss'),
            attachmentFiles: attachmentFiles,
            imageFile: imageFile,
            isImageChanged: 'N',
            isFileChanged: 'N',
        });
    }, [dataFetchEnable, getValues, isLoading, paperApiResponse, reset, fileBaseUrl]);

    useEffect(() => {
        //DEXT5Editor Content 내용 추가하기
        if (editorLoad && paperApiResponse?.contentHtml && !isContentSet) {
            // DEXT5Editor Load 여부 지속적으로 체크
            const interval = setInterval(() => {
                const DEXT5 = (window as any).DEXT5;

                if (DEXT5?.SetBodyValue) {
                    // DEXT5Editor Load 되었으면 값 세팅
                    DEXT5.SetBodyValue(paperApiResponse?.contentHtml, editorIdRef.current);
                    setIsContentSet(true);
                    clearInterval(interval);
                }
            }, 300);

            setTimeout(() => {
                clearInterval(interval);
            }, 5000);

            return () => clearInterval(interval);
        }
    }, [editorLoad, paperApiResponse, isContentSet]);

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
    };

    const isUpdate = state === 'update';

    const onSubmit = async (data: FormData) => {
        if (data.imageFile.length === 0) {
            setIsImageMissing(true);
            return;
        }
        if (data.dataType === 'FILE' && data.attachmentFiles.length === 0) {
            setIsFileMissing(true);
            return;
        }
        if (data.dataType === 'LINK' && data.linkUrl === '') {
            setIsLinkMissing(true);
            return;
        }
        const editorValue = (window as any).DEXT5?.getBodyValue(editorIdRef.current);
        if (editorValue === '<p>&nbsp;</p>') {
            // 에디터에 아무값도 입력하지 않은 경우
            setIsEditorMissing(true);
            return;
        }

        const formData = new FormData();
        const reqDTO = {
            wnSeq: data.wnSeq,
            wnType: 'W',
            title: data.title,
            publisher: data.publisher,
            publishedDt: data.publishedDt,
            isUsed: data.isUsed,
            dataType: data.dataType,
            linkUrl: data.dataType === 'LINK' ? data.linkUrl : '',
            contentHtml: editorValue,
            isImageChanged: data.isImageChanged,
            isFileChanged: data.isFileChanged,
        };

        const reqDTOBlob = new Blob([JSON.stringify(reqDTO)], { type: 'application/json' });
        formData.append('reqDTO', reqDTOBlob);

        data.imageFile?.forEach((file: UploadFile) => {
            if (file.originFileObj) {
                formData.append('imageFile', file.originFileObj);
            } else {
                formData.append('imageFile', new File([], ''));
            }
        });

        const files = data.attachmentFiles?.filter((file) => file.originFileObj);
        if (data.dataType === 'FILE' && files && files.length > 0) {
            files?.forEach((file: UploadFile) => {
                if (file.originFileObj) {
                    formData.append('files', file.originFileObj);
                }
            });
        } else {
            formData.append('files', new File([], '')); // 아무런 파일을 등록하지 않은 경우
        }

        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/white-newss/${wnSeq !== 'create' ? 'update' : 'create'}`;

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
                    queryClient.invalidateQueries(['white-papers']);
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
        if (!wnSeq) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다.',
                key: 'msg',
                duration: 0,
            });
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/white-newss/delete`;
            console.log('apiUrl: ', apiUrl);
            await axios.post(apiUrl, {
                wnSeq: wnSeq,
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['white-papers']);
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
        <form id={'paper-form'} className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}
            <FormField label="제목" isRequired>
                <Controller
                    name={'title'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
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
                {errors.title?.message && <span className="p-[10px] text-sm text-red-500">{errors.title.message}</span>}
            </FormField>

            <FormField label="저자/출판사" isRequired>
                <Controller
                    name={'publisher'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => (
                        <Input
                            {...field}
                            className={'w-[520px]'}
                            placeholder={'저자/출판사를 입력해주세요.'}
                            onChange={(e) => {
                                field.onChange(e.target.value);
                            }}
                        />
                    )}
                />
                {errors.publisher?.message && <span className="p-[10px] text-sm text-red-500">{errors.publisher.message}</span>}
            </FormField>

            <FormField label="출판일">
                <Controller
                    render={({ field }) => (
                        <InputCalendar
                            name={'publishedDt'}
                            defaultValue={field.value}
                            width={'w-[520px]'}
                            onChange={(value) => {
                                field.onChange(dayjs(value).format('YYYY-MM-DD'));
                            }}
                        />
                    )}
                    name={'publishedDt'}
                    control={control}
                />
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

            <FormField label="구분" isRequired>
                <Controller
                    name={'dataType'}
                    control={control}
                    render={({ field }) => (
                        <div className="flex w-full flex-col gap-[10px] pl-[10px] *:flex *:items-center *:gap-[60px]">
                            <div>
                                <CheckBox
                                    id="FILE"
                                    name={'dataType'}
                                    onChange={(value) => {
                                        field.onChange(value);
                                        setIsLinkMissing(false);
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
                                            // multiple={true}
                                            maxCount={1}
                                            beforeUpload={() => false} // 파일이 자동으로 업로드되는 것을 막음
                                            onChange={({ fileList }) => {
                                                const newFileList: UploadFile[] = fileList.filter((file) => file.originFileObj);
                                                field.onChange(newFileList);
                                                // 새로운 파일이 추가되었을 때만 'isFileChanged' 상태를 'Y'로 변경
                                                if (fileList.length > 0) {
                                                    setValue('isFileChanged', 'Y');
                                                    setIsFileMissing(false);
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
                                {isFileMissing && <span className="p-[10px] text-sm text-red-500">{VALIDATION_MESSAGE.REQUIRED}</span>}
                            </div>
                            <div>
                                <CheckBox
                                    id="LINK"
                                    name={'dataType'}
                                    onChange={(value) => {
                                        field.onChange(value);
                                        setIsLinkMissing(false);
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
                                                setIsLinkMissing(false);
                                            }}
                                            disabled={getValues('dataType') !== 'LINK'}
                                        />
                                    )}
                                />
                                {isLinkMissing && <span className="p-[10px] text-sm text-red-500">{VALIDATION_MESSAGE.REQUIRED}</span>}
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
                                onChange={({ fileList }) => {
                                    field.onChange(fileList);
                                    if (fileList.length > 0) {
                                        setValue('isImageChanged', 'Y');
                                        setIsImageMissing(false);
                                    }
                                }}
                                fileList={field.value || []}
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

            <FormField label="설명" isRequired>
                <Controller
                    render={({ field }) => (
                        <div className={'w-2/3'}>
                            <DEXT5Editor
                                id={editorIdRef.current}
                                config={config}
                                readOnly={false}
                                onLoaded={() => {
                                    setEditorLoad(true);
                                }}
                            />
                        </div>
                    )}
                    name={'contentHtml'}
                    control={control}
                />
                {isEditorMissing && <span className="p-[10px] text-sm text-red-500">{VALIDATION_MESSAGE.REQUIRED}</span>}
            </FormField>

            {isUpdate && (
                <>
                    <FormField label="등록일">
                        <Controller render={({ field }) => <Input name="createdDate" value={field.value} placeholder="YYYY-MM-DD HH:MM:SS" disabled />} name={'createdDate'} control={control} />
                    </FormField>

                    <FormField label="수정일">
                        <Controller render={({ field }) => <Input name="updatedDate" value={field.value} placeholder="YYYY-MM-DD HH:MM:SS" disabled />} name={'updatedDate'} control={control} />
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
