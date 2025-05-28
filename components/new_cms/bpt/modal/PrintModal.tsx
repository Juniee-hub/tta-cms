'use client';

import { useState } from 'react';
import React from 'react';
import { useRouter } from 'next/navigation';
import TableTitle from '@/components/new_cms/bpt/table/tableA/TableTitle';
import TitleCell from '@/components/new_cms/bpt/table/tableC/TitleCell';
import TitleCellD from '@/components/new_cms/bpt/table/tableD/TitleCellD';
import Input from '@/components/new_cms/common/form/Input';
import FileDownload from '@/components/new_cms/common/form/FileDownload';
import Checkbox from '@/components/new_cms/common/form/Checkbox';
import Dropdown from '@/components/new_cms/common/form/Dropdown';
import GrayLabel from '@/components/new_cms/common/form/GrayLabel';
import Modal from '@/components/new_cms/bpt/modal';
import Label from '@/components/new_cms/bpt/table/tableC/Label';
import Content from '@/components/new_cms/bpt/table/tableC/Content';
import PriceContent from '@/components/new_cms/bpt/table/tableC/PriceContent';
import Button from '@/components/ui/new-cms/Button';

export default function PrintModal() {
    return (
        <div id="print">
            <TableTitle title="사업참가자신청서"></TableTitle>
            <div className="border-t border-[#1e2124]">
                {/* 회사 정보 섹션 */}
                <div className="grid grid-cols-[210px_1fr_1fr] border-b">
                    <TitleCell title="회사(단체명)" />
                    <div className="flex grow flex-col justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <div className="flex items-center gap-2.5 self-stretch border-b border-[#e6e8ea] pb-2.5">
                            <div className="flex h-[44px] items-center gap-2.5">
                                <Label text="한글" />
                                <Content text="‘회사(단체)명’" />
                            </div>
                        </div>
                        <div className="flex items-center gap-2.5 self-stretch">
                            <div className="flex h-[44px] items-center gap-2.5">
                                <Label text="영문" />
                                <Content text="‘회사(단체)명’" />
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="grid grid-cols-[210px_1fr]">
                            <TitleCell title="사업자 번호" />
                            <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                <Content text="000-00-0000" />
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
                        <div className="flex items-center gap-2.5 self-stretch border-b border-[#e6e8ea] pb-2.5">
                            <div className="flex h-[44px] items-center gap-2.5">
                                <Label text="우편번호" />

                                <Content text="00000" />
                            </div>
                        </div>
                        <div className="flex items-center gap-2.5 self-stretch border-b border-[#e6e8ea] pb-2.5">
                            <div className="flex h-[44px] items-center gap-2.5">
                                <Label text="한글" />
                                <Content text="한글주소명" />
                            </div>
                        </div>
                        <div className="flex items-center gap-2.5 self-stretch pb-2.5">
                            <div className="flex h-[44px] items-center gap-2.5">
                                <Label text="영문" />
                                <Content text="영문주소명" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 연락처 섹션 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="전화번호" />
                    <div className="flex h-16 grow items-center border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text="000-000-0000" />
                    </div>
                    <TitleCell title="홈페이지" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text="url" />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="대표자명" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text="대표자명" />
                    </div>
                    <TitleCell title="직위" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text="직위" />
                    </div>
                </div>

                {/* 등록 및 비용 섹션 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="설립년월일" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text="YYYY-MM-DD" />
                    </div>
                    <TitleCell
                        title="자본금
                    "
                    />
                    <div className="flex h-16 grow items-center justify-end  bg-white px-6 py-2.5">
                        <PriceContent price={0} unit=" 백만원" />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="연간매출액(전전년도)" />
                    <div className="flex h-16 grow items-center justify-end  bg-white px-6 py-2.5">
                        <PriceContent price={0} unit=" 백만원" />
                    </div>
                    <TitleCell title="예산액(금년도)" />
                    <div className="flex h-16 grow items-center justify-end  bg-white px-6 py-2.5">
                        <PriceContent price={0} unit=" 백만원" />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="종업원수" />
                    <div className="flex h-16 grow items-center justify-end  bg-white px-6 py-2.5">
                        <PriceContent price={0} unit=" 백만원" />
                    </div>
                </div>

                {/* 체크박스 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title={`가입동기\n(표준화 활동계획)`} />
                    <div className="flex grow flex-col justify-center gap-6 border-solid border-[#cdd1d0] bg-white px-2.5 py-5">
                        <div className="flex items-center gap-9">
                            <Checkbox label="표준화자문/구현지원/멘토링" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="정부사업 프로젝트" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="위원회이슈 수동참여" isChecked={false} setIsChecked={() => {}} />
                        </div>

                        <div className="flex items-center gap-9">
                            <Checkbox label="당사 개발 표준제안(에디터)/포럼표준" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="3GPP/oneM2M 참여" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="시험인증 혜택" isChecked={false} setIsChecked={() => {}} />
                        </div>

                        <div className="flex items-center gap-9">
                            <Checkbox label="시험인증 혜택" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="지인 소개" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="표준화 동향 파악" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="특허 관련" isChecked={false} setIsChecked={() => {}} />
                            <Checkbox label="의장단 역할/포럼 사무국 간사역할 수행" isChecked={false} setIsChecked={() => {}} />
                        </div>

                        <div className="flex items-center gap-2">
                            <Checkbox label="특허 검색" isChecked={false} setIsChecked={() => {}} />
                        </div>
                        <div className="flex items-center gap-2">
                            <Checkbox label="이전된 업체/표준 사업자 간서비스 수행" isChecked={false} setIsChecked={() => {}} />
                        </div>

                        <div className="flex items-center gap-3">
                            <Checkbox label="기타" isChecked={false} setIsChecked={() => {}} />
                        </div>
                    </div>
                </div>

                {/* 주요사업 섹션 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="주종사업" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text="주종사업" />
                    </div>
                    <TitleCell title="관심PG 및 관심분야" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text="관심PG 및 관심분야" />
                    </div>
                </div>
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="사업참가구분" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text="정회원" />
                    </div>
                </div>
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="국제협력프로그램" />
                    <div className="flex items-center gap-4 p-4">
                        <Checkbox label="미참가" isChecked={false} setIsChecked={() => {}} />
                        <Checkbox label="oneM2M" isChecked={false} setIsChecked={() => {}} />
                        <Checkbox label="3GPP" isChecked={false} setIsChecked={() => {}} />
                    </div>
                </div>

                {/* 정보통신표준화위원 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="정보통신표준화위원 위원" />
                    <div className="p-4">
                        <div>
                            <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="성명" />
                                    <Content text="txt" />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="부서" />
                                    <Content text="txt" />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="직위" />
                                    <Content text="txt" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="전화번호" />
                                    <Content text="txt" />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="E-mail" />
                                    <Content text="txt" />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="FAX" />
                                    <Content text="txt" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="연락실무자" />
                    <div className="p-4">
                        <div>
                            <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="성명" />
                                    <Content text="txt" />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="부서" />
                                    <Content text="txt" />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="직위" />
                                    <Content text="txt" />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="전화번호" />
                                    <Content text="txt" />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="E-mail" />
                                    <Content text="txt" />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="FAX" />
                                    <Content text="txt" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* TTA 내부담당자 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="TTA 내부추천자" />
                    <div className="p-4">
                        <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px]">
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="성명" />
                                <Content text="txt" />
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="부서" />
                                <Content text="txt" />
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="직위" />
                                <Content text="txt" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 세금계산서 발행정보 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="세금계산서 발행정보" />
                    <div className="p-4">
                        <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="업종" />
                                <Content text="txt" />
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="업태" />
                                <Content text="txt" />
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="성명" />
                                <Content text="txt" />
                            </div>
                        </div>
                        <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="사업자등록증" width="w-[126px]" />

                                <FileDownload name="첨부파일.jpg" file={new File(['Hello World'], 'example.pdf', { type: 'application/pdf' })} />
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="전화번호" />
                                <Content text="txt" />
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="E-mail" />
                                <Content text="txt" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <TableTitle title="업체 배정 부담금"></TableTitle>
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="업체 축약명" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white p-2.5">
                        <Content text="(주)테스트 컴퍼니" />
                    </div>
                    <TitleCell title="업태구분" />
                    <div className="flex h-16 grow items-center border-solid border-[#cdd1d0] bg-white p-2.5">
                        <Content text="txt" />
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
            <div className="mt-[24px] flex justify-end">
                <div className="flex flex-col ">
                    <p className="flex items-center gap-5">
                        <span className="text-[15px] font-semibold  text-[#131416]">회사명</span> <span className="text-[15px] font-normal  text-[#1e2124]">(주)테스트 컴퍼니</span>
                    </p>
                    <p className="flex items-center gap-5">
                        <span className="text-[15px] font-semibold  text-[#131416]">신청인</span> <span className="text-[15px] font-normal leading-[10%] text-[#1e2124]">홍 길 동</span>
                    </p>
                </div>
            </div>
            <div className="mt-[24px] flex flex-col items-center">
                <div className="mt-[20px] flex justify-center gap-5 self-stretch">
                    <p className="text-[15px] font-medium  text-[#1e2124]">
                        <span>2025</span>년
                    </p>
                    <p className="text-[15px] font-medium  text-[#1e2124]">
                        <span>04</span>월
                    </p>
                    <p className="text-[15px] font-medium  text-[#1e2124]">
                        <span>30</span>일
                    </p>
                </div>

                <div className="mt-[14px] flex items-center gap-2.5">
                    <img src="/assets/images/tta-logo.png" alt="tta-logo" />
                    <p className="text-[15px] font-semibold text-[#1e2124]">귀하</p>
                </div>
            </div>
        </div>
    );
}
