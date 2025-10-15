'use client';

import LoadingDialog from '@/components/common/form/Loading';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useEffect, useMemo } from 'react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    compareTermNumber: string[];
}

type ApiResult = {
    wordSeq: string;
    wordStatusCd?: number;
    wordStatusCdNm?: string;
    korSubject?: string | null;
    engSubject?: string | null;
    chnSubject?: string | null;
    shtSubject?: string | null;
    chSubject?: 'K' | 'E' | 'C' | string;
    divBigCd?: number;
    divSmlCd?: number;
    contents?: string | null;
    remark?: string | null;
    setDate?: string | null;
    memberCd?: number;
    memberNm?: string | null;
    sameWord?: string | null;
    readCnt?: number;
    isFinish?: 'Y' | 'N';
    fnlKorSubject?: string | null;
    fnlEngSubject?: string | null;
    inputOrd?: number;
    upWordSeq?: string;
    isDel?: 'Y' | 'N';
    regDate?: string | null;
    regNm?: string | null;
    item1?: string | null;
    item2?: string | null;
    item3?: string | null;
    item4?: string | null;
    item5?: string | null;
    divBigCdNm?: string | null;
    divSmlCdNm?: string | null;
    memberCdNm?: string | null;
    isComplete?: boolean;
    relatedWords?: Array<any>;
    attachFiles?: Array<{ fileName?: string; url?: string; fileSize?: number }>;
    reviews?: Array<any>;
};

const keyMappingData = {
    termNumber: '용어번호',
    state: '상태',
    lemmaChoice: '표제어 선택',
    koTitle: '국문 표제어',
    enTitle: '영문 표제어',
    hanCharacterTitle: '한문 표제어',
    abbreviation: '약어',
    synonym: '동의어',
    mainCategory: '대분류',
    subCategory: '소분류',
    content: '내용',
    image: '이미지',
    file: '첨부파일',
    remarks: '비고',
    relatedTerms: '관련어',
    date: '날짜',
    committee: '위원',
    registrationDate: '등록일',
} as const;

type DisplayModel = {
    [K in keyof typeof keyMappingData]: string | number | null | undefined | Array<{ fileName?: string; url?: string; fileSize?: number }>;
};

const lemmaMap: Record<string, string> = { K: '국문', E: '영문', C: '한문' };

function toDisplay(r?: ApiResult | null): DisplayModel {
    const lemma = r?.chSubject ? lemmaMap[r.chSubject] ?? r.chSubject : '';
    const ko = r?.fnlKorSubject ?? r?.korSubject ?? '';
    const en = r?.fnlEngSubject ?? r?.engSubject ?? '';
    const han = r?.chnSubject ?? '';
    const abbr = r?.shtSubject ?? '';
    const synonym = r?.sameWord ?? '';
    const big = r?.divBigCdNm ?? '';
    const sml = r?.divSmlCdNm ?? '';
    const state = r?.wordStatusCdNm ?? (r?.wordStatusCd != null ? String(r.wordStatusCd) : '');
    const related =
        Array.isArray(r?.relatedWords) && r!.relatedWords!.length > 0
            ? r!
                  .relatedWords!.map((w: any) => {
                      const nm = w?.fnlKorSubject ?? w?.korSubject ?? w?.name ?? '';
                      const seq = w?.wordSeq ?? '';
                      return nm ? (seq ? `${nm}(${seq})` : nm) : '';
                  })
                  .filter(Boolean)
                  .join(', ')
            : '';
    const files = Array.isArray(r?.attachFiles) ? r!.attachFiles! : [];
    const regDt = r?.regDate ? dayjs(r.regDate).format('YYYY-MM-DD HH:mm') : '';

    return {
        termNumber: r?.wordSeq ?? '',
        state,
        lemmaChoice: lemma,
        koTitle: ko,
        enTitle: en,
        hanCharacterTitle: han,
        abbreviation: abbr,
        synonym,
        mainCategory: big,
        subCategory: sml,
        content: r?.contents ?? '',
        image: '', // 서버 이미지가 contents에 <img>로 포함되는 형태라 별도 키는 공란 처리
        file: files,
        remarks: r?.remark ?? '',
        relatedTerms: related,
        date: r?.setDate ?? '',
        committee: `${r?.memberNm ?? ''}${r?.memberCdNm ? ` / ${r.memberCdNm}` : ''}`,
        registrationDate: regDt,
    };
}

function isDifferent(a: any, b: any): boolean {
    if (Array.isArray(a) || Array.isArray(b)) {
        try {
            return JSON.stringify(a ?? null) !== JSON.stringify(b ?? null);
        } catch {
            return true;
        }
    }
    return String(a ?? '') !== String(b ?? '');
}

const TermComparisonModalContent = ({ isOpen, onClose, compareTermNumber }: Props) => {
    // ESC 닫기
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [onClose]);

    const enabled = compareTermNumber.length === 2;

    const { data: firstData, isLoading: firstLoading } = useQuery({
        queryKey: ['termInfo', compareTermNumber[0]],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/koreanHeadword/details`, { params: { wordSeq: compareTermNumber[0] } });
            return data.result as ApiResult;
        },
        enabled,
    });

    const { data: secondData, isLoading: secondLoading } = useQuery({
        queryKey: ['termInfo', compareTermNumber[1]],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/koreanHeadword/details`, { params: { wordSeq: compareTermNumber[1] } });
            return data.result as ApiResult;
        },
        enabled,
    });

    const firstModel = useMemo(() => toDisplay(firstData), [firstData]);
    const secondModel = useMemo(() => toDisplay(secondData), [secondData]);

    if (!enabled) return null;
    if (firstLoading || secondLoading) return <LoadingDialog isLoading />;

    return (
        <ModalLayout title="용어 비교" isOpen={isOpen} onClose={onClose}>
            <div className="text-[15px]">
                <div className="mt-4 border-t border-[#052561]" />
                <section className="flex max-h-[calc(100vh-200px)] w-[1580px] flex-wrap overflow-y-auto">
                    {(Object.keys(keyMappingData) as Array<keyof typeof keyMappingData>).map((key) => {
                        // 파일(첨부) 특별 처리
                        if (key === 'file') {
                            const a = (firstModel.file as DisplayModel['file']) || [];
                            const b = (secondModel.file as DisplayModel['file']) || [];
                            const diffA = isDifferent(a, b);
                            const diffB = diffA; // 양쪽 다 하이라이트

                            return (
                                <div className="flex w-[1580px] border-b border-[#CDD1D0] *:whitespace-pre-line *:px-6 *:py-[10px]" key={key}>
                                    <h3 className="w-[180px] place-content-center bg-[#ECF2FE] font-semibold text-[#052561]">{keyMappingData[key]}</h3>

                                    <div className={`flex-[1_1_0] space-y-1 ${diffA ? 'bg-yellow-50' : ''}`}>
                                        {Array.isArray(a) && a.length > 0 ? (
                                            a.map((f, i) => (
                                                <div key={`${f.url ?? f.fileName}-${i}`} className="truncate">
                                                    {f.url ? (
                                                        <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline">
                                                            {f.fileName ?? f.url}
                                                        </a>
                                                    ) : (
                                                        <span>{f.fileName ?? '-'}</span>
                                                    )}
                                                    {typeof f.fileSize === 'number' && <span className="ml-2 text-sm text-gray-500">({Math.round(f.fileSize / 1024)} KB)</span>}
                                                </div>
                                            ))
                                        ) : (
                                            <span className="text-gray-400">-</span>
                                        )}
                                    </div>

                                    <div className={`flex-[1_1_0] space-y-1 ${diffB ? 'bg-yellow-50' : ''}`}>
                                        {Array.isArray(b) && b.length > 0 ? (
                                            b.map((f, i) => (
                                                <div key={`${f.url ?? f.fileName}-${i}`} className="truncate">
                                                    {f.url ? (
                                                        <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline">
                                                            {f.fileName ?? f.url}
                                                        </a>
                                                    ) : (
                                                        <span>{f.fileName ?? '-'}</span>
                                                    )}
                                                    {typeof f.fileSize === 'number' && <span className="ml-2 text-sm text-gray-500">({Math.round(f.fileSize / 1024)} KB)</span>}
                                                </div>
                                            ))
                                        ) : (
                                            <span className="text-gray-400">-</span>
                                        )}
                                    </div>
                                </div>
                            );
                        }

                        // 내용(HTML) 특별 처리
                        if (key === 'content') {
                            const a = String(firstModel.content ?? '');
                            const b = String(secondModel.content ?? '');
                            const diffA = isDifferent(a, b);
                            const diffB = diffA;

                            return (
                                <div className="flex w-[1580px] border-b border-[#CDD1D0] *:px-6 *:py-[10px]" key={key}>
                                    <h3 className="w-[180px] place-content-center bg-[#ECF2FE] font-semibold text-[#052561]">{keyMappingData[key]}</h3>
                                    <div className={`prose max-w-none flex-[1_1_0] ${diffA ? 'bg-yellow-50' : ''}`} dangerouslySetInnerHTML={{ __html: a }} />
                                    <div className={`prose max-w-none flex-[1_1_0] ${diffB ? 'bg-yellow-50' : ''}`} dangerouslySetInnerHTML={{ __html: b }} />
                                </div>
                            );
                        }

                        // 기본 문자열 비교
                        const a = firstModel[key] as string | number | null | undefined;
                        const b = secondModel[key] as string | number | null | undefined;
                        const diffA = isDifferent(a, b);
                        const diffB = diffA;

                        return (
                            <div className="flex w-[1580px] border-b border-[#CDD1D0] *:whitespace-pre-line *:px-6 *:py-[10px]" key={key}>
                                <h3 className="w-[180px] place-content-center bg-[#ECF2FE] font-semibold text-[#052561]">{keyMappingData[key]}</h3>
                                {/* 비교 대상 첫번째 용어 */}
                                <p className={`flex-[1_1_0] text-ellipsis font-medium ${diffA ? 'bg-yellow-50' : ''}`}>{String(a ?? '') || <span className="text-gray-400">-</span>}</p>
                                {/* 비교 대상 두번째 용어 */}
                                <p className={`flex-[1_1_0] text-ellipsis font-medium ${diffB ? 'bg-yellow-50' : ''}`}>{String(b ?? '') || <span className="text-gray-400">-</span>}</p>
                            </div>
                        );
                    })}
                </section>
            </div>
        </ModalLayout>
    );
};

export default TermComparisonModalContent;
