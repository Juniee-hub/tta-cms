'use client';

import React, { useEffect, useRef, useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { Controller, useForm } from 'react-hook-form';
import { message, Radio, Upload, UploadFile } from 'antd';
import dayjs from 'dayjs';
import { usePathname, useRouter } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import DEXT5Editor from '@/components/Dext5EditorWrapper';

interface Props {
    children: React.ReactNode;
    state?: string;
}

type FormData = {
    title: string;
    secretFlag: string;
    potShowFlag: string;
    publishedDate: string;
    content: string;
    createdDate: string;
    updatedDate: string;
    attachmentFiles: UploadFile[];
    isFileChanged: string;
};
enum VALIDATION_MESSAGE {
    REQUIRED = '필수값입니다.',
}

const FormSection = ({ children, state }: Props) => {
    const usePath = usePathname();
    const boardId = usePath.split('/').slice(-1)[0];
    const isUpdate = state === 'update';

    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const queryClient = useQueryClient();
    const fileBaseUrl = process.env.NEXT_PUBLIC_3GPP_API_URL?.replace('/api/v1/cms', '');

    // 웹 에디터
    const [editorLoad, setEditorLoad] = useState(false);
    const [isContentSet, setIsContentSet] = useState(false);
    const editorIdRef = useRef(`dext5-editor_noticeForm${uniqId()}`);

    const [isEditorMissing, setIsEditorMissing] = useState<boolean>(false);
    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
        setValue,
    } = useForm<FormData>({
        defaultValues: {
            title: '',
            secretFlag: 'N',
            potShowFlag: 'Y',
            publishedDate: dayjs().format('YYYY-MM-DD'),
            content: '',
            createdDate: '',
            updatedDate: '',
            attachmentFiles: [],
            isFileChanged: 'N',
        },
        mode: 'onChange',
    });

    //Data Fetch
    const dataFetchEnable = !!boardId && !isNaN(Number(boardId));
    const { data: detailApiResponse, isLoading } = useQuery({
        queryKey: ['notices', 'detail', boardId],
        queryFn: async () => {
            try {
                const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/boards/${boardId}`;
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

        const attachmentFiles: UploadFile[] = [];
        if (detailApiResponse?.files && detailApiResponse?.files.length > 0) {
            detailApiResponse.files.forEach((file: any) => {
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
            title: detailApiResponse?.title || '',
            secretFlag: detailApiResponse?.secretFlag || 'N',
            potShowFlag: detailApiResponse?.potShowFlag || 'Y',
            publishedDate: dayjs(detailApiResponse?.publishedDate).format('YYYY-MM-DD'),
            content: detailApiResponse?.content || '',
            createdDate: dayjs(detailApiResponse?.createdDate).format('YYYY-MM-DD HH:mm:ss') || '',
            updatedDate: dayjs(detailApiResponse?.updatedDate).format('YYYY-MM-DD HH:mm:ss') || '',
            attachmentFiles: attachmentFiles,
            isFileChanged: 'N',
        });
    }, [dataFetchEnable, detailApiResponse, fileBaseUrl, isLoading, reset]);

    useEffect(() => {
        //DEXT5Editor Content 내용 추가하기
        if (editorLoad && detailApiResponse?.content && !isContentSet) {
            // DEXT5Editor Load 여부 지속적으로 체크
            const interval = setInterval(() => {
                const DEXT5 = (window as any).DEXT5;

                if (DEXT5?.SetBodyValue) {
                    // DEXT5Editor Load 되었으면 값 세팅
                    DEXT5.SetBodyValue(detailApiResponse?.content, editorIdRef.current);
                    setIsContentSet(true);
                    clearInterval(interval);
                }
            }, 300);

            setTimeout(() => {
                clearInterval(interval);
            }, 5000);

            return () => clearInterval(interval);
        }
    }, [editorLoad, detailApiResponse, isContentSet]);

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
    };

    const onSubmit = async (data: FormData) => {
        const editorValue = (window as any).DEXT5?.getBodyValue(editorIdRef.current);
        if (editorValue === '<p>&nbsp;</p>') {
            setIsEditorMissing(true);
            return;
        }
        const formData = new FormData();

        const reqDTO = {
            boardId: boardId,
            title: data.title,
            secretFlag: data.secretFlag,
            potShowFlag: data.potShowFlag,
            publishedDate: data.publishedDate + 'T00:00:00',
            content: editorValue,
            isFileChanged: data.isFileChanged,
            siteCodeId: 1000000322,
            boardType: 12,
            pinnedFlag: 'N',
        };

        const reqDTOBlob = new Blob([JSON.stringify(reqDTO)], { type: 'application/json' });
        formData.append('reqDTO', reqDTOBlob);

        const files = data.attachmentFiles?.filter((file) => file.originFileObj);
        if (files && files.length > 0) {
            files?.forEach((file: UploadFile) => {
                if (file.originFileObj) {
                    formData.append('files', file.originFileObj);
                }
            });
        } else {
            formData.append('files', new File([], '')); // 아무런 파일을 등록하지 않은 경우
        }

        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/boards/${boardId !== 'create' ? 'update' : 'create'}`;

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
                    queryClient.invalidateQueries(['notices']);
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
        if (!boardId) return;

        try {
            messageApi.open({
                type: 'loading',
                content: '삭제중입니다.',
                key: 'msg',
                duration: 0,
            });
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/boards/delete`;
            await axios.post(apiUrl, {
                boardId: boardId,
            });

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['notices']);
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

    return (
        <form id={'notice-form'} className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit(onSubmit)}>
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

            <FormField label={'노출 여부'} isRequired>
                <Controller
                    name={'secretFlag'}
                    control={control}
                    rules={{ required: VALIDATION_MESSAGE.REQUIRED }}
                    render={({ field }) => (
                        <div className="flex gap-20 p-[10px]">
                            <Radio.Group
                                {...field}
                                options={[
                                    { value: 'N', label: '노출' },
                                    { value: 'Y', label: '미노출' },
                                ]}
                            />
                        </div>
                    )}
                />
                {errors.secretFlag?.message && <span className="p-[10px] text-sm text-red-500">{errors.secretFlag.message}</span>}
            </FormField>

            <FormField label={'포털 노출 여부'} isRequired>
                <Controller
                    name={'potShowFlag'}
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
                {errors.potShowFlag?.message && <span className="p-[10px] text-sm text-red-500">{errors.potShowFlag.message}</span>}
            </FormField>

            <FormField label="전시일">
                <Controller
                    render={({ field }) => (
                        <InputCalendar
                            name={'publishedDate'}
                            defaultValue={field.value}
                            width={'w-[520px]'}
                            onChange={(value) => {
                                field.onChange(dayjs(value).format('YYYY-MM-DD'));
                            }}
                        />
                    )}
                    name={'publishedDate'}
                    control={control}
                />
            </FormField>

            <FormField label="첨부파일">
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

            <FormField label="내용" isRequired>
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
                    name={'content'}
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
