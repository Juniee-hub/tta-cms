import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import MultiTableThCell from '@/components/new_cms/stc/table/multi/MultiTableThCell';
import MultiTableTdCell from '@/components/new_cms/stc/table/multi/MultiTableTdCell';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function StandardStatisticsDetailModal({ onClose }: Props) {
    const onSaveExcel = () => {
        //TODO: 엑셀 저장 기능 추가
    };

    const Content = () => {
        const styles = {
            ctn: `w-full border-t border-[#052561] shadow-[0_4px_14px_0_rgba(0,0,0,0.05)]`,
            row: `flex items-stretch`,
            contentCtn: `flex flex-col self-stretch`,
            borderBottomAll: `flex border-b border-[#E6E8EA]`,
            borderBottom: `flex border-b border-[#E6E8EA] last:border-b-0`,
            text: `font-normal text-[15px] text-center`,
            blue: `text-[#0B50D0]`,
            infoText: `whitespace-pre-wrap font-medium text-[13px]  text-[#6d7882]`,
        };

        const columns = [
            { key: 'No', label: 'No', width: `w-[50px]`, variant: 'lightGray', colSpan: 1, innerClassName: `h-full` },
            {
                key: '준거표준별',
                label: '준거표준별',
                width: `w-[152px]`,
                variant: 'lightGray',
                colSpan: 2,
                className: `items-center`,
                children: [
                    {
                        key: '표준번호',
                        label: '표준번호',
                        width: `w-[calc(152px/2)]`,
                        variant: 'lightGray',
                        colSpan: 1,
                        className: `items-center`,
                    },
                    {
                        key: '표준명',
                        label: '표준명',
                        width: `w-[calc(152px/2)]`,
                        variant: 'lightGray',
                        colSpan: 1,
                        className: `items-center`,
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
                    },
                ],
            },
            { key: '다운로드\n횟수', label: '다운로드\n횟수', width: `w-[90px]`, variant: 'lightGray', colSpan: 1, innerClassName: `h-full` },
            {
                key: '월별 다운로드 횟수',
                label: '월별 다운로드 횟수',
                width: `w-[150px]`,
                variant: 'lightGray',
                colSpan: 2,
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
                    },
                ],
            },
            { key: '이용자수\n(중복제외)', label: '이용자수\n(중복제외)', width: `w-[90px]`, variant: 'lightGray', colSpan: 1, innerClassName: `h-full` },
            {
                key: '설문응답횟수',
                label: '설문응답횟수',
                width: `w-[205px]`,
                variant: 'lightGray',
                colSpan: 5,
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
        ];

        const info = `* 정보통신단체표준번호가 TTAS로 시작하는 표준은 TTAK로 표준을 분류\n* 이용자수에서 동일 표준에 대한 동일 이용자는 중복 제외하고 1명으로 처리(이용자수 총계에서도 동일 이용자를 중복 제외하고 1명으로 처리)`;
        return (
            <div>
                <div className="flex justify-end">
                    <Button width="w-[120px]" fontWeight="bold" variant="default" leftIcon={<img src="/assets/icon/EXCEL.svg" alt="excel" className="h-5 w-5" />} onClick={onSaveExcel}>
                        엑셀 저장
                    </Button>
                </div>
                <div className={cn(styles.ctn, styles.borderBottom)}>
                    <div className={cn(styles.borderBottomAll)}>
                        {columns.map((c) => {
                            if (c.children) {
                                return (
                                    <div className="flex flex-col">
                                        <MultiTableThCell key={c.key} width={c.width} variant={c.variant as any} innerClassName={c.innerClassName} className={cn(styles.borderBottomAll)}>
                                            {c.label}
                                        </MultiTableThCell>
                                        <div className="flex">
                                            {c.children.map((i) => (
                                                <MultiTableThCell key={i.key} width={i.width} variant={i.variant as any}>
                                                    {i.label}
                                                </MultiTableThCell>
                                            ))}
                                        </div>
                                    </div>
                                );
                            } else {
                                return (
                                    <MultiTableThCell key={c.key} width={c.width} variant={c.variant as any} innerClassName={c.innerClassName}>
                                        {c.label}
                                    </MultiTableThCell>
                                );
                            }
                        })}
                    </div>
                </div>
                <div className={styles.infoText}>{info}</div>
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
