'use client';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import RowContainer from '@/components/new_cms/stc/table/content/RowContainer';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import BlueLabelContent from '@/components/new_cms/stc/table/content/BlueLabelContent';
import DatePicker from '@/components/new_cms/common/datepicker/DatePicker';
import { RadioInput } from '@/components/new_cms/stc/input/RadioInput';
import Checkbox from '@/components/new_cms/common/form/Checkbox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import TitleLeftTableTitleCell from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTableTitleCell';
import Textarea from '@/components/ui/new-cms/Textarea';
import ContentContainer from '@/components/new_cms/stc/table/content/ContentContainer';
import GrayLabelContent from '@/components/new_cms/stc/table/content/GrayLabelContent';

export default function MainTableSection() {
    const TableTop = () => {
        const TABLE_DATA_TOP = [
            [
                {
                    title: { width: 'w-[210px]', title: `과제번호`, className: `font-semibold` },
                    content: <DataContent>0000-0000</DataContent>,
                    contentClassName: `max-w-[163.6px] min-w-[163.6px] p-2.5`,
                },
                {
                    title: { width: 'w-[163.6px]', title: `초안번호`, className: `font-semibold` },
                    content: <DataContent>0000-0000-00</DataContent>,
                    contentClassName: `max-w-[163.6px] min-w-[163.6px] p-2.5`,
                },
                {
                    title: { width: 'w-[163.6px]', title: `제안번호`, className: `font-semibold` },
                    content: <DataContent>0000-A0000</DataContent>,
                    contentClassName: `max-w-[163.6px] min-w-[163.6px] p-2.5`,
                },
            ],
            [
                {
                    title: { width: 'w-[210px]', title: `등록일자`, className: `font-semibold` },
                    content: <DataContent>YYYY-MM-DD</DataContent>,
                    contentClassName: `w-[490px] p-2.5`,
                },
                {
                    title: { width: 'w-[163.6px]', title: `등록자`, className: `font-semibold` },
                    content: <DataContent>홍길동</DataContent>,
                    contentClassName: `max-w-[163.6px] min-w-[163.6px] p-2.5`,
                },
            ],
            [
                {
                    title: { width: 'w-[210px]', title: `수정일자`, className: `font-semibold` },
                    content: <DataContent>YYYY-MM-DD</DataContent>,
                    contentClassName: `w-[490px] p-2.5`,
                },
                {
                    title: { width: 'w-[163.6px]', title: `수정자`, className: `font-semibold` },
                    content: <DataContent>홍길동</DataContent>,
                    contentClassName: `max-w-[163.6px] min-w-[163.6px] p-2.5`,
                },
            ],
            [
                {
                    title: { width: 'w-[210px]', title: `기술위코드`, className: `font-semibold` },
                    content: <DataContent>TC2</DataContent>,
                    contentClassName: `w-[490px] p-2.5`,
                },
                {
                    title: { width: 'w-[163.6px]', title: `PG코드`, className: `font-semibold` },
                    content: <DataContent>PG224</DataContent>,
                    contentClassName: `max-w-[163.6px] min-w-[163.6px] p-2.5`,
                },
            ],

            {
                title: { width: 'w-[210px]', title: `국문과제명`, className: `font-semibold` },
                content: <DataContent>지원 제한적 노트 네트워크 기반</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `영문과제명`, className: `font-semibold` },
                content: <DataContent>IPv6 over Constrained Note</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `국문초안제목`, className: `font-semibold` },
                content: <DataContent>지원 제한적 노트 네트워크 기반</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `영문초안제목`, className: `font-semibold` },
                content: <DataContent>IPv6 over Constrained Note</DataContent>,
            },

            [
                {
                    title: { width: 'w-[210px]', title: `처리단계`, className: `font-semibold` },
                    content: <DataContent>단체표준안심의</DataContent>,
                },
                {
                    title: { width: 'w-[210px]', title: `처리일`, className: `font-semibold` },
                    content: <DataContent>YYYY-MM-DD</DataContent>,
                },
            ],
            [
                {
                    title: { width: 'w-[210px]', title: `대분류`, className: `font-semibold` },
                    content: <DataContent></DataContent>,
                },
                {
                    title: { width: 'w-[210px]', title: `중분류`, className: `font-semibold` },
                    content: <DataContent></DataContent>,
                },
            ],

            {
                title: { width: 'w-[210px]', title: `에디터`, className: `font-semibold` },
                content: (
                    <div>
                        <div className="flex border-b-[1px] border-b-[#d9d9d9]">
                            <div className="flex h-[64px] w-[105px] items-center self-stretch bg-[#ecf2fe]/50 px-2.5 py-[20.5px]">
                                <p className="text-[15px] font-bold leading-[10%] text-[#052561]">주에디터</p>
                            </div>
                            <div className="flex p-2.5">
                                <GrayLabelContent label="이름" className="w-[79px]">
                                    <DataContent className="w-[142px]">홍길동</DataContent>
                                </GrayLabelContent>
                                <GrayLabelContent label="소속" className="w-[79px]">
                                    <DataContent className="w-[142px]">한국정보통신</DataContent>
                                </GrayLabelContent>
                                <GrayLabelContent label="이메일" className="w-[79px]">
                                    <DataContent className="w-[142px]">email@email.com</DataContent>
                                </GrayLabelContent>
                            </div>
                        </div>
                        <div className="flex">
                            <div className="flex h-[64px] w-[105px] items-center self-stretch bg-[#ecf2fe]/50 px-2.5 py-[20.5px]">
                                <p className="text-[15px] font-bold leading-[10%] text-[#052561]">에디터</p>
                            </div>
                            <div className="flex p-2.5">
                                <GrayLabelContent label="이름" className="w-[79px]">
                                    <DataContent className="w-[142px]">홍길동</DataContent>
                                </GrayLabelContent>
                                <GrayLabelContent label="소속" className="w-[79px]">
                                    <DataContent className="w-[142px]">한국정보통신</DataContent>
                                </GrayLabelContent>
                                <GrayLabelContent label="이메일" className="w-[79px]">
                                    <DataContent className="w-[142px]">email@email.com</DataContent>
                                </GrayLabelContent>
                            </div>
                        </div>
                    </div>
                ),
                contentClassName: `p-0`,
            },
            [
                {
                    title: { width: 'w-[210px]', title: `개인 단체 또는 개인 명칭`, className: `font-semibold` },
                    content: <DataContent>한국정보통신기술협회</DataContent>,
                },
                {
                    title: { width: 'w-[210px]', title: `준용표준(주)`, className: `font-semibold` },
                    content: <DataContent>-</DataContent>,
                },
            ],
            [
                {
                    title: { width: 'w-[210px]', title: `연락책임자`, className: `font-semibold` },
                    content: <DataContent>홍길동</DataContent>,
                },
                {
                    title: { width: 'w-[210px]', title: `준용표준(부)`, className: `font-semibold` },
                    content: <DataContent>-</DataContent>,
                },
            ],
            [
                {
                    title: { width: 'w-[210px]', title: `준용구분`, className: `font-semibold` },
                    content: <DataContent>국외표준준용</DataContent>,
                },
                {
                    title: { width: 'w-[210px]', title: `국문/영문`, className: `font-semibold` },
                    content: <DataContent>국문</DataContent>,
                },
            ],
            {
                title: { width: 'w-[210px]', title: `준용표준의 종류`, className: `font-semibold` },
                content: <DataContent>국제표준</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `구분`, className: `font-semibold` },
                content: <DataContent>기술규격</DataContent>,
            },
        ];

        return <TitleLeftTable data={TABLE_DATA_TOP} variant="blue" />;
    };

    const styles = { ctn: `w-[1048px]`, tableBorder: ` ml-[20px] border-t-[1px] border-t-[#131416]` };
    return (
        <div className={styles.ctn}>
            <div className={styles.tableBorder}>
                <TableTop />
            </div>
        </div>
    );
}
