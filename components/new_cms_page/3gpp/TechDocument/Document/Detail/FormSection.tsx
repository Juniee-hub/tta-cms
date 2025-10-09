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
import React, { PropsWithChildren, useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import '@/components/new_cms/bpt/modal/EditModal.css';

interface Props {
    state?: string;
}

type DocFile = {
    mediaType: string;
    originalName: string;
    newName: string;
    url: string; // e.g. /download/documents/1759842677099.pdf
    extension: string;
};

type DocumentDetail = {
    docSeq: number;
    kindSeq: number | null;
    typeSeq: number | null;
    subTypeSeq: number | null;
    groupSeq: number | null;
    workGroup: string | null;
    docNum: string | null;
    specNum: string | null;
    title: string | null;
    version: string | null;
    release: string | null;
    publishedAt: string | null; // 'YYYY-MM-DD'
    source: string | null;
    meetingNum: string | null;
    workItem: string | null;
    abstracts: string | null;
    kindName: string | null; // e.g. 'MEETING'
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
            state: null as string | null,
            stateDetail: null as string | null,
            workingGroup: null as string | null,
            title: '',
            documentNumber: '',
            author: '',
            techDocumentNumber: '',
            techDocumentVersion: '',
            meetingDocumentNumber: '',
            publishDate: null as any, // dayjs | null
            workItem: '',
            ftp: '',
            abstracts: '',
            pdf: null as File | null,
            word: null as File | null,
        },
    });

    const dataFetchEnable = !!releaseId && !isNaN(Number(releaseId));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['documents', 'detail', releaseId],
        queryFn: async (): Promise<DocumentDetail> => {
            const res = await axios(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/documents/${releaseId}`);
            return res.data.data;
        },
        enabled: dataFetchEnable,
    });

    // 옵션 목록 (성능/가독성용 메모)
    const categoryOptions = useMemo(
        () =>
            TECH_DOCUMENT.CATEGORY.slice(1).map((item: string) => ({
                value: item,
                label: item,
            })),
        []
    );
    const categoryDetailOptions = useMemo(
        () =>
            TECH_DOCUMENT.CATEGORY_DETAIL.map((item: string) => ({
                value: item,
                label: item,
            })),
        []
    );
    const workingOptions = useMemo(
        () =>
            TECH_DOCUMENT.WORKING.map((item: string) => ({
                value: item,
                label: item,
            })),
        []
    );

    const safeJoinUrl = (base?: string, path?: string) => {
        if (!base || !path) return '';
        if (path.startsWith('http')) return path;
        return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
    };

    // ✅ 조회 결과 → 폼 값 세팅
    useEffect(() => {
        if (!rawData || isLoading) return;

        const d = rawData;

        const mappedState = d.kindName ?? null; // 기술문헌 종류
        // 하위 종류: typeName 우선, 없으면 subTypeName
        const mappedStateDetail = d.typeName ?? d.subTypeName ?? null;

        // 워킹 그룹: 옵션에 없는 값이면 null 처리
        const wgCandidate = d.groupName ?? d.workGroup ?? null;
        const wgInOptions = wgCandidate && workingOptions.find((o) => o.value === wgCandidate) ? wgCandidate : null;

        reset({
            state: mappedState,
            stateDetail: mappedStateDetail,
            workingGroup: wgInOptions,
            title: d.title ?? '',
            documentNumber: d.docNum ?? '',
            author: d.source ?? '',
            techDocumentNumber: d.specNum ?? '',
            techDocumentVersion: d.version ?? '',
            meetingDocumentNumber: d.meetingNum ?? '',
            publishDate: d.publishedAt ? dayjs(d.publishedAt, 'YYYY-MM-DD') : null,
            workItem: d.workItem ?? '',
            ftp: d.file?.ftp?.url ?? '',
            abstracts: d.abstracts ?? '',
            pdf: null,
            word: null,
        });
    }, [rawData, isLoading, reset, workingOptions]);

    const onSubmit = async (data: any) => {
        const formData = new FormData();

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
            formData.append('publishedAt', dayjs(data.publishDate).format('YYYY-MM-DD'));
        }

        formData.append('workItem', data.workItem);
        formData.append('ftp', data.ftp);
        formData.append('abstracts', data.abstracts);

        if (data.pdf instanceof File) {
            formData.append('pdf', data.pdf);
        }
        if (data.word instanceof File) {
            formData.append('word', data.word);
        }

        try {
            messageApi.open({ type: 'loading', content: '처리중입니다.', duration: 0, key: 'msg' });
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
            messageApi.open({ type: 'error', content: '에러. 다시 시도해주세요.', key: 'msg' });
            throw error;
        }
    };

    const handleDelete = async () => {
        if (!releaseId) return;
        try {
            messageApi.open({ type: 'loading', content: '삭제중입니다...', duration: 0, key: 'msg' });
            await axios.post(`${process.env.NEXT_PUBLIC_3GPP_API_URL}/documents/delete`, { docSeq: releaseId });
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
    const downloadBase = process.env.NEXT_PUBLIC_3GPP_API_URL; // 동일 호스트로 가정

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
                            render={({ field }) => <Select {...field} placeholder="기술문헌 종류" className="w-full" options={categoryOptions} />}
                        />
                        {renderError('state')}
                    </div>
                    <div className="flex-1">
                        <Controller
                            control={control}
                            name="stateDetail"
                            render={({ field }) => <Select {...field} placeholder="기술문헌 하위 종류" className="w-full" options={categoryDetailOptions} />}
                        />
                    </div>
                </div>
            </FormField>

            <FormField label="워킹 그룹" isRequired isFullWidth={false}>
                <Controller
                    control={control}
                    name="workingGroup"
                    rules={{ required: '필수 값 입니다.' }}
                    render={({ field }) => <Select {...field} placeholder="워킹 그룹" className="w-full" options={workingOptions} />}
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
                    <div className="flex items-start gap-2">
                        <FormSubField title="PDF" hasBorder>
                            {/* 현재 PDF 파일 정보 (있을 경우) */}
                            {currentPdf?.url && (
                                <div className="mb-2 text-sm text-[#58616A]">
                                    현재 파일:&nbsp;
                                    <a className="underline" href={safeJoinUrl(downloadBase, currentPdf.url)} target="_blank" rel="noreferrer">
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
                                    <a className="underline" href={safeJoinUrl(downloadBase, currentWord.url)} target="_blank" rel="noreferrer">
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
                <Controller control={control} name="abstracts" render={({ field }) => <Input.TextArea {...field} rows={4} placeholder="요약 내용 입력" />} />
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
