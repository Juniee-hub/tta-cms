'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import axios from '@/lib/axios';
import { TECH_DOCUMENT } from '@/lib/data/3gpp/dropdown';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Input, message, Select, Upload } from 'antd';
import dayjs from 'dayjs';
import { usePathname, useRouter } from 'next/navigation';
import React, { PropsWithChildren, useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import '@/components/new_cms/bpt/modal/EditModal.css';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

interface Props {
    state?: string;
}

type DocFile = {
    mediaType: string;
    originalName: string;
    newName: string;
    url: string; // e.g. /download/documents/1759842677099.pdf
    savePath: string;
    extension: string;
    fileSeq: number;
};

type DocumentDetail = {
    // 필수 입력 필드
    typeSeq: number | null;
    subTypeSeq: number | null;
    groupSeq: number | null;
    workGroup: string | null;
    title: string | null;
    docNum: string | null;
    specNum: string | null;
    publishedAt: string | null; // 'YYYY-MM-DD'
    ftpPath: string | null; // 올바른 디렉토리 구조인지 검증 필요, 파일명.확장자 까지 full path 필요
    // 기타 표출 필드
    source: string | null;
    version: string | null;
    meetingNum: string | null;
    workItem: string | null;
    abstracts: string | null;
    // 미표출 문서 정보
    docSeq: number | null;
    // kindSeq: number | null;
    // release: string | null;
    // kindName: string | null; // e.g. 'MEETING'
    typeName: string | null; // e.g. 'LS'
    subTypeName: string | null; // e.g. 'LS'
    groupName: string | null; // e.g. '기타'
    file: {
        org?: DocFile | null; // WORD 원본
        pdf?: DocFile | null;
        word?: DocFile | null; // (혹시 서버가 따로 내려줄 수도 있어 대비)
        ftp?: DocFile | null;
        xml?: DocFile | null;
    } | null;
    files?: any;
};

enum VALIDATION_MESSAGE {
    REQUIRED = '필수값입니다.',
    VERSION = '버전 형식이 올바르지 않습니다. (예: 19.0)',
    FTP_PATH = '경로 형식이 올바르지 않습니다.',
}

const FormSection = ({ children, state }: PropsWithChildren<Props>) => {
    const isUpdate = state === 'update';
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const usePath = usePathname();
    const docSeq = usePath?.split('/').slice(-1)[0];
    const queryClient = useQueryClient();

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            typeSeq: null as number | null,
            subTypeSeq: null as number | null,
            groupSeq: null as number | null,
            workGroup: null as string | null,
            title: '',
            docNum: '',
            specNum: '',
            publishedAt: '',
            ftpPath: '',
            source: '',
            version: '',
            meetingNum: '',
            workItem: '',
            abstracts: '',
            docSeq: null as number | null,

            pdf: null as File | null,
            word: null as File | null,
        },
    });

    const dataFetchEnable = !!docSeq && !isNaN(Number(docSeq));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['documents', 'detail', docSeq],
        queryFn: async (): Promise<DocumentDetail> => {
            const res = await axios(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/documents/${docSeq}`);
            return res.data.data;
        },
        enabled: dataFetchEnable,
    });

    // 옵션 목록 (성능/가독성용 메모)
    const categoryOptions = useMemo(
        () => TECH_DOCUMENT.CATEGORY.slice(1)
        , []
    );
    const categoryDetailOptions = useMemo(
        () =>
            TECH_DOCUMENT.CATEGORY_DETAIL.slice(1)
        , []
    );
    const workingOptions = useMemo(
        () =>
            TECH_DOCUMENT.WORKING.slice(1)
        , []
    );

    const safeJoinUrl = (base?: string, path?: string) => {
        if (!base || !path) return '';
        if (path.startsWith('http')) return path;
        return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
    };

    // ✅ 조회 결과 → 폼 값 세팅
    useEffect(() => {
        if (!rawData || isLoading) return;

        let ftpPath = '';
        if(rawData?.file?.ftp) {
            ftpPath = rawData.file?.ftp?.savePath +'/'+ rawData.file?.ftp?.originalName;
        }
        reset({
            docSeq: rawData.docSeq,
            typeSeq: rawData.typeSeq,
            subTypeSeq: rawData.subTypeSeq,
            groupSeq: rawData.groupSeq,
            title: rawData.title?? '',
            docNum: rawData.docNum ?? '',
            source: rawData.source ?? '',
            specNum: rawData.specNum ?? '',
            version: rawData.version ?? '',
            meetingNum: rawData.meetingNum ?? '',
            publishedAt: rawData.publishedAt ? dayjs(rawData.publishedAt).format('YYYY-MM-DD') : '',
            workItem: rawData.workItem ?? '',
            ftpPath: ftpPath,
            abstracts: rawData.abstracts ?? '',
            // pdf: rawData.file?.pdf?.url ?? null,
            // pdf: null,
            // word: null,
        });
    }, [rawData, isLoading, reset]);

    const onSubmit = async (data: any) => {
        const formData = new FormData();

        const reqDTO = {
            docSeq: data.docSeq,
            typeSeq: data.typeSeq,
            subTypeSeq: data.subTypeSeq,
            groupSeq: data.groupSeq,
            workGroup: workingOptions.find((option) => option.value === data.groupSeq)?.label,
            title: data.title,
            docNum: data.docNum,
            source: data.source,
            specNum: data.specNum,
            version: data.version,
            meetingNum: data.meetingNum,
            publishedAt: data.publishedAt,
            workItem: data.workItem,
            ftpPath: data.ftpPath === '' ? null : data.ftpPath,
            abstracts: data.abstracts,
        }
        const reqDTOBlob = new Blob([JSON.stringify(reqDTO)], { type: 'application/json' });
        formData.append('reqDTO', reqDTOBlob);

        if (data.pdf instanceof File) {
            formData.append('pdf', data.pdf);
        }
        if (data.word instanceof File) {
            formData.append('word', data.word);
        }

        const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/documents/${isUpdate ? `${docSeq}` : 'create'}`;
        try {
            messageApi.open({ type: 'loading', content: '처리중입니다.', duration: 0, key: 'msg' });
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
                    // @ts-ignore
                    queryClient.invalidateQueries(['documents']);
                    router.back();
                },
            });

        } catch (error) {
            console.error('Error creating document:', error);
            messageApi.open({ type: 'error', content: '에러. 다시 시도해주세요.', key: 'msg' });
            throw error;
        }
    };

    const handleDelete = async () => {
        if (!docSeq) return;
        try {
            messageApi.open({ type: 'loading', content: '삭제중입니다...', duration: 0, key: 'msg' });
            await axios.post(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/documents/delete`, {docSeq: docSeq});
            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['documents']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({ type: 'error', content: '삭제 중 오류가 발생했습니다.', key: 'msg' });
        }
    };

    const renderError = (name: keyof typeof errors) => errors[name] && <p className="mt-1 min-w-40 p-1 text-sm text-red-500">{errors[name]?.message as any}</p>;

    // 현재 파일 표시용(조회값 기반)
    const currentPdf = rawData?.file?.pdf ?? null;
    const currentWord = rawData?.file?.word ?? rawData?.file?.org ?? null; // 서버가 word 또는 org로 줄 수 있음
    const downloadBase = process.env.NEXT_PUBLIC_3GPP_API_URL?.replace("/cms", "/3gpp/files") || ''; // 동일 호스트로 가정

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" id="release-form">
            {contextHolder}
            <FormField label="기술문헌 종류 | 하위 유형" isRequired isFullWidth={false}>
                <div className="flex w-full gap-3">
                    <div className="flex-1">
                        <Controller
                            control={control}
                            name={"typeSeq"}
                            rules={{ required: '필수 값 입니다.' }}
                            render={({ field }) => <Select {...field} placeholder="기술문헌 종류" className="w-full" options={categoryOptions} />}
                        />
                        {renderError('typeSeq')}
                    </div>
                    <div className="flex-1">
                        <Controller
                            control={control}
                            name={"subTypeSeq"}
                            render={({ field }) => <Select {...field} placeholder="하위 유형" className="w-full" options={categoryDetailOptions} />}
                        />
                        {renderError('subTypeSeq')}
                    </div>
                </div>
            </FormField>

            <FormField label="워킹 그룹" isRequired isFullWidth={false}>
                <Controller
                    control={control}
                    name={"groupSeq"}
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field }) => <Select {...field} placeholder="워킹 그룹" className="w-full" options={workingOptions} />}
                />
                {renderError('groupSeq')}
            </FormField>

            <FormField label="제목" isRequired isFullWidth={false}>
                <Controller
                    control={control}
                    name={"title"}
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field }) => <Input {...field} placeholder="문헌 제목 입력란입니다." />}
                />
                {renderError('title')}
            </FormField>

            <FormField label="문헌번호" isRequired isFullWidth={false}>
                <Controller control={control}
                            name={"docNum"}
                            rules={{ required: '필수 값 입니다.' }}
                            render={({ field }) => <Input {...field} placeholder="문헌 번호 입력란입니다." />}
                />
                {renderError('docNum')}
            </FormField>

            <FormField label="출처/저자" isFullWidth={false}>
                <Controller
                    control={control}
                    name={"source"}
                    render={({ field }) => <Input {...field} placeholder="출처/저자 입력란입니다." />}
                />
            </FormField>

            <FormField label="기술 문헌 번호" isRequired isFullWidth={false}>
                <Controller
                    control={control}
                    name={"specNum"}
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field }) => <Input {...field} placeholder="기술문헌 번호 입력란입니다." />}
                />
                {renderError('specNum')}
            </FormField>

            <FormField label="버전명" isFullWidth={false}>
                <Controller
                    control={control}
                    name={"version"}
                    render={({ field }) => <Input {...field} placeholder="버전명 입력란입니다." />}
                />
            </FormField>

            <FormField label="회의 문서 번호" isFullWidth={false}>
                <Controller
                    control={control}
                    name={"meetingNum"}
                    render={({ field }) => <Input {...field} placeholder="회의문서 번호 입력란입니다." />}
                />
            </FormField>

            <FormField label="공개일자" isRequired isFullWidth={false}>
                <Controller
                    control={control}
                    name={"publishedAt"}
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field }) => (
                        <InputCalendar
                            name={"publishedAt"}
                            value={field.value}
                            width={'w-full h-[45px]'}
                            onChange={(value) => {
                                field.onChange(dayjs(value).format('YYYY-MM-DD'));
                            }}
                        />
                    )}
                />
                {renderError('publishedAt')}
            </FormField>

            <FormField label="기술분야 (Work item)" isFullWidth={false}>
                <Controller control={control} name="workItem" render={({ field }) => <Input {...field} placeholder="기술분야 입력란입니다." />} />
            </FormField>

            <FormField label="FTP" >
                <div className="flex w-full flex-col gap-2">
                    <Controller control={control}
                                name={"ftpPath"}
                                rules={{
                                    validate: (value) => {
                                        if(!value) return true;
                                        const regex = /^\/([\w-]+\/?)*[\w-]+\.[a-zA-Z0-9]+$/;
                                        if(!regex.test(value)) {
                                            return VALIDATION_MESSAGE.FTP_PATH;
                                        }
                                        return true;
                                    },
                                }}
                                render={({ field }) => <Input {...field} placeholder="FTP 경로 입력란입니다." />}
                    />
                    {renderError('ftpPath')}
                    <span className="text-[15px] text-[#58616A]">입력 예시) /data/3gpp/documents/ftp/test.docx</span>
                </div>
            </FormField>

            <FormField label="첨부파일">
                <div className="flex w-full flex-col gap-2">
                    <div className="flex items-start gap-2">
                        <FormSubField title="PDF" hasBorder>
                            {/* 현재 PDF 파일 정보 (있을 경우) */}
                            {currentPdf?.url && (
                                <div className="mb-2 text-sm text-[#58616A]">
                                    현재 파일:&nbsp;
                                    <a className="underline" href={safeJoinUrl(downloadBase, `${currentPdf.fileSeq}/tech-docs`)} target="_blank" rel="noreferrer">
                                        {currentPdf.originalName || currentPdf.newName}
                                    </a>
                                </div>
                            )}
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
                    <div className="flex items-start gap-2">
                        <FormSubField title="WORD">
                            {/* 현재 WORD/ORG 파일 정보 (있을 경우) */}
                            {currentWord?.url && (
                                <div className="mb-2 text-sm text-[#58616A]">
                                    현재 파일:&nbsp;
                                    <a className="underline" href={safeJoinUrl(downloadBase, `${currentWord.fileSeq}/tech-docs`)} target="_blank" rel="noreferrer">
                                        {currentWord.originalName || currentWord.newName}
                                    </a>
                                </div>
                            )}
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
                <Controller
                    control={control}
                    name={"abstracts"}
                    render={({ field }) => <Input.TextArea {...field} rows={4} placeholder="요약 내용 입력" />}
                />
            </FormField>

            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      // @ts-ignore
                      onDelete: handleDelete,
                      state: dataFetchEnable ? 'update' : 'create',
                  })
                : children}
        </form>
    );
};

export default FormSection;
