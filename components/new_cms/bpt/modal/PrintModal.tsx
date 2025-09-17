'use client';

import TableTitle from '@/components/new_cms/bpt/table/tableA/TableTitle';
import Content from '@/components/new_cms/bpt/table/tableC/Content';
import Label from '@/components/new_cms/bpt/table/tableC/Label';
import PriceContent from '@/components/new_cms/bpt/table/tableC/PriceContent';
import TitleCell from '@/components/new_cms/bpt/table/tableC/TitleCell';
import Checkbox from '@/components/new_cms/common/form/Checkbox';
import FileDownload from '@/components/new_cms/common/form/FileDownload';
import GrayLabel from '@/components/new_cms/common/form/GrayLabel';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import './PrintModal.css';

type DataType = {
    rawData: any;
    onClose: () => void;
};

export default function PrintModal({ rawData, onClose }: DataType) {
    const [attachFile, setAttachFile] = useState<any>();

    useEffect(() => {
        if (rawData?.bizLicUrl) makeFileToBlob(rawData.bizLicUrl);
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [rawData, onClose]);

    const makeFileToBlob = async (url: string) => {
        const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}${url}`.replace('/api-admin/v1', '');
        const response = await axios.get(apiUrl, {
            responseType: 'blob',
            headers: { 'Content-Type': 'application/json' },
            withCredentials: true,
        });
        setAttachFile(response as any);
    };

    const PADDING_MM = 8;
    const SAFETY_MM = 12; // 필요시 10~12 사이에서 조절
    const EPSILON_PX = 2;
    const EXTRA_RESERVE_PX = 12; // 라운딩 여유 (10~16 사이 권장)

    const mmToPx = (mm: number) => {
        const probe = document.createElement('div');
        probe.style.height = '1mm';
        document.body.appendChild(probe);
        const pxPerMm = probe.getBoundingClientRect().height || 3.78;
        document.body.removeChild(probe);
        return mm * pxPerMm;
    };

    // ▶ 한 장에 "무조건" 들어가도록 미세 축소(fine tune)
    const fitToA4 = (page: HTMLElement, inner: HTMLElement) => {
        // 초기화
        page.style.zoom = '1';
        page.style.setProperty('--zoom', '1');
        inner.style.transform = '';
        inner.style.width = '100%';

        const usableHeightMm = 297 - PADDING_MM * 2 - SAFETY_MM;
        const maxH = mmToPx(usableHeightMm) - EPSILON_PX - EXTRA_RESERVE_PX;

        // 1차 배율
        const h0 = inner.scrollHeight; // 논리 높이
        let scale = Math.min(1, maxH / h0);

        const apply = (s: number) => {
            page.style.zoom = String(s); // 레이아웃에 반영
            page.style.setProperty('--zoom', String(s)); // CSS 역보정에 사용 (이미 적용 중)
        };

        apply(scale);

        // 2차 미세 보정: 0.2%씩 줄이며 들어갈 때까지
        // (최대 40회 ≈ 약 8%까지; 보통 2~6회 내로 끝납니다)
        for (let i = 0; i < 40; i++) {
            const estimated = inner.scrollHeight * scale; // 보수적 추정
            if (estimated <= maxH) break;
            scale *= 0.998; // -0.2%
            apply(scale);
        }
    };

    const handlePrint = () => {
        const page = document.getElementById('print') as HTMLElement | null;
        const inner = document.getElementById('print-inner') as HTMLElement | null;
        if (!page || !inner) return;

        const placeholder = document.createElement('div');
        placeholder.id = '__print_placeholder__';
        page.parentNode?.insertBefore(placeholder, page);
        document.body.appendChild(page);

        const prev = {
            width: page.style.width,
            minHeight: page.style.minHeight,
            padding: page.style.padding,
            boxSizing: page.style.boxSizing,
            zoom: page.style.zoom,
            zoomVar: page.style.getPropertyValue('--zoom'),
        };

        // 인쇄 레이아웃 강제
        page.style.width = '210mm';
        page.style.minHeight = '297mm';
        page.style.padding = `${PADDING_MM}mm`;
        page.style.boxSizing = 'border-box';

        // ✅ zoom + 역보정
        fitToA4(page, inner);

        const cleanup = () => {
            page.style.zoom = prev.zoom;
            page.style.setProperty('--zoom', prev.zoomVar || '');
            inner.style.transform = '';
            inner.style.width = '';
            page.style.width = prev.width;
            page.style.minHeight = prev.minHeight;
            page.style.padding = prev.padding;
            page.style.boxSizing = prev.boxSizing;

            placeholder.parentNode?.insertBefore(page, placeholder);
            placeholder.remove();
            window.removeEventListener('afterprint', cleanup);
        };

        window.addEventListener('afterprint', cleanup);
        window.print();
        setTimeout(() => {
            if (document.getElementById('__print_placeholder__')) cleanup();
        }, 1200);
    };

    return (
        <>
            <div id="print" className="bg-white print:p-0 print:shadow-none">
                <div id="print-inner">
                    <div className="border-t border-[#1e2124]">
                        {/* 회사 정보 섹션 */}
                        <div className="grid grid-cols-[210px_404px_1fr] border-b">
                            <TitleCell title="회사(단체명)" />
                            <div className="flex grow flex-col justify-center gap-[10px] border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                                <div className="flex items-center gap-[10px] self-stretch border-b border-[#e6e8ea] pb-2.5">
                                    <div className="flex h-[44px] items-center gap-[10px]">
                                        <Label text="한글" />
                                        <Content text={rawData.korName} />
                                    </div>
                                </div>
                                <div className="flex items-center gap-[10px] self-stretch">
                                    <div className="flex h-[44px] items-center gap-[10px]">
                                        <Label text="영문" />
                                        <Content text={rawData.engName} />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="grid grid-cols-[210px_1fr] border-b border-[#cdd1d0]">
                                    <TitleCell title="사업자 번호" />
                                    <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                        <Content text={rawData.companyNo} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-[210px_1fr]">
                                    <TitleCell title="법인번호" />
                                    <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                        <Content text="000-00-0000" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 주소 섹션 */}
                        <div className="grid grid-cols-[210px_1fr] border-b">
                            <TitleCell title="주소" />
                            <div className="flex grow flex-col justify-center border-[#cdd1d0] bg-white px-6 py-2.5">
                                <div className="flex items-center gap-[10px] self-stretch border-b border-[#e6e8ea] pb-2.5">
                                    <div className="flex h-[44px] items-center gap-[10px]">
                                        <Label text="우편번호" />
                                        <Content text={rawData.zipCode} />
                                    </div>
                                </div>
                                <div className="flex items-center gap-[10px] self-stretch border-b border-[#e6e8ea] pb-2.5">
                                    <div className="flex h-[44px] items-center gap-[10px]">
                                        <Label text="한글" />
                                        <Content text={rawData.addrKor} />
                                    </div>
                                </div>
                                <div className="flex items-center gap-[10px] self-stretch pb-2.5">
                                    <div className="flex h-[44px] items-center gap-[10px]">
                                        <Label text="영문" />
                                        <Content text={rawData.addrEng} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 연락처 섹션 */}
                        <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                            <TitleCell title="전화번호" />
                            <div className="flex h-16 grow items-center border-[#cdd1d0] bg-white px-6 py-2.5">
                                <Content text={rawData.telNo} />
                            </div>
                            <TitleCell title="홈페이지" />
                            <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                <Content text={rawData.homepage} />
                            </div>
                        </div>

                        <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                            <TitleCell title="대표자명" />
                            <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                <Content text={rawData.repName} />
                            </div>
                            <TitleCell title="직위" />
                            <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                <Content text={rawData.repPosition} />
                            </div>
                        </div>

                        {/* 등록 및 비용 섹션 */}
                        <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                            <TitleCell title="설립년월일" />
                            <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                <Content text={rawData.establishedDate} />
                            </div>
                            <TitleCell title="자본금" />
                            <div className="flex h-16 grow items-center justify-end bg-white px-6 py-2.5">
                                <PriceContent price={rawData.capital.toLocaleString()} unit=" 백만원" />
                            </div>
                        </div>

                        <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                            <TitleCell title="연간매출액(전전년도)" />
                            <div className="flex h-16 grow items-center justify-end bg-white px-6 py-2.5">
                                <PriceContent price={rawData.salesPrev.toLocaleString()} unit=" 백만원" />
                            </div>
                            <TitleCell title="예산액(금년도)" />
                            <div className="flex h-16 grow items-center justify-end bg-white px-6 py-2.5">
                                <PriceContent price={rawData.budgetCur.toLocaleString()} unit=" 백만원" />
                            </div>
                        </div>

                        <div className="grid grid-cols-[210px_1fr] border-b">
                            <TitleCell title="종업원수" />
                            <div className="flex h-16 grow items-center justify-end bg-white px-6 py-2.5">
                                <PriceContent price={rawData.empCount.toLocaleString()} unit=" 명" />
                            </div>
                        </div>

                        {/* 체크박스 섹션 */}
                        <div className="grid grid-cols-[210px_1fr] border-b">
                            <TitleCell title={`가입동기\n(표준화 활동계획)`} />
                            <div className="flex grow flex-col justify-center gap-6 border-solid border-[#cdd1d0] bg-white px-2.5 py-5">
                                <div className="flex items-center gap-9">
                                    <Checkbox disabled label="표준화자문/구현지원/멘토링" isChecked={rawData.joinMotivations.find((i: string) => i === '표준화자문/구현지원/멘토링')} />
                                    <Checkbox disabled label="정부사업 프로젝트" isChecked={rawData.joinMotivations.find((i: string) => i === '정부사업 프로젝트')} />
                                    <Checkbox disabled label="위원회이슈 수동참여" isChecked={rawData.joinMotivations.find((i: string) => i === '위원회이슈 수동참여')} />
                                </div>

                                <div className="flex items-center gap-9">
                                    <Checkbox
                                        disabled
                                        label="당사 개발 표준제안(에디터)/포럼표준"
                                        isChecked={rawData.joinMotivations.find((i: string) => i === '당사 개발 표준제안(에디터)/포럼표준')}
                                    />
                                    <Checkbox disabled label="3GPP/oneM2M 참여" isChecked={rawData.joinMotivations.find((i: string) => i === '3GPP/oneM2M 참여')} />
                                    <Checkbox disabled label="시험인증 혜택" isChecked={rawData.joinMotivations.find((i: string) => i === '시험인증 혜택')} />
                                </div>

                                <div className="flex items-center gap-9">
                                    <Checkbox disabled label="지인 소개" isChecked={rawData.joinMotivations.find((i: string) => i === '지인 소개')} />
                                    <Checkbox disabled label="표준화 동향 파악" isChecked={rawData.joinMotivations.find((i: string) => i === '표준화 동향 파악')} />
                                    <Checkbox disabled label="특허 관련" isChecked={rawData.joinMotivations.find((i: string) => i === '특허 관련')} />
                                    <Checkbox
                                        disabled
                                        label="의장단 역할/포럼 사무국 간사역할 수행"
                                        isChecked={rawData.joinMotivations.find((i: string) => i === '의장단 역할/포럼 사무국 간사역할 수행')}
                                    />
                                </div>

                                <div className="flex items-center gap-3">
                                    <Checkbox disabled label="기타" isChecked={rawData.joinMotivations.find((i: string) => i === '기타')} />
                                    {rawData.joinMotivationDetail && <span>{rawData.joinMotivationDetail}</span>}
                                </div>
                            </div>
                        </div>

                        {/* 주요사업 섹션 */}
                        <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                            <TitleCell title="주종사업" />
                            <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                <Content text={rawData.mainBusiness} />
                            </div>
                            <TitleCell title="관심PG 및 관심분야" />
                            <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                <Content text={rawData.interestField} />
                            </div>
                        </div>

                        <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                            <TitleCell title="사업참가구분" />
                            <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                <Content text={rawData.participationType} />
                            </div>
                        </div>

                        <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                            <TitleCell title="국제협력프로그램" />
                            <div className="flex items-center gap-4 p-4">
                                <Checkbox disabled label="미참가" isChecked={rawData.intlCoopProgram === '미참가'} />
                                <Checkbox disabled label="oneM2M" isChecked={rawData.intlCoopProgram === 'oneM2M'} />
                                <Checkbox disabled label="3GPP" isChecked={rawData.intlCoopProgram === '3GPP'} />
                            </div>
                        </div>

                        {/* 정보통신표준화위원 섹션 */}
                        <div className="grid grid-cols-[210px_1fr] border-b">
                            <TitleCell title="정보통신표준화위원 위원" />
                            <div className="p-4">
                                <div>
                                    <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="성명" />
                                            <Content text={rawData.committeeMemberName} />
                                        </div>
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="부서" />
                                            <Content text={rawData.committeeMemberDept} />
                                        </div>
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="직위" />
                                            <Content text={rawData.committeeMemberPosition} />
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="전화번호" />
                                            <Content text={rawData.committeeMemberTel} />
                                        </div>
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="E-mail" />
                                            <Content text={rawData.committeeMemberEmail} />
                                        </div>
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="FAX" />
                                            <Content text="txt" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 연락실무자 */}
                        <div className="print-avoid grid grid-cols-[210px_1fr] border-b">
                            <TitleCell title="연락실무자" />
                            <div className="p-4">
                                <div>
                                    <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="성명" />
                                            <Content text={rawData.contactName} />
                                        </div>
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="부서" />
                                            <Content text={rawData.contactDept} />
                                        </div>
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="직위" />
                                            <Content text={rawData.contactPosition} />
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="전화번호" />
                                            <Content text={rawData.contactTel} />
                                        </div>
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="E-mail" />
                                            <Content text={rawData.contactEmail} />
                                        </div>
                                        <div className="flex grow items-center gap-[10px]">
                                            <GrayLabel text="FAX" />
                                            <Content text="txt" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* TTA 내부담당자 */}
                        <div className="print-avoid grid grid-cols-[210px_1fr] border-b">
                            <TitleCell title="TTA 내부추천자" />
                            <div className="p-4">
                                <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px]">
                                    <div className="flex grow items-center gap-[10px]">
                                        <GrayLabel text="성명" />
                                        <Content text={rawData.recommenderName} />
                                    </div>
                                    <div className="flex grow items-center gap-[10px]">
                                        <GrayLabel text="부서" />
                                        <Content text={rawData.recommenderDept} />
                                    </div>
                                    <div className="flex grow items-center gap-[10px]">
                                        <GrayLabel text="직위" />
                                        <Content text={rawData.recommenderPosition} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 세금계산서 발행정보 */}
                        <div className="print-avoid grid grid-cols-[210px_1fr] border-b">
                            <TitleCell title="세금계산서 발행정보" />
                            <div className="p-4">
                                <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                    <div className="flex grow items-center gap-[10px]">
                                        <GrayLabel text="업종" />
                                        <Content text="txt" />
                                    </div>
                                    <div className="flex grow items-center gap-[10px]">
                                        <GrayLabel text="업태" />
                                        <Content text="txt" />
                                    </div>
                                    <div className="flex grow items-center gap-[10px]">
                                        <GrayLabel text="성명" />
                                        <Content text={rawData.taxManagerName} />
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <div className="flex items-center gap-[10px] pr-[16px]">
                                        <GrayLabel text="사업자등록증" width="w-[126px]" />
                                        {attachFile && (
                                            // @ts-ignore
                                            <FileDownload
                                                name="첨부파일.jpg"
                                                file={
                                                    new File([attachFile.data], rawData.bizLicName, {
                                                        type: attachFile.headers['content-type'],
                                                    })
                                                }
                                            />
                                        )}
                                    </div>
                                    <div className="flex grow items-center gap-[10px] pr-[24px]">
                                        <GrayLabel text="전화번호" />
                                        <Content text={rawData.taxManagerTel} />
                                    </div>
                                    <div className="flex grow items-center gap-[10px]">
                                        <GrayLabel text="E-mail" />
                                        <Content text="txt" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 업체 배정 부담금 */}
                    <TableTitle title="업체 배정 부담금" />
                    <div className="print-avoid">
                        <div className="border-t border-[#1e2124]">
                            <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                                <TitleCell title="업체 축약명" />
                                <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white p-2.5">
                                    <Content text={rawData.korName} />
                                </div>
                                <TitleCell title="업태구분" />
                                <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white p-2.5">
                                    <Content text={rawData.participationType} />
                                </div>
                            </div>

                            <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                                <TitleCell title="분담금액" />
                                <div className="flex items-center justify-end p-2.5">
                                    <PriceContent price={0} unit="천원" />
                                </div>
                                <TitleCell title="출연금액" />
                                <div className="flex items-center justify-end p-2.5">
                                    <PriceContent price={0} unit="천원" />
                                </div>
                            </div>

                            <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                                <TitleCell title="납입액" />
                                <div className="flex items-center justify-end p-2.5">
                                    <PriceContent price={0} unit="천원" />
                                </div>
                                <TitleCell title="구좌수" />
                                <div className="flex items-center justify-end p-2.5">
                                    <PriceContent price={0} unit="구좌" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 회사명/신청인 */}
                    <div className="print-avoid mt-[24px] flex justify-end">
                        <div className="flex flex-col ">
                            <p className="flex items-center gap-5">
                                <span className="text-[15px] font-semibold text-[#131416]">회사명</span>
                                <span className="text-[15px] font-normal text-[#1e2124]">(주)테스트 컴퍼니</span>
                            </p>
                            <p className="flex items-center gap-5">
                                <span className="text-[15px] font-semibold text-[#131416]">신청인</span>
                                <span className="text-[15px] font-normal leading-[10%] text-[#1e2124]">홍 길 동</span>
                            </p>
                        </div>
                    </div>

                    {/* 날짜/로고 */}
                    <div className="print-avoid mt-[24px] flex flex-col items-center">
                        <div className="mt-[20px] flex justify-center gap-5 self-stretch">
                            <p className="text-[15px] font-medium text-[#1e2124]">
                                <span>{dayjs().year()}</span>년
                            </p>
                            <p className="text-[15px] font-medium text-[#1e2124]">
                                <span>{String(dayjs().month()).padStart(2, '0')}</span>월
                            </p>
                            <p className="text-[15px] font-medium text-[#1e2124]">
                                <span>{String(dayjs().date()).padStart(2, '0')}</span>일
                            </p>
                        </div>

                        <div className="print-avoid mt-[14px] flex items-center gap-[10px]">
                            <img src="/cms/assets/images/tta-logo.png" alt="tta-logo" />
                            <p className="text-[15px] font-semibold text-[#1e2124]">귀하</p>
                        </div>
                    </div>

                    <div className="print-avoid invisible mt-[24px] flex flex-col items-center">
                        <div className="mt-[20px] flex justify-center gap-5 self-stretch">
                            <p className="text-[15px] font-medium text-[#1e2124]">
                                <span>2025</span>년
                            </p>
                            <p className="text-[15px] font-medium text-[#1e2124]">
                                <span>04</span>월
                            </p>
                            <p className="text-[15px] font-medium text-[#1e2124]">
                                <span>30</span>일
                            </p>
                        </div>

                        <div className="print-avoid mt-[14px] flex items-center gap-[10px]">
                            <img src="/cms/assets/images/tta-logo.png" alt="tta-logo" />
                            <p className="text-[15px] font-semibold text-[#1e2124]">귀하</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 인쇄 버튼(화면 전용) */}
            <div className="absolute bottom-6 right-6 z-[1000] print:hidden">
                <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={handlePrint}>
                    인쇄
                </Button>
            </div>
        </>
    );
}
