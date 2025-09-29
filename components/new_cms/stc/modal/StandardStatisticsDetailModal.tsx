import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import { useId } from 'react';
import Modal from '.';
import { SearchType } from '@/components/new_cms_page/stc/standardizationDrive/StandardStatistics';
import Button from '@/components/ui/new-cms/Button';
import MultiTableThCell from '@/components/new_cms/stc/table/multi/MultiTableThCell';
import MultiTableTdCell from '@/components/new_cms/stc/table/multi/MultiTableTdCell';

interface Props {
    searchState: SearchType;
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function StandardStatisticsDetailModal({ searchState, onClose }: Props) {
    const id = useId();
    const handleSaveExcel = () => {
        //TODO: 엑셀 저장 기능 추가
    };

    const Content = () => {
        const styles = {
            ctn: `w-full border-t border-[#052561]`,
            row: `flex items-stretch`,
            contentCtn: `flex flex-col self-stretch`,
            onlyBorderBottom: `border-b border-[#E6E8EA]`,
            borderBottomAll: `flex border-b border-[#E6E8EA]`,
            borderBottom: `flex border-b border-[#E6E8EA] last:border-b-0`,
            text: `font-normal text-[15px] text-center`,
            blue: `text-[#0B50D0]`,
            infoCtn: `mt-[15px]`,
            infoText: `whitespace-pre-wrap font-medium text-[13px]  text-[#6d7882]`,
        };

        const columns = {
            표준다운로드현황: {
                분류체계별: [
                    { key: 'No', label: 'No', width: `w-[50px]`, variant: 'lightGray', colSpan: 1, innerClassName: `h-full` },
                    {
                        key: '표준목록',
                        label: '표준목록',
                        width: `w-[152px]`,
                        variant: 'lightGray',
                        colSpan: 2,
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: '표준번호',
                                label: '표준번호',
                                width: `w-[calc(152px/2)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                            {
                                key: '표준명',
                                label: '표준명',
                                width: `w-[calc(152px/2)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                className: `last:border-r-[1px]`,
                            },
                        ],
                    },
                    { key: '제/개정일', label: '제/개정일', width: `w-[120px]`, variant: 'lightGray', colSpan: 1, innerClassName: `h-full` },
                    {
                        key: '위원회',
                        label: '위원회',
                        width: `w-[130px]`,
                        variant: 'lightGray',
                        colSpan: 2,
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: 'TC',
                                label: 'TC',
                                width: `w-[calc(130px/2)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                            {
                                key: 'PG',
                                label: 'PG',
                                width: `w-[calc(130px/2)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                        ],
                    },
                    {
                        key: '표준분류',
                        label: '표준분류',
                        width: `w-[240px]`,
                        variant: 'lightGray',
                        colSpan: 2,
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: 'TTAK',
                                label: 'TTAK',
                                width: `w-[calc(240px/4)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                            {
                                key: 'TTAE',
                                label: 'TTAE',
                                width: `w-[calc(240px/4)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                            {
                                key: 'TTAI',
                                label: 'TTAI',
                                width: `w-[calc(240px/4)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                            {
                                key: 'TTAT',
                                label: 'TTAT',
                                width: `w-[calc(240px/4)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                className: `last:border-r-[1px]`,
                            },
                        ],
                    },
                    {
                        key: '다운로드\n횟수',
                        label: '다운로드\n횟수',
                        width: `w-[90px]`,
                        variant: 'lightGray',
                        colSpan: 1,
                        innerClassName: `h-full`,
                        textClassName: `text-center`,
                    },
                    {
                        key: '월별 다운로드 횟수',
                        label: '월별 다운로드 횟수',
                        width: `w-[150px]`,
                        variant: 'lightGray',
                        colSpan: 2,
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: '1월',
                                label: '1월',
                                width: `w-[calc(150px/3)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                            {
                                key: '~',
                                label: '~',
                                width: `w-[calc(150px/3)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                            {
                                key: '12월',
                                label: '12월',
                                width: `w-[calc(150px/3)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                className: `last:border-r-[1px]`,
                            },
                        ],
                    },
                    {
                        key: '이용자수\n(중복제외)',
                        label: '이용자수\n(중복제외)',
                        width: `w-[90px]`,
                        variant: 'lightGray',
                        colSpan: 1,
                        innerClassName: `h-full`,
                        textClassName: `text-center`,
                    },
                    {
                        key: '설문응답횟수',
                        label: '설문응답횟수',
                        width: `w-[205px]`,
                        variant: 'lightGray',
                        colSpan: 5,
                        className: `last:border-r-0`,
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: '항목1',
                                label: '항목1',
                                width: `w-[calc(205px/5)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                            {
                                key: '항목2',
                                label: '항목2',
                                width: `w-[calc(205px/5)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                            {
                                key: '항목3',
                                label: '항목3',
                                width: `w-[calc(205px/5)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                            {
                                key: '항목4',
                                label: '항목4',
                                width: `w-[calc(205px/5)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                            {
                                key: '항목5',
                                label: '항목5',
                                width: `w-[calc(205px/5)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                            },
                        ],
                    },
                ],
                분류코드별: [
                    { key: 'No', label: 'No', width: `w-[50px]`, variant: 'lightGray', colSpan: 1, innerClassName: `h-full` },
                    {
                        key: '표준목록',
                        label: '표준목록',
                        width: `w-[152px]`,
                        variant: 'lightGray',
                        colSpan: 2,
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: '표준번호',
                                label: '표준번호',
                                width: `w-[calc(152px/2)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                            },
                            {
                                key: '표준명',
                                label: '표준명',
                                width: `w-[calc(152px/2)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                className: `last:border-r-[1px]`,
                                innerClassName: `h-full items-center`,
                            },
                        ],
                    },
                    { key: '제/개정일', label: '제/개정일', width: `w-[120px]`, variant: 'lightGray', colSpan: 1, innerClassName: `h-full` },
                    {
                        key: '위원회',
                        label: '위원회',
                        width: `w-[130px]`,
                        variant: 'lightGray',
                        colSpan: 2,
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: 'TC',
                                label: 'TC',
                                width: `w-[calc(130px/2)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                            },
                            {
                                key: 'PG',
                                label: 'PG',
                                width: `w-[calc(130px/2)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                            },
                        ],
                    },
                    {
                        key: '준거표준분류',
                        label: '준거표준분류',
                        width: `w-[240px]`,
                        variant: 'lightGray',
                        colSpan: 2,
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: '고유\n표준',
                                label: '고유\n표준',
                                width: `w-[calc(240px/4)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                                textClassName: `text-center`,
                            },
                            {
                                key: 'ITU-\nT,R',
                                label: 'ITU-\nT,R',
                                width: `w-[calc(240px/4)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full`,
                                textClassName: `text-center`,
                            },

                            {
                                key: 'ISO',
                                label: 'ISO',
                                width: `w-[calc(240px/4)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                                textClassName: `text-center`,
                            },
                            {
                                key: '기타',
                                label: '기타',
                                width: `w-[calc(240px/4)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                className: `last:border-r-[1px]`,
                                innerClassName: `h-full items-center`,
                            },
                        ],
                    },
                    {
                        key: '다운로드\n횟수',
                        label: '다운로드\n횟수',
                        width: `w-[90px]`,
                        variant: 'lightGray',
                        colSpan: 1,
                        innerClassName: `h-full`,
                        textClassName: `text-center`,
                    },
                    {
                        key: '월별 다운로드 횟수',
                        label: '월별 다운로드 횟수',
                        width: `w-[150px]`,
                        variant: 'lightGray',
                        colSpan: 2,
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: '1월',
                                label: '1월',
                                width: `w-[calc(150px/3)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                            },
                            {
                                key: '~',
                                label: '~',
                                width: `w-[calc(150px/3)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                            },
                            {
                                key: '12월',
                                label: '12월',
                                width: `w-[calc(150px/3)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                className: `last:border-r-[1px]`,
                                innerClassName: `h-full items-center`,
                            },
                        ],
                    },
                    {
                        key: '이용자수\n(중복제외)',
                        label: '이용자수\n(중복제외)',
                        width: `w-[90px]`,
                        variant: 'lightGray',
                        colSpan: 1,
                        innerClassName: `h-full`,
                        textClassName: `text-center`,
                    },
                    {
                        key: '설문응답횟수',
                        label: '설문응답횟수',
                        width: `w-[205px]`,
                        variant: 'lightGray',
                        colSpan: 5,
                        className: `last:border-r-0`,
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: '항목1',
                                label: '항목1',
                                width: `w-[calc(205px/5)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                            },
                            {
                                key: '항목2',
                                label: '항목2',
                                width: `w-[calc(205px/5)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                            },
                            {
                                key: '항목3',
                                label: '항목3',
                                width: `w-[calc(205px/5)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                            },
                            {
                                key: '항목4',
                                label: '항목4',
                                width: `w-[calc(205px/5)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                            },
                            {
                                key: '항목5',
                                label: '항목5',
                                width: `w-[calc(205px/5)]`,
                                variant: 'lightGray',
                                colSpan: 1,
                                innerClassName: `h-full items-center`,
                            },
                        ],
                    },
                ],
            },
            표준설문응답현황: {
                분류체계별: [
                    { key: '설문\n항목', label: '설문\n항목', width: `w-[50px]`, variant: 'lightGray', innerClassName: `h-full` },
                    {
                        key: '설문\n응답횟수',
                        label: '설문\n응답횟수',
                        width: `w-[80px]`,
                        variant: 'lightGray',
                        innerClassName: `h-full text-center`,
                    },
                    {
                        key: '설문자응답분석',
                        label: '설문자응답분석',
                        width: `w-[960px]`,
                        variant: 'lightGray',
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: '업무분류',
                                label: '업무분류',
                                width: `w-[541px]`,
                                variant: 'lightGray',
                                className: `h-full`,
                                innerClassName: `h-full`,
                                children: [
                                    {
                                        key: '연구개발',
                                        label: '연구개발',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '기획/\n마케팅/\n컨설팅',
                                        label: '기획/\n마케팅/\n컨설팅',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '기술영업',
                                        label: '기술영업',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '구매/조달',
                                        label: '구매/조달',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '교수',
                                        label: '교수',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '공무원/행정',
                                        label: '공무원/행정',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '기타전문직',
                                        label: '기타전문직',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '학생',
                                        label: '학생',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '기타',
                                        label: '기타',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        className: `last:border-r-[1px]`,
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                ],
                            },
                            {
                                key: '업종분류',
                                label: '업종분류',
                                width: `w-[329px]`,
                                variant: 'lightGray',
                                className: `h-full`,
                                innerClassName: `h-full`,
                                children: [
                                    {
                                        key: '서비스\n산업',
                                        label: '서비스\n산업',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '일반\n기업',
                                        label: '일반\n기업',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '연구\n기관',
                                        label: '연구\n기관',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '대학교',
                                        label: '대학교',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '행정\n기관',
                                        label: '행정\n기관',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '소비자\n단체',
                                        label: '소비자\n단체',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '기타',
                                        label: '기타',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        className: `last:border-r-[1px]`,
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                ],
                            },
                            {
                                key: '회원분류',
                                label: '회원분류',
                                width: `w-[90px]`,
                                variant: 'lightGray',
                                className: `last:border-r-[1px] h-full`,
                                innerClassName: `h-full`,
                                children: [
                                    {
                                        key: '회원사',
                                        label: '회원사',
                                        width: `w-[calc(90px/2)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '비회\n원사',
                                        label: '비회\n원사',
                                        width: `w-[calc(90px/2)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                        className: `last:border-r-[1px]`,
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        key: '설문자수\n(중복제외)',
                        label: '설문자수\n(중복제외)',
                        width: `w-[80px]`,
                        variant: 'lightGray',
                        innerClassName: `h-full text-center`,
                    },
                    {
                        key: '관련표\n준수\n(중복\n제외)',
                        label: '관련표\n준수\n(중복\n제외)',
                        width: `w-[58px]`,
                        variant: 'lightGray',
                        innerClassName: `h-full text-center`,
                    },
                ],
                분류코드별: [
                    { key: '설문\n항목', label: '설문\n항목', width: `w-[50px]`, variant: 'lightGray', innerClassName: `h-full` },
                    {
                        key: '설문\n응답횟수',
                        label: '설문\n응답횟수',
                        width: `w-[80px]`,
                        variant: 'lightGray',
                        innerClassName: `h-full text-center`,
                    },
                    {
                        key: '설문자응답분석',
                        label: '설문자응답분석',
                        width: `w-[960px]`,
                        variant: 'lightGray',
                        innerClassName: `justify-center w-full`,
                        children: [
                            {
                                key: '업무분류',
                                label: '업무분류',
                                width: `w-[541px]`,
                                variant: 'lightGray',
                                className: `h-full`,
                                innerClassName: `h-full`,
                                children: [
                                    {
                                        key: '연구개발',
                                        label: '연구개발',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '기획/\n마케팅/\n컨설팅',
                                        label: '기획/\n마케팅/\n컨설팅',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '기술영업',
                                        label: '기술영업',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '구매/조달',
                                        label: '구매/조달',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '교수',
                                        label: '교수',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '공무원/행정',
                                        label: '공무원/행정',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '기타전문직',
                                        label: '기타전문직',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '학생',
                                        label: '학생',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '기타',
                                        label: '기타',
                                        width: `w-[calc(541px/9)]`,
                                        variant: 'lightGray',
                                        className: `last:border-r-[1px]`,
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                ],
                            },
                            {
                                key: '업종분류',
                                label: '업종분류',
                                width: `w-[329px]`,
                                variant: 'lightGray',
                                className: `h-full`,
                                innerClassName: `h-full`,
                                children: [
                                    {
                                        key: '서비스\n산업',
                                        label: '서비스\n산업',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '일반\n기업',
                                        label: '일반\n기업',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '연구\n기관',
                                        label: '연구\n기관',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '대학교',
                                        label: '대학교',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '행정\n기관',
                                        label: '행정\n기관',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '소비자\n단체',
                                        label: '소비자\n단체',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '기타',
                                        label: '기타',
                                        width: `w-[calc(329px/7)]`,
                                        variant: 'lightGray',
                                        className: `last:border-r-[1px]`,
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                ],
                            },
                            {
                                key: '회원분류',
                                label: '회원분류',
                                width: `w-[90px]`,
                                variant: 'lightGray',
                                className: `last:border-r-[1px] h-full`,
                                innerClassName: `h-full`,
                                children: [
                                    {
                                        key: '회원사',
                                        label: '회원사',
                                        width: `w-[calc(90px/2)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                    },
                                    {
                                        key: '비회\n원사',
                                        label: '비회\n원사',
                                        width: `w-[calc(90px/2)]`,
                                        variant: 'lightGray',
                                        innerClassName: `h-full`,
                                        textClassName: `font-bold text-[12px]  text-center text-[#052561]`,
                                        className: `last:border-r-[1px]`,
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        key: '설문자수\n(중복제외)',
                        label: '설문자수\n(중복제외)',
                        width: `w-[80px]`,
                        variant: 'lightGray',
                        innerClassName: `h-full text-center`,
                    },
                    {
                        key: '관련표\n준수\n(중복\n제외)',
                        label: '관련표\n준수\n(중복\n제외)',
                        width: `w-[58px]`,
                        variant: 'lightGray',
                        innerClassName: `h-full text-center`,
                    },
                ],
            },
        };
        const statisticDateRangeSort = searchState.statisticDateRangeSort.split('(')[1].split(')')[0];

        const rows = {
            표준다운로드현황: [
                [
                    {
                        variant: 'default',
                        width: 'w-[50px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `AAAA.AA\n-00-0000`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `표준명`,
                    },
                    {
                        variant: 'default',
                        width: `w-[120px]`,
                        children: `YYYY-MM-DD`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `TC6`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `PG601`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `Y`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: ``,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                ],
                [
                    {
                        variant: 'default',
                        width: 'w-[50px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `AAAA.AA\n-00-0000`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `표준명`,
                    },
                    {
                        variant: 'default',
                        width: `w-[120px]`,
                        children: `YYYY-MM-DD`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `TC6`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `PG601`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `Y`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: ``,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                ],
                [
                    {
                        variant: 'default',
                        width: 'w-[50px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `AAAA.AA\n-00-0000`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `표준명`,
                    },
                    {
                        variant: 'default',
                        width: `w-[120px]`,
                        children: `YYYY-MM-DD`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `TC6`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `PG601`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `Y`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: ``,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                ],
                [
                    {
                        variant: 'default',
                        width: 'w-[50px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `AAAA.AA\n-00-0000`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `표준명`,
                    },
                    {
                        variant: 'default',
                        width: `w-[120px]`,
                        children: `YYYY-MM-DD`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `TC6`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `PG601`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `Y`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: ``,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                ],
                [
                    {
                        variant: 'default',
                        width: 'w-[50px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `AAAA.AA\n-00-0000`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `표준명`,
                    },
                    {
                        variant: 'default',
                        width: `w-[120px]`,
                        children: `YYYY-MM-DD`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `TC6`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `PG601`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `Y`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: ``,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                ],
                [
                    {
                        variant: 'default',
                        width: 'w-[50px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `AAAA.AA\n-00-0000`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(152px/2)]`,
                        children: `표준명`,
                    },
                    {
                        variant: 'default',
                        width: `w-[120px]`,
                        children: `YYYY-MM-DD`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `TC6`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(130px/2)]`,
                        children: `PG601`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `Y`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(240px/4)]`,
                        children: `N`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: ``,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(150px/3)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[90px]`,
                        children: `1`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                    {
                        variant: 'default',
                        width: `w-[calc(205px/5)]`,
                        children: `0`,
                    },
                ],
            ],
            표준설문응답현황: [
                [
                    {
                        variant: 'default',
                        width: 'w-[50px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[80px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(90px/2)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(90px/2)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(80px)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(58px)]',
                        children: `00`,
                    },
                ],
                [
                    {
                        variant: 'default',
                        width: 'w-[50px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[80px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(90px/2)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(90px/2)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(80px)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(58px)]',
                        children: `00`,
                    },
                ],
                [
                    {
                        variant: 'default',
                        width: 'w-[50px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[80px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(90px/2)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(90px/2)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(80px)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(58px)]',
                        children: `00`,
                    },
                ],
                [
                    {
                        variant: 'default',
                        width: 'w-[50px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[80px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(90px/2)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(90px/2)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(80px)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(58px)]',
                        children: `00`,
                    },
                ],
                [
                    {
                        variant: 'default',
                        width: 'w-[50px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[80px]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(541px/9)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(329px/7)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(90px/2)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(90px/2)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(80px)]',
                        children: `00`,
                    },
                    {
                        variant: 'default',
                        width: 'w-[calc(58px)]',
                        children: `00`,
                    },
                ],
            ],
        };

        const sums = {
            표준다운로드현황: [
                {
                    variant: 'deepBlue',
                    width: 'w-[453px]',
                    children: `총계`,
                    className: `font-bold h-[48px]`,
                },
                {
                    variant: 'blue',
                    width: `w-[calc(240px/4)]`,
                    children: `6`,
                    className: `font-bold h-[48px]`,
                },
                {
                    variant: 'blue',
                    width: `w-[calc(240px/4)]`,
                    children: `0`,
                    className: `font-bold h-[48px]`,
                },
                {
                    variant: 'blue',
                    width: `w-[calc(240px/4)]`,
                    children: `0`,
                    className: `font-bold h-[48px]`,
                },
                {
                    variant: 'blue',
                    width: `w-[calc(240px/4)]`,
                    children: `0`,
                    className: `font-bold h-[48px]`,
                },
                {
                    variant: 'blue',
                    width: `w-[90px]`,
                    children: `6`,
                    className: `font-bold h-[48px]`,
                },
                {
                    variant: 'blue',
                    width: `w-[calc(150px/3)]`,
                    children: `0`,
                    className: `font-bold h-[48px]`,
                },
                {
                    variant: 'blue',
                    width: `w-[calc(150px/3)]`,
                    children: ``,
                    className: `font-bold h-[48px]`,
                },
                {
                    variant: 'blue',
                    width: `w-[calc(150px/3)]`,
                    children: `0`,
                    className: `font-bold h-[48px]`,
                },
                {
                    variant: 'blue',
                    width: `w-[90px]`,
                    children: `6`,
                    className: `font-bold h-[48px]`,
                },
                {
                    variant: 'blue',
                    width: `w-[205px]`,
                    children: `총 설문 응답 횟수 : 00`,
                    className: `font-bold h-[48px]`,
                },
            ],
            표준설문응답현황: [
                {
                    variant: 'deepBlue',
                    width: 'w-[50px]',
                    children: `총계`,
                    className: `font-bold min-h-[48px] text-[#1e2124]`,
                },
                {
                    variant: 'blue',
                    width: 'w-[80px]',
                    children: `00`,
                    className: `font-bold min-h-[48px] text-[#1e2124]`,
                },
                {
                    variant: 'blue',
                    width: 'w-[calc(541px)]',
                    children: `00`,
                    className: `font-bold min-h-[48px] text-[#1e2124]`,
                    items: [
                        {
                            variant: 'blue',
                            width: 'w-[calc(541px/9)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(541px/9)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(541px/9)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(541px/9)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(541px/9)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(541px/9)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(541px/9)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(541px/9)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(541px/9)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                    ],
                },
                {
                    variant: 'blue',
                    width: 'w-[calc(329px)]',
                    children: `00`,
                    className: `font-bold min-h-[48px] text-[#1e2124]`,
                    items: [
                        {
                            variant: 'blue',
                            width: 'w-[calc(329px/7)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(329px/7)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(329px/7)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(329px/7)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(329px/7)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(329px/7)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(329px/7)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                    ],
                },
                {
                    variant: 'blue',
                    width: 'w-[calc(90px)]',
                    children: `00`,
                    className: `font-bold min-h-[48px] text-[#1e2124]`,
                    items: [
                        {
                            variant: 'blue',
                            width: 'w-[calc(90px/2)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                        {
                            variant: 'blue',
                            width: 'w-[calc(90px/2)]',
                            children: `00`,
                            className: `font-bold min-h-[48px] text-[#1e2124]`,
                        },
                    ],
                },
                {
                    variant: 'blue',
                    width: 'w-[calc(80px)]',
                    children: `00`,
                    className: `font-bold min-h-[48px] text-[#1e2124]`,
                },
                {
                    variant: 'blue',
                    width: 'w-[calc(58px)]',
                    children: `00`,
                    className: `font-bold min-h-[48px] text-[#1e2124]`,
                },
            ],
        };

        const info = {
            표준다운로드현황: `* 정보통신단체표준번호가 TTAS로 시작하는 표준은 TTAK로 표준을 분류\n* 이용자수에서 동일 표준에 대한 동일 이용자는 중복 제외하고 1명으로 처리(이용자수 총계에서도 동일 이용자를 중복 제외하고 1명으로 처리)`,
            표준설문응답현황: `* 설문자수에서 동일 설문항목에 대한 동일 설문자는 중복 제외하고 1명으로 처리(총계에서도 동일 설문자를 중복 제외하고 1명으로 처리)\n* 관련표준수에서 동일 설문항목에 대한 동일 표준은 중복 제외하고 1건으로 처리(총계에서도 동일 표준을 중복 제외하고 1건으로 처리)\n\n[설문조사]\n+ 귀하께서는 지금 다운로드 받는 표준을 어떤 용도로 활용할 계획이십니까?\n1. 전반적인 표준화 동향을 파악\n2. 제품개발 또는 서비스 제공에 활용\n3. 표준 개발(표준화위원회 등 표준화 활동 포함)\n4. 순수한 학문적 내용 파악 및 연구\n5. 기타`,
        };
        return (
            <div>
                <div className="mb-[15px] flex justify-end">
                    <Button width="w-[120px]" fontWeight="bold" variant="default" leftIcon={<img src="/assets/icon/EXCEL.svg" alt="excel" className="h-5 w-5" />} onClick={handleSaveExcel}>
                        엑셀 저장
                    </Button>
                </div>
                <div className={cn(styles.ctn, styles.contentCtn)}>
                    <div className={cn(styles.borderBottomAll)}>
                        {columns[searchState.statisticSort][statisticDateRangeSort] &&
                            columns[searchState.statisticSort][statisticDateRangeSort].map((c) => {
                                if (c.children) {
                                    return (
                                        <div className="flex flex-col" key={c.key}>
                                            <MultiTableThCell
                                                key={c.key}
                                                width={c.width}
                                                variant={c.variant as any}
                                                innerClassName={c.innerClassName}
                                                className={cn(styles.borderBottomAll, c.className)}
                                                textClassName={c.textClassName}
                                            >
                                                {c.label}
                                            </MultiTableThCell>
                                            <div className="flex h-full items-stretch">
                                                {c.children.map((i) => {
                                                    if (i.children) {
                                                        return (
                                                            <div className="flex flex-col" key={i.key}>
                                                                <MultiTableThCell
                                                                    width={i.width}
                                                                    variant={i.variant as any}
                                                                    className={cn(i.className, styles.onlyBorderBottom)}
                                                                    innerClassName={i.innerClassName}
                                                                >
                                                                    {i.label}
                                                                </MultiTableThCell>
                                                                <div className="flex">
                                                                    {i.children.map((s) => (
                                                                        <MultiTableThCell
                                                                            key={s.key}
                                                                            width={s.width}
                                                                            variant={s.variant as any}
                                                                            className={cn(s.className, `h-[54px]`)}
                                                                            innerClassName={s.innerClassName}
                                                                            textClassName={s.textClassName}
                                                                        >
                                                                            {s.label}
                                                                        </MultiTableThCell>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        );
                                                    } else {
                                                        return (
                                                            <MultiTableThCell key={i.key} width={i.width} variant={i.variant as any} className={cn(i.className)} innerClassName={i.innerClassName}>
                                                                {i.label}
                                                            </MultiTableThCell>
                                                        );
                                                    }
                                                })}
                                            </div>
                                        </div>
                                    );
                                } else {
                                    return (
                                        <MultiTableThCell key={c.key} width={c.width} variant={c.variant as any} innerClassName={c.innerClassName} textClassName={c.textClassName}>
                                            {c.label}
                                        </MultiTableThCell>
                                    );
                                }
                            })}
                    </div>
                    <div className={cn(`flex flex-col`)}>
                        {rows[searchState.statisticSort].map((r, idx) => (
                            <div className={cn(styles.borderBottomAll)} key={id + idx}>
                                {r.map((i, idx) => (
                                    <MultiTableTdCell {...i} key={id + idx} className="h-[48px]" />
                                ))}
                            </div>
                        ))}
                    </div>
                    <div className={cn(styles.borderBottomAll)}>
                        {sums[searchState.statisticSort].map((r, idx) => {
                            if (r.items) {
                                return (
                                    <div className="flex flex-col" key={id + idx}>
                                        <div className="flex">
                                            {r.items.map((i, idx) => (
                                                <MultiTableTdCell key={id + idx} {...i} />
                                            ))}
                                        </div>
                                        <MultiTableTdCell {...r} />
                                    </div>
                                );
                            } else {
                                return <MultiTableTdCell {...r} key={id + idx} />;
                            }
                        })}
                    </div>
                </div>

                <div className={cn(styles.infoCtn)}>
                    <p className={styles.infoText}>{info[searchState.statisticSort]}</p>
                </div>
            </div>
        );
    };

    const Bottom = () => {
        return (
            <>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="default"
                    onClick={() => {
                        onClose(false);
                    }}
                >
                    닫기
                </Button>
            </>
        );
    };
    return <Modal title="상세정보" onClose={onClose} width="w-[1268px]" content={<Content />} bottom={<Bottom />} />;
}
