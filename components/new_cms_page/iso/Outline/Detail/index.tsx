'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TabSection from './TabSection';
import { TapType } from '..';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import FormField from '@/components/new_cms/common/form/FormField';
import Textarea from '@/components/ui/new-cms/Textarea';
import BottomSection from './BottomSection';
import { useGetOverviewDetails, updateOverview } from '../api';
import { ISO } from '@/constants/routes';
import { useToast } from '@/hooks/use-toast';

const formatDate = (dateString: string | undefined) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return '-';
    return date.toISOString().split('T')[0];
};

const pickDisplayValue = (...values: Array<string | number | null | undefined>) => {
    for (const value of values) {
        if (value === null || value === undefined) continue;
        if (typeof value === 'number' && !Number.isNaN(value)) {
            return String(value);
        }
        if (typeof value === 'string' && value.trim() !== '') {
            return value.trim();
        }
    }
    return '-';
};

const formatTenureRange = (...dates: Array<string | null | undefined>) => {
    const start = formatDate(dates[0] || undefined);
    const end = formatDate(dates[1] || undefined);

    if (start === '-' && end === '-') {
        return '-';
    }

    if (start !== '-' && end !== '-') {
        return `${start} ~ ${end}`;
    }

    return start !== '-' ? start : end;
};

const buildNameWithPosition = (nameValue: string, positionValue: string) => {
    if (nameValue === '-' && positionValue !== '-') {
        return positionValue;
    }
    if (nameValue !== '-' && positionValue !== '-') {
        return `${nameValue} (${positionValue})`;
    }
    return nameValue;
};

const OutlineDetail = () => {
    const params = useParams();
    const searchParams = useSearchParams();
    const id = params?.id as string;
    const router = useRouter();
    const { toast } = useToast();

    // URL에서 tap 파라미터 읽기
    const tapParam = searchParams?.get('tap') || null;
    const initialTap = tapParam === 'ISO' || tapParam === 'IEC' || tapParam === 'JTC1' ? (tapParam as TapType) : 'JTC1';
    const [currentTap, setCurrentTap] = useState<TapType>(initialTap);

    // Tab Type을 cmtType으로 변환하는 함수
    const getCmtType = (tapType: TapType): 'A' | 'B' | 'C' => {
        const cmtTypeMap: Record<TapType, 'A' | 'B' | 'C'> = {
            JTC1: 'A',
            ISO: 'B',
            IEC: 'C',
        };
        return cmtTypeMap[tapType];
    };

    const [content, setContent] = useState<string>('');
    const [isUpdating, setIsUpdating] = useState(false);

    // API 호출 - id는 no 값, cmtType도 함께 전달
    const cmtType = getCmtType(currentTap);
    const validId = id || '';
    const { data, isLoading, isError, error } = useGetOverviewDetails(validId, cmtType);

    useEffect(() => {
        if (isError) {
            const errorMessage = error?.message || '개요 상세 정보를 불러오지 못했습니다.';
            toast({
                title: '조회 실패',
                description: errorMessage,
                variant: 'destructive',
            });
        }
    }, [isError, error, toast]);

    // 데이터가 로드되면 content 업데이트
    useEffect(() => {
        if (data?.overviewContent?.content) {
            setContent(data.overviewContent.content);
        }
    }, [data]);

    // 수정 함수
    const handleUpdate = async () => {
        // 확인 alert
        const confirmed = window.confirm('수정 하시겠습니까?');
        if (!confirmed) return;

        // 내용 검증
        if (!content.trim()) {
            toast({
                title: '입력 오류',
                description: '개요 내용을 입력해주세요.',
                variant: 'destructive',
            });
            return;
        }

        setIsUpdating(true);

        const contentId = data?.overviewContent?.contentId ?? undefined;
        const menuIdFromDetail = data?.overviewContent?.menuId ?? undefined;
        const fallbackMenuId = (() => {
            const numericId = Number(id);
            return Number.isFinite(numericId) ? numericId : undefined;
        })();

        if (!contentId && !menuIdFromDetail && !fallbackMenuId) {
            toast({
                title: '수정 불가',
                description: '식별할 수 있는 개요 정보가 없어 수정할 수 없습니다. 담당자에게 문의해주세요.',
                variant: 'destructive',
            });
            setIsUpdating(false);
            return;
        }

        try {
            // API 호출
            await updateOverview({
                ...(contentId ? { contentId } : {}),
                ...(!contentId && menuIdFromDetail ? { menuId: menuIdFromDetail } : {}),
                ...(!contentId && !menuIdFromDetail && fallbackMenuId ? { menuId: fallbackMenuId } : {}),
                content: content,
                updater: data?.overviewContent?.modifier || undefined,
            });

            toast({
                title: '수정 완료',
                description: '개요가 성공적으로 수정되었습니다.',
            });

            // 목록 페이지로 이동
            setTimeout(() => {
                router.push(ISO.OUTLINE);
            }, 1000);
        } catch (error: any) {
            console.error('수정 실패:', error);
            toast({
                title: '수정 실패',
                description: error.message || '개요 수정 중 오류가 발생했습니다.',
                variant: 'destructive',
            });
        } finally {
            setIsUpdating(false);
        }
    };

    const secretaryList = data?.secretaryList || [];
    const chairList = data?.chairList || [];
    const wgList = data?.wgList || [];

    const SecretarySection = () => (
        <>
            <SubTitle>간사</SubTitle>
            <section className="mt-6 flex flex-col gap-[10px] self-stretch">
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561]">
                        <tr>
                            <th className="w-[180px] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">No</th>
                            <th className="flex-[1_0_0] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">국가</th>
                            <th className="flex-[1_0_0] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">소속</th>
                            <th className="flex-[1_0_0] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">성명</th>
                        </tr>
                    </thead>
                    <tbody>
                        {secretaryList.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="h-20 text-center text-[#6D7882]">
                                    등록된 간사 정보가 없습니다.
                                </td>
                            </tr>
                        ) : (
                            secretaryList.map((item, idx) => {
                                const country = pickDisplayValue(item.COUNTRY_CODE_NAME, item.country);
                                const organization = pickDisplayValue(item.BELONG_CODE_NAME, item.organization);
                                const name = pickDisplayValue(item.USER_NAME, item.name);
                                const position = pickDisplayValue(item.position);
                                const nameWithPosition = buildNameWithPosition(name, position);

                                return (
                                    <tr key={idx}>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{String(idx + 1).padStart(3, '0')}</td>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{country}</td>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{organization}</td>
                                        <td className="py-3 text-center text-[15px]">{nameWithPosition}</td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </section>
        </>
    );

    const ChairSection = () => (
        <>
            <SubTitle>의장</SubTitle>
            <section className="mt-6 flex flex-col gap-[10px] self-stretch">
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561]">
                        <tr>
                            <th className="w-[180px] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">No</th>
                            <th className="flex-[1_0_0] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">국가</th>
                            <th className="flex-[1_0_0] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">소속</th>
                            <th className="flex-[1_0_0] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">성명</th>
                            <th className="flex-[1_0_0] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">임기일</th>
                        </tr>
                    </thead>
                    <tbody>
                        {chairList.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="h-20 text-center text-[#6D7882]">
                                    등록된 의장 정보가 없습니다.
                                </td>
                            </tr>
                        ) : (
                            chairList.map((item, idx) => {
                                const country = pickDisplayValue(item.COUNTRY_CODE_NAME, item.country);
                                const organization = pickDisplayValue(item.BELONG_CODE_NAME, item.organization);
                                const name = pickDisplayValue(item.USER_NAME, item.name);
                                const position = pickDisplayValue(item.position);
                                const nameWithPosition = buildNameWithPosition(name, position);
                                const tenure = formatTenureRange(
                                    item.TENURE_DAY_START || item.tenureDayStart || item.tenureStartDate,
                                    item.TENURE_DAY_END || item.tenureDayEnd || item.tenureEndDate
                                );

                                return (
                                    <tr key={idx}>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{String(idx + 1).padStart(3, '0')}</td>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{country}</td>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{organization}</td>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{nameWithPosition}</td>
                                        <td className="py-3 text-center text-[15px]">{tenure}</td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </section>
        </>
    );

    const WGSection = () => (
        <>
            <SubTitle>WG</SubTitle>
            <section className="mt-6 flex flex-col gap-[10px] self-stretch">
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561]">
                        <tr>
                            <th className="w-[180px] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">No</th>
                            <th className="flex-[1_0_0] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">WG약어</th>
                            <th className="flex-[1_0_0] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">WG국문</th>
                            <th className="flex-[1_0_0] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">WG영문</th>
                            <th className="w-[180px] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">국가</th>
                            <th className="w-[180px] border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">성명</th>
                            <th className="flex-[1_0_0] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561]">임기일</th>
                        </tr>
                    </thead>
                    <tbody>
                        {wgList.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="h-20 text-center text-[#6D7882]">
                                    등록된 WG 정보가 없습니다.
                                </td>
                            </tr>
                        ) : (
                            wgList.map((item, idx) => {
                                const abbr = pickDisplayValue(item.WG_NAME, item.wgName);
                                const nameKor = pickDisplayValue(item.WG_NAME_KOR, item.wgNameKor);
                                const nameEng = pickDisplayValue(item.WG_NAME_ENG, item.wgNameEng, item.wgDesc);
                                const country = pickDisplayValue(item.COUNTRY_CODE_NAME, item.country);
                                const leader = pickDisplayValue(item.USER_NAME, item.name);
                                const tenure = formatTenureRange(
                                    item.TENURE_DAY_START || item.tenureDayStart,
                                    item.TENURE_DAY_END || item.tenureDayEnd
                                );

                                return (
                                    <tr key={idx}>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{String(idx + 1).padStart(3, '0')}</td>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{abbr}</td>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{nameKor}</td>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{nameEng}</td>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{country}</td>
                                        <td className="border-r border-[#E6E8EA] py-3 text-center text-[15px]">{leader}</td>
                                        <td className="py-3 text-center text-[15px]">{tenure}</td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </section>
        </>
    );

    if (isLoading) {
        return (
            <>
                <Title>개요 관리</Title>
                <div className="mt-10 flex items-center justify-center">
                    <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#0B50D0] border-t-transparent"></div>
                </div>
            </>
        );
    }

    // 에러가 발생해도 화면은 그대로 표시하고 데이터는 빈 값으로 처리
    // 리다이렉트하지 않음

    return (
        <>
            <Title>개요 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />

            <section>
                <SubTitle>등록/수정정보</SubTitle>
                <div className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField label="등록자" isFullWidth={false} labelColor="bg-[#ECF2FE]">
                        {data?.overviewContent?.registrant || '-'}
                    </FormField>
                    <FormField label="등록일" isFullWidth={false} labelColor="bg-[#ECF2FE]">
                        {formatDate(data?.overviewContent?.registrationDate)}
                    </FormField>
                    <FormField label="수정자" isFullWidth={false} labelColor="bg-[#ECF2FE]">
                        {data?.overviewContent?.modifier || '-'}
                    </FormField>
                    <FormField label="수정일" isFullWidth={false} labelColor="bg-[#ECF2FE]">
                        {formatDate(data?.overviewContent?.lastModifiedDate)}
                    </FormField>
                </div>
            </section>

            <section>
                <SubTitle>개요내용</SubTitle>
                <Textarea
                    name="content"
                    placeholder="개요 내용을 입력하세요."
                    className="my-[10px] h-[708px]"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
            </section>

            <SecretarySection />
            <ChairSection />
            <WGSection />
            <BottomSection onUpdate={handleUpdate} isUpdating={isUpdating} />
        </>
    );
};

export default OutlineDetail;
