'use client';

import DEXT5Editor from '@/components/Dext5EditorWrapper';
import FormField from '@/components/new_cms/common/form/FormField';
import axios from '@/lib/axios';
import { uniqId } from '@/lib/functions';
import { useQuery } from '@tanstack/react-query';
import { DatePicker, Input as AntInput, message, Radio, Select, Upload } from 'antd';
import locale from 'antd/es/date-picker/locale/ko_KR';
import type { UploadFile } from 'antd/es/upload/interface';
import dayjs, { Dayjs } from 'dayjs';
import { useParams } from 'next/navigation';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import BottomSection from './BottomSection';
import CommitteeSearchModalContent from './CommitteeSearchModalContent';
import FormulaCreateModalContent from './FormulaCreateModalContent';
import PreviewModalContent from './PreviewModalContent';
import RelatedTermModalContent from './RelatedTermModalContent';
import 'dayjs/locale/ko';
import './FormSection.css';

interface Props {
    state: string; // 하단 버튼들의 뷰 상태(등록/수정 등)
}

type FormValues = {
    termNumber: string;

    // 상태/대표표제어
    stateSelect: any; // number 코드 (미선택 시 undefined)
    mainTitle: string;

    // 표제어
    koTitle: string;
    hanCharacterTitle: string;
    enTitle: string;
    abbreviation: string;
    synonym: string;

    // 분류
    mainCategory: any; // number
    subCategory: any; // number

    // 수식
    formula: string;

    // 첨부
    files: UploadFile[];

    // 비고
    note: string;

    // 관련어
    relatedTerms: string[];

    // 날짜/위원
    date: Dayjs | null;
    committeeSelect: any; // 위원 코드
    committeeSearch: string; // 위원명 검색/직접입력

    // 의견
    opinion: string;

    // 출처
    source: string; // 텍스트(= item1)
    sourceCategory: any; // 카테고리 코드(선택) — 서버가 받는다면 확장 키로 함께 전송
    sourceUrl: string; // 출처 URL — 서버가 받는다면 확장 키로 함께 전송

    // 용어심의/구DB용어
    termReview: string; // = item2 원문 or 가공
    oldTerm: string; // upWordSeq

    // 신규 공지
    newNotice: string; // '예' | '아니오'

    // 참고사항
    notes: string;

    // 변동 구분
    changeType: string; // '신규' | '개정' | '정정'
};

type BigCategory = {
    bigCategoryCd: number;
    bigCategoryNm: string;
    bigCategorySeq: number;
    bigCategoryIsUse: string;
    subCategories: Array<{
        subCategoryCd: number;
        subCategoryNm: string;
        subCategorySeq: number;
    }>;
};

const RADIO_ITEMS = {
    mainTitle: ['국문 표제어', '한문 표제어', '영문 표제어', '약어'],
    newNotice: ['예', '아니오'],
    changeType: ['신규', '개정', '정정'],
};

const toOptions = (arr: string[]) => arr.map((v) => ({ label: v, value: v }));

// === 매핑/직렬화 유틸 ===
const mapMainTitleByChSubject = (chSubject?: string) => {
    switch ((chSubject ?? '').toUpperCase()) {
        case 'K':
            return '국문 표제어';
        case 'H':
        case 'C':
            return '한문 표제어';
        case 'E':
            return '영문 표제어';
        case 'A':
            return '약어';
        default:
            return '선택';
    }
};
const mapMainTitleToChSubject = (title: string) => {
    switch (title) {
        case '국문 표제어':
            return 'K';
        case '한문 표제어':
            return 'C'; // 서버가 H/C 중 하나를 요구한다면 여기를 맞추세요.
        case '영문 표제어':
            return 'E';
        case '약어':
            return 'A';
        default:
            return '';
    }
};

const mapChangeTypeFromItem2 = (item2?: string) => {
    if (!item2) return '선택';
    if (item2.includes('신규')) return '신규';
    if (item2.includes('개정')) return '개정';
    if (item2.includes('정정')) return '정정';
    return '선택';
};
const mapNewNotice = (item4?: string) => ((item4 ?? '').toLowerCase() === 'y' ? '예' : '아니오');

const mapUploadFiles = (attachFiles: any[] | undefined): UploadFile[] => {
    if (!attachFiles || !Array.isArray(attachFiles)) return [];
    return attachFiles.map((f: any, idx: number) => ({
        uid: f.uid ?? `${idx}`,
        name: f.originalName ?? f.fileName ?? `file-${idx}`,
        status: 'done',
        url: f.url ?? f.downloadUrl ?? undefined,
        size: f.fileSize ?? undefined,
        type: f.mimeType ?? undefined,
    }));
};
const splitUploadFileList = (files: UploadFile[]) => {
    const newFiles: File[] = [];
    const keepFiles: Array<{ name: string; url?: string; uid?: string; size?: number; type?: string }> = [];
    for (const f of files || []) {
        if (f.originFileObj) {
            newFiles.push(f.originFileObj as File);
        } else {
            // 이미 등록되어 있는 파일(서버에 존재)
            keepFiles.push({
                name: f.name,
                url: f.url,
                uid: f.uid,
                size: f.size,
                type: f.type,
            });
        }
    }
    return { newFiles, keepFiles };
};

const mapRelatedTerms = (relatedWords: any[] | undefined): string[] => {
    if (!relatedWords || !Array.isArray(relatedWords)) return [];
    return relatedWords.map((w) => (typeof w === 'string' ? w : w?.word ?? w?.korSubject ?? w?.name ?? '')).filter(Boolean);
};

// 빈값/undefined -> '' 로 문자열화
const s = (v: unknown) => (v === undefined || v === null ? '' : String(v));
// 선택형(숫자/문자) 코드만 반환(없으면 '')
const codeOrEmpty = (v: any) => (v === undefined || v === null || v === '선택' ? '' : String(v));

const FormSection = ({ state }: Props) => {
    dayjs.locale('ko');
    const { id } = useParams<{ id?: string }>();
    const editorSiteFormulaRef = useRef(`dext5-editor_site_formula${uniqId()}`);

    // === 모달 ===
    const [isCommitteeSearchModalOpen, setIsCommitteeSearchModalOpen] = useState(false);
    const [isFormulaCreateModalOpen, setIsFormulaCreateModalOpen] = useState(false);
    const [isRelatedTermModalOpen, setIsRelatedTermModalOpen] = useState(false);
    const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);

    const { control, handleSubmit, setValue, watch, reset } = useForm<FormValues>({
        defaultValues: {
            termNumber: '',

            stateSelect: null,
            mainTitle: '선택',

            koTitle: '',
            hanCharacterTitle: '',
            enTitle: '',
            abbreviation: '',
            synonym: '',

            mainCategory: null,
            subCategory: null,

            formula: '',
            files: [],

            note: '',

            relatedTerms: [],

            date: null,
            committeeSelect: '선택',
            committeeSearch: '',

            opinion: '',

            source: '',
            sourceCategory: '카테고리 선택',
            sourceUrl: '',

            termReview: '',
            oldTerm: '',

            newNotice: '선택',
            notes: '',

            changeType: '선택',
        },
    });

    // 상세 조회
    const { data, isLoading } = useQuery({
        queryKey: ['termDetail', id],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/koreanHeadword/details`, { params: { wordSeq: id } });
            return data.result;
        },
        select: (d) => d,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        enabled: !!id,
    });

    // 드롭다운
    const { data: wordStatus } = useQuery({
        queryKey: ['termStatus', 'word'],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/dropdown/wordStatus`);
            return data.result.items;
        },
        select: (items) => items.map((item: any) => ({ value: Number(item.code), label: item.codeName })),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });

    const { data: bigCategory } = useQuery({
        queryKey: ['termStatus', 'bigCategory'],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/bigCategoryList`);
            return data.result.items as Array<BigCategory>;
        },
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });

    const bigCategoryList = useMemo(
        () =>
            bigCategory?.map((item) => ({
                value: item.bigCategoryCd,
                label: item.bigCategoryNm,
            })),
        [bigCategory]
    );

    const selectedMainCategory = watch('mainCategory');
    const subCategoryList = useMemo(() => {
        if (!bigCategory) return [];
        const choiceBigCategory = parseInt(selectedMainCategory);
        return (
            bigCategory
                .find((item) => item.bigCategoryCd === choiceBigCategory)
                ?.subCategories.map((item) => ({
                    value: item.subCategoryCd,
                    label: item.subCategoryNm,
                })) || []
        );
    }, [bigCategory, selectedMainCategory]);

    const { data: member } = useQuery({
        queryKey: ['termStatus', 'member'],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/dropdown/member`);
            return data.result.items as Array<{ code: string; codeName: string }>;
        },
        select: (items) => items.map(({ code, codeName }) => ({ value: Number(code), label: codeName })),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });

    const { data: sourceCategoryList } = useQuery({
        queryKey: ['termStatus', 'sourceCategory'],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/settings/categoryList`);
            return data.result.items as Array<{ cd: number; ordSeq: number; cdNm: string; wordCount: number }>;
        },
        select: (items) => items.map(({ cd, cdNm }) => ({ value: cd, label: cdNm })),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });

    // Radio 옵션
    const mainTitleRadioOptions = useMemo(() => toOptions(RADIO_ITEMS.mainTitle), []);
    const newNoticeRadioOptions = useMemo(() => toOptions(RADIO_ITEMS.newNotice), []);
    const changeTypeRadioOptions = useMemo(() => toOptions(RADIO_ITEMS.changeType), []);

    // ====== API → RHF reset ======
    useEffect(() => {
        if (!data) return;

        const mapped: FormValues = {
            termNumber: data.wordSeq ?? '',

            stateSelect: data.wordStatusCd ?? undefined,
            mainTitle: mapMainTitleByChSubject(data.chSubject),

            koTitle: data.korSubject ?? '',
            hanCharacterTitle: data.chnSubject ?? '',
            enTitle: data.engSubject ?? '',
            abbreviation: data.shtSubject ?? '',
            synonym: data.sameWord ?? '',

            mainCategory: data.divBigCd ?? undefined,
            subCategory: data.divSmlCd ?? undefined,

            formula: '',

            files: mapUploadFiles(data.attachFiles),

            note: data.remark ?? '',

            relatedTerms: mapRelatedTerms(data.relatedWords),

            date: data.setDate ? dayjs(data.setDate) : null,
            committeeSelect: data.memberCd ?? undefined,
            committeeSearch: data.memberNm ?? '',

            opinion: '',

            source: '',
            sourceCategory: undefined,
            sourceUrl: '',

            termReview: data.item2 ?? '',
            oldTerm: data.upWordSeq ?? '',

            newNotice: mapNewNotice(data.item4),
            notes: '',
            changeType: mapChangeTypeFromItem2(data.item2),
        };

        reset(mapped);
    }, [data, reset]);

    // 에디터 초기화
    const [isContentSet, setIsContentSet] = useState(false);
    const setEditorContent = (editorRef: React.MutableRefObject<string>, bodyData: string | undefined) => {
        if (!bodyData || isContentSet) return;

        const trySetBodyValue = () => {
            const DEXT5 = (window as any).DEXT5;

            // 에디터가 존재하고 준비되었는지 확인
            const isReady = DEXT5?.SetBodyValue && typeof DEXT5.SetBodyValue === 'function' && document.getElementById(editorRef.current); // DOM 존재 확인도 추가

            if (isReady) {
                try {
                    DEXT5.SetBodyValue(bodyData, editorRef.current);
                    setIsContentSet(true);
                    return true;
                } catch (e) {
                    console.warn('SetBodyValue 실패:', e);
                }
            }

            return false;
        };

        let attempts = 0;
        const maxAttempts = 20; // 6초 정도
        const interval = setInterval(() => {
            if (attempts > maxAttempts || trySetBodyValue()) {
                clearInterval(interval);
            }
            attempts++;
        }, 300);
    };

    useEffect(() => {
        setEditorContent(editorSiteFormulaRef, data?.contents);
    }, [data, isContentSet, setEditorContent]);

    // ====== SUBMIT: payload 매핑 + multipart/form-data 전송 ======
    const onSubmit = handleSubmit(async (values) => {
        try {
            const { newFiles, keepFiles } = splitUploadFileList(values.files || []);
            const editorValue = (window as any).DEXT5?.getBodyValue(editorSiteFormulaRef.current);
            // 서버 규격에 맞춘 필드 매핑
            const payload = {
                // ---- 필수 (주석은 추정/의미) ----
                wordSeq: s(values.termNumber || id), // 수정 대상 용어 번호
                wordStatusCd: codeOrEmpty(values.stateSelect), // 상태 코드 (number -> string)
                korSubject: s(values.koTitle), // 국문 표제어
                engSubject: s(values.enTitle), // 영문 표제어
                chSubject: mapMainTitleToChSubject(values.mainTitle), // 대표 표제어 코드 K/E/C/A
                divBigCd: codeOrEmpty(values.mainCategory), // 대분류 코드
                contents: editorValue, // 수식입력 에디터
                setDate: values.date ? values.date.format('YYYY-MM-DD') : '', // 날짜
                memberCd: codeOrEmpty(values.committeeSelect), // 위원 코드
                memberNm: s(values.committeeSearch), // 위원명
                updtNm: '', // 수정자명(필요 시 주입)

                // ---- 선택(있으면 전송) ----
                chnSubject: s(values.hanCharacterTitle), // 한문 표제어
                shtSubject: s(values.abbreviation), // 약어
                divSmlCd: codeOrEmpty(values.subCategory), // 소분류
                sameWord: s(values.synonym), // 동의어
                remark: s(values.note), // 비고
                review: s(values.opinion), // 의견
                // arrayRefSeq: values.relatedTerms?.length ? values.relatedTerms.join(',') : '', // 관련어 ID/텍스트(서버 규격대로)
                arrayRefSeq: values.relatedTerms?.length ? values.relatedTerms : [], // 관련어 ID/텍스트(서버 규격대로)
                item1: s(values.source), // 출처 텍스트
                item2: s(values.termReview), // 용어심의(원문 유지)
                item4: values.newNotice === '예' ? 'Y' : values.newNotice === '아니오' ? 'N' : '', // 신규공지
                upWordSeq: s(values.oldTerm), // 구DB용어

                // 확장 필드(서버가 받는다면 함께 전달)
                item1CategoryCd: codeOrEmpty(values.sourceCategory),
                item1Url: s(values.sourceUrl),
                notes: s(values.notes), // 참고사항(서버 키 미정 → 확장)
                changeType: s(values.changeType), // 변동 구분(서버 키 미정 → 확장)
            };

            console.log('payload--->', payload);
            // return;

            // FormData 조립
            const fd = new FormData();
            // 1) 텍스트/코드 필드
            Object.entries(payload).forEach(([k, v]) => {
                // 빈 문자열은 굳이 보내지 않으려면 아래 조건을 사용
                if (v !== '') fd.append(k, String(v));
                // fd.append(k, String(v ?? ''));
            });

            // 2) 신규 업로드 파일
            newFiles.forEach((file) => {
                fd.append('attachFiles', file, (file as File).name);
            });

            // 3) 유지할 파일 목록(서버가 받도록 가정) - JSON 문자열로
            if (keepFiles.length) {
                fd.append('keepFiles', new Blob([JSON.stringify(keepFiles)], { type: 'application/json' }));
            }

            // 4) 수식 등 별도 객체를 JSON으로 묶어 보내고 싶다면 예시:
            // fd.append('extra', new Blob([JSON.stringify({ formula: values.formula })], { type: 'application/json' }));

            const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/write/${state}`;
            // axios는 FormData 전달 시 Content-Type을 자동으로 multipart/form-data로 설정( boundary 포함 )
            await axios.post(apiUrl, fd);

            message.success('등록/수정이 완료되었습니다.');
        } catch (err) {
            console.error(err);
            message.error('등록/수정 중 오류가 발생했습니다.');
        }
    });

    // ===== 모달 콜백 (RHF와 동기화) =====
    const setCommitteeFromModal = (val: string) => setValue('committeeSearch', val ?? '');
    const setFormulaFromModal = (val: string) => setValue('formula', val ?? '');
    const setRelatedTermsFromModal = (vals: string[]) => setValue('relatedTerms', vals ?? []);

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
        FocusInitObjId: 'editor-focus-guard',
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={onSubmit}>
            {/* 용어번호 */}
            <FormField label="용어번호" isFullWidth={false} isRequired>
                <Controller
                    control={control}
                    name="termNumber"
                    rules={{
                        required: '필수값 입니다',
                    }}
                    render={({ field, fieldState: { error } }) => (
                        <div className={'flex w-full flex-col'}>
                            <AntInput {...field} className="h-[44px] w-full" placeholder="용어번호를 입력해주세요." readOnly={state === 'update'} status={error ? 'error' : ''} />
                            {error && <div className="mt-1 text-sm text-red-500">{error.message}</div>}
                        </div>
                    )}
                />
            </FormField>

            {/* 상태 */}
            <FormField label="상태" isFullWidth={false} isRequired>
                <Controller
                    control={control}
                    name="stateSelect"
                    rules={{
                        required: '상태를 선택해주세요.',
                    }}
                    render={({ field, fieldState: { error } }) => (
                        <div className="flex flex-col">
                            <Select
                                {...field}
                                options={wordStatus}
                                placeholder="선택"
                                className="h-[44px] w-[250px]"
                                onChange={(v) => field.onChange(v)}
                                value={field.value ?? undefined}
                                allowClear
                                status={error ? 'error' : ''}
                            />
                            {error && <div className="mt-1 text-sm text-red-500">{error.message}</div>}
                        </div>
                    )}
                />
            </FormField>

            {/* 대표 표제어 */}
            <FormField label="대표 표제어">
                <Controller
                    control={control}
                    name="mainTitle"
                    render={({ field }) => (
                        <Radio.Group {...field} options={toOptions(RADIO_ITEMS.mainTitle)} optionType="button" buttonStyle="solid" onChange={(e) => field.onChange(e.target.value)} />
                    )}
                />
            </FormField>

            {/* 표제어들 */}
            <FormField label="국문 표제어" isRequired>
                <Controller
                    control={control}
                    name="koTitle"
                    rules={{
                        required: '국문 표제어를 입력해주세요.',
                    }}
                    render={({ field, fieldState: { error } }) => (
                        <div className="flex w-full flex-col">
                            <AntInput {...field} className="h-[44px]" placeholder="국문 표제어를 입력해주세요." status={error ? 'error' : ''} />
                            {error && <div className="mt-1 text-sm text-red-500">{error.message}</div>}
                        </div>
                    )}
                />
            </FormField>

            <FormField label="한문 표제어" isRequired>
                <Controller
                    control={control}
                    name="hanCharacterTitle"
                    rules={{
                        required: '한문 표제어를 입력해주세요.',
                    }}
                    render={({ field, fieldState: { error } }) => (
                        <div className="flex w-full flex-col">
                            <AntInput {...field} className="h-[44px]" placeholder="한문 표제어를 입력해주세요." status={error ? 'error' : ''} />
                            {error && <div className="mt-1 text-sm text-red-500">{error.message}</div>}
                        </div>
                    )}
                />
            </FormField>

            <FormField label="영문 표제어" isRequired>
                <Controller
                    control={control}
                    name="enTitle"
                    rules={{
                        required: '영문 표제어를 입력해주세요.',
                    }}
                    render={({ field, fieldState: { error } }) => (
                        <div className="flex w-full flex-col">
                            <AntInput {...field} className="h-[44px]" placeholder="영문 표제어를 입력해주세요." status={error ? 'error' : ''} />
                            {error && <div className="mt-1 text-sm text-red-500">{error.message}</div>}
                        </div>
                    )}
                />
            </FormField>

            <FormField label="약어" isRequired>
                <Controller
                    control={control}
                    name="abbreviation"
                    rules={{
                        required: '약어를 입력해주세요.',
                    }}
                    render={({ field, fieldState: { error } }) => (
                        <div className="flex w-full flex-col">
                            <AntInput {...field} className="h-[44px]" placeholder="약어를 입력해주세요." status={error ? 'error' : ''} />
                            {error && <div className="mt-1 text-sm text-red-500">{error.message}</div>}
                        </div>
                    )}
                />
            </FormField>

            <FormField label="동의어" isRequired>
                <Controller
                    control={control}
                    name="synonym"
                    rules={{
                        required: '동의어를 입력해주세요.',
                    }}
                    render={({ field, fieldState: { error } }) => (
                        <div className="flex w-full flex-col">
                            <AntInput {...field} className="h-[44px]" placeholder="동의어를 입력해주세요." status={error ? 'error' : ''} />
                            {error && <div className="mt-1 text-sm text-red-500">{error.message}</div>}
                        </div>
                    )}
                />
            </FormField>

            {/* 분류 */}
            <FormField label="대분류" isFullWidth={false} isRequired>
                <Controller
                    control={control}
                    name="mainCategory"
                    rules={{
                        required: '대분류를 선택해주세요.',
                    }}
                    render={({ field, fieldState: { error } }) => (
                        <div className="flex flex-col">
                            <Select
                                {...field}
                                options={bigCategoryList}
                                placeholder="선택"
                                className="h-[44px] w-[250px]"
                                value={field.value ?? undefined}
                                onChange={(v) => {
                                    if (v !== field.value) setValue('subCategory', undefined);
                                    field.onChange(v);
                                }}
                                allowClear
                                status={error ? 'error' : ''}
                            />
                            {error && <div className="mt-1 text-sm text-red-500">{error.message}</div>}
                        </div>
                    )}
                />
            </FormField>

            <FormField label="소분류" isFullWidth={false}>
                <Controller
                    control={control}
                    name="subCategory"
                    render={({ field }) => (
                        <Select
                            {...field}
                            options={subCategoryList}
                            placeholder="선택"
                            className="h-[44px] w-[250px]"
                            value={field.value ?? undefined}
                            onChange={(v) => field.onChange(v)}
                            allowClear
                        />
                    )}
                />
            </FormField>

            {/* 수식 입력 */}
            <FormField label="수식입력">
                <div className="flex w-full flex-col gap-[10px]">
                    {/*<Controller control={control} name="formula" render={({ field }) => <AntInput.TextArea {...field} placeholder="웹 에디터 영역" autoSize={{ minRows: 4, maxRows: 10 }} />} />*/}
                    <DEXT5Editor id={editorSiteFormulaRef.current} config={config} readOnly={false} onLoaded={() => {}} />
                    <button
                        type="button"
                        className="flex h-11 w-[139px] items-center justify-center gap-[6px] self-end rounded-[5px] border border-[#256EF4] bg-white text-[15px] font-bold text-[#256EF4] focus:outline-none focus:ring-0"
                        onClick={(e) => {
                            e.preventDefault();
                            setIsFormulaCreateModalOpen(true);
                        }}
                    >
                        수식입력
                    </button>
                </div>
            </FormField>

            {/* 첨부파일 */}
            <FormField label="첨부파일">
                <Controller
                    control={control}
                    name="files"
                    render={({ field }) => (
                        <Upload
                            multiple
                            fileList={field.value}
                            beforeUpload={() => false}
                            onChange={({ fileList }) => field.onChange(fileList)}
                            onRemove={(file) => {
                                const newList = (field.value || []).filter((f) => f.uid !== file.uid);
                                field.onChange(newList);
                                return true;
                            }}
                        >
                            <button
                                type="button"
                                className="flex h-11 w-[139px] cursor-pointer items-center justify-center gap-[6px] rounded-[5px] border border-[#256EF4]/20 bg-[#ECF2FE] text-[15px] font-bold text-[#0B50D0] focus:outline-none focus:ring-0"
                            >
                                파일 선택
                            </button>
                        </Upload>
                    )}
                />
            </FormField>

            {/* 비고 */}
            <FormField label="비고">
                <Controller control={control} name="note" render={({ field }) => <AntInput {...field} className="h-[44px]" placeholder="비고 내용을 입력해주세요." />} />
            </FormField>

            {/* 관련어 */}
            <FormField label="관련어">
                <button
                    type="button"
                    className="flex h-11 w-[139px] cursor-pointer items-center justify-center gap-[6px] rounded-[5px] border border-[#256EF4]/20 bg-[#ECF2FE] text-[15px] font-bold text-[#0B50D0] focus:outline-none focus:ring-0"
                    onClick={(e) => {
                        e.preventDefault();
                        setIsRelatedTermModalOpen(true);
                    }}
                >
                    찾아보기
                </button>

                <div className="ml-5 flex flex-wrap items-center gap-2">
                    {watch('relatedTerms')?.map((term) => (
                        <div key={term} className="rounded-[5px] border border-[#CDD1D9] bg-[#F5F6F8] p-[5px_10px] text-[15px] font-medium text-[#8A949E]">
                            {term}
                        </div>
                    ))}
                </div>
            </FormField>

            {/* 날짜/위원 */}
            <FormField label="날짜" isFullWidth={false}>
                <Controller
                    control={control}
                    name="date"
                    render={({ field }) => <DatePicker locale={locale} className="h-[44px] w-[250px]" value={field.value} onChange={(v) => field.onChange(v)} format="YYYY-MM-DD" />}
                />
            </FormField>

            <FormField label="위원" isFullWidth={false}>
                <div className="flex gap-2">
                    <Controller
                        control={control}
                        name="committeeSelect"
                        render={({ field }) => (
                            <Select {...field} options={member} placeholder="선택" className="h-[44px] w-[250px]" value={field.value ?? undefined} onChange={(v) => field.onChange(v)} allowClear />
                        )}
                    />
                    <Controller control={control} name="committeeSearch" render={({ field }) => <AntInput {...field} className="h-[44px]" placeholder="내용을 입력해주세요." />} />
                    <button
                        type="button"
                        className="flex h-11 w-[120px] items-center justify-center gap-[6px] rounded-[5px] bg-[#052561] text-[15px] font-bold text-white focus:outline-none focus:ring-0"
                        onClick={(e) => {
                            e.preventDefault();
                            setIsCommitteeSearchModalOpen(true);
                        }}
                    >
                        검색
                    </button>
                </div>
            </FormField>

            {/* 의견 */}
            <FormField label="의견">
                <Controller control={control} name="opinion" render={({ field }) => <AntInput {...field} className="h-[44px]" placeholder="의견 내용을 입력해주세요." />} />
            </FormField>

            {/* 출처 */}
            <FormField label="출처" isRequired>
                <Controller control={control} name="source" render={({ field }) => <AntInput {...field} placeholder="출처를 입력해주세요." className="mr-[10px] h-[44px] w-[560px]" />} />
                <Controller
                    control={control}
                    name="sourceCategory"
                    render={({ field }) => (
                        <Select
                            {...field}
                            options={sourceCategoryList}
                            placeholder="카테고리 선택"
                            className="h-[44px] w-[200px]"
                            value={field.value ?? undefined}
                            onChange={(v) => field.onChange(v)}
                            allowClear
                        />
                    )}
                />
            </FormField>

            <FormField label="출처 URL" isRequired>
                <Controller control={control} name="sourceUrl" render={({ field }) => <AntInput {...field} className="h-[44px]" placeholder="출처 URL 주소를 입력해주세요." />} />
            </FormField>

            {/* 용어심의 / 구DB용어 */}
            <FormField label="용어심의">
                <Controller control={control} name="termReview" render={({ field }) => <AntInput {...field} className="h-[44px]" placeholder="용어심의를 입력해주세요." />} />
            </FormField>

            <FormField label="구DB용어">
                <Controller control={control} name="oldTerm" render={({ field }) => <AntInput {...field} className="h-[44px]" placeholder="구DB용어를 입력해주세요." />} />
            </FormField>

            {/* 신규 공지 */}
            <FormField label="신규 공지">
                <Controller
                    control={control}
                    name="newNotice"
                    render={({ field }) => <Radio.Group {...field} options={newNoticeRadioOptions} optionType="button" buttonStyle="solid" onChange={(e) => field.onChange(e.target.value)} />}
                />
            </FormField>

            {/* 참고사항 */}
            <FormField label="참고사항" isRequired>
                <Controller control={control} name="notes" render={({ field }) => <AntInput {...field} className="h-[44px]" placeholder="참고사항을 입력해주세요." />} />
            </FormField>

            {/* 변동 구분 */}
            <FormField label="변동 구분">
                <Controller
                    control={control}
                    name="changeType"
                    render={({ field }) => <Radio.Group {...field} options={changeTypeRadioOptions} optionType="button" buttonStyle="solid" onChange={(e) => field.onChange(e.target.value)} />}
                />
            </FormField>

            {/* 하단 버튼 섹션 */}
            <BottomSection state={state} setIsPreviewModalOpen={setIsPreviewModalOpen} />

            {/* ===== 모달들 ===== */}
            {isCommitteeSearchModalOpen && (
                <CommitteeSearchModalContent
                    isOpen={isCommitteeSearchModalOpen}
                    onClose={() => setIsCommitteeSearchModalOpen(false)}
                    setCommittee={(val) => {
                        //@ts-ignore
                        setCommitteeFromModal(val);
                        message.success('위원 검색값이 적용되었습니다.');
                    }}
                />
            )}

            {isFormulaCreateModalOpen && (
                <FormulaCreateModalContent
                    isOpen={isFormulaCreateModalOpen}
                    onClose={() => setIsFormulaCreateModalOpen(false)}
                    setFormula={(val) => {
                        //@ts-ignore
                        setFormulaFromModal(val);
                        message.success('수식이 적용되었습니다.');
                    }}
                />
            )}

            {isRelatedTermModalOpen && (
                <RelatedTermModalContent
                    isOpen={isRelatedTermModalOpen}
                    onClose={() => setIsRelatedTermModalOpen(false)}
                    setRelatedTerms={(vals) => {
                        //@ts-ignore
                        setRelatedTermsFromModal(vals);
                        message.success('관련어가 적용되었습니다.');
                    }}
                />
            )}
            <PreviewModalContent isOpen={isPreviewModalOpen} onClose={() => setIsPreviewModalOpen(false)} />
        </form>
    );
};

export default FormSection;
