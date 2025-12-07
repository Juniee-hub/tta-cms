import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';
import { useId, useMemo } from 'react';
import { MultiTableThCell, MultiTableTdCell } from '@/components/new_cms/stc/table';

import { cn } from '@/lib/utils';

interface Props {
    mockData: { [key: string]: any }[];
    totalCount: number;
}

const TableSection = ({ mockData, totalCount }: Props) => {
    const id = useId();

    const styles = {
        center: `h-auto items-center`,
        innerClassName: `h-full`,
        borderBottom: ` border-b border-solid border-[#e6e8ea]`,
        minHeight: `min-h-[48px]`,
    };

    // 숫자 값이 0이거나 없으면 '-'로 표시하는 헬퍼 함수
    const formatNumber = (value: number | undefined | null): string => {
        if (value === undefined || value === null || value === 0) {
            return '-';
        }
        return String(value);
    };

    const onClickSaveExcelButton = () => {
        //TODO: 클릭 시  엑셀저장
    };

    const columns = [
        {
            width: `w-[580px]`,
            variant: `lightGray`,
            label: `담당 기술위원회`,
        },
        {
            width: `w-[150px]`,
            variant: `lightGray`,
            label: `검토대상표준수`,
        },
        {
            width: `w-[150px]`,
            variant: `lightGray`,
            label: `검토결과종합`,
        },
        {
            width: `w-[700px]`,
            variant: `lightGray`,
            label: `유지보수 검토결과`,
            children: [
                {
                    width: `w-[300px]`,
                    variant: `lightGray`,
                    label: `일반표준(기술보고서 포함)`,
                    children: [
                        {
                            width: `w-[calc(300px/3)]`,
                            variant: `lightGray`,
                            label: `유지`,
                        },
                        {
                            width: `w-[calc(300px/3)]`,
                            variant: `lightGray`,
                            label: `개정`,
                        },
                        {
                            width: `w-[calc(300px/3)]`,
                            variant: `lightGray`,
                            label: `폐지`,
                        },
                    ],
                },
                {
                    width: `w-[400px]`,
                    variant: `lightGray`,
                    label: `잠정표준`,
                    children: [
                        {
                            width: `w-[calc(400px/4)]`,
                            variant: `lightGray`,
                            label: `표준채택`,
                        },
                        {
                            width: `w-[calc(400px/4)]`,
                            variant: `lightGray`,
                            label: `유지`,
                        },
                        {
                            width: `w-[calc(400px/4)]`,
                            variant: `lightGray`,
                            label: `개정`,
                        },
                        {
                            width: `w-[calc(400px/4)]`,
                            variant: `lightGray`,
                            label: `폐지`,
                        },
                    ],
                },
            ],
        },
    ];

    // mockData를 테이블 행 데이터로 변환
    const rows = useMemo(() => mockData.map((item) => [
        {
            variant: `default`,
            width: `w-[580px]`,
            label: item.KOR_NAME || '-',
        },
        {
            variant: `default`,
            width: `w-[150px]`,
            label: formatNumber(item.STANDARD_NUM),
        },
        {
            variant: `default`,
            width: `w-[150px]`,
            label: formatNumber(item.COM_NUM),
        },
        {
            variant: `default`,
            width: `w-[calc(300px/3)]`,
            label: formatNumber(item.NORMAL_MAINTAIN),
        },
        {
            variant: `default`,
            width: `w-[calc(300px/3)]`,
            label: formatNumber(item.NORMAL_REVISION),
        },
        {
            variant: `default`,
            width: `w-[calc(300px/3)]`,
            label: formatNumber(item.NORMAL_REVOKE),
        },
        {
            variant: `default`,
            width: `w-[calc(400px/4)]`,
            label: formatNumber(item.TEMP_CHOOSE),
        },
        {
            variant: `default`,
            width: `w-[calc(400px/4)]`,
            label: formatNumber(item.TEMP_MAINTAIN),
        },
        {
            variant: `default`,
            width: `w-[calc(400px/4)]`,
            label: formatNumber(item.TEMP_REVISION),
        },
        {
            variant: `default`,
            width: `w-[calc(400px/4)]`,
            label: formatNumber(item.TEMP_REVOKE),
        },
    ]), [mockData]);

    // 총계 계산
    const sums = useMemo(() => {
        const totalStandardNum = mockData.reduce((sum, item) => sum + (item.STANDARD_NUM || 0), 0);
        const totalComNum = mockData.reduce((sum, item) => sum + (item.COM_NUM || 0), 0);
        const totalNormalMaintain = mockData.reduce((sum, item) => sum + (item.NORMAL_MAINTAIN || 0), 0);
        const totalNormalRevision = mockData.reduce((sum, item) => sum + (item.NORMAL_REVISION || 0), 0);
        const totalNormalRevoke = mockData.reduce((sum, item) => sum + (item.NORMAL_REVOKE || 0), 0);
        const totalTempChoose = mockData.reduce((sum, item) => sum + (item.TEMP_CHOOSE || 0), 0);
        const totalTempMaintain = mockData.reduce((sum, item) => sum + (item.TEMP_MAINTAIN || 0), 0);
        const totalTempRevision = mockData.reduce((sum, item) => sum + (item.TEMP_REVISION || 0), 0);
        const totalTempRevoke = mockData.reduce((sum, item) => sum + (item.TEMP_REVOKE || 0), 0);

        return [
            {
                variant: `deepBlue`,
                width: `w-[580px]`,
                label: `총계`,
                textClassName: `font-bold`,
            },
            {
                variant: `blue`,
                width: `w-[150px]`,
                label: formatNumber(totalStandardNum),
                textClassName: `font-bold`,
            },
            {
                variant: `blue`,
                width: `w-[150px]`,
                label: formatNumber(totalComNum),
                textClassName: `font-bold`,
            },
            {
                variant: `blue`,
                width: `w-[calc(300px/3)]`,
                label: formatNumber(totalNormalMaintain),
                textClassName: `font-bold`,
            },
            {
                variant: `blue`,
                width: `w-[calc(300px/3)]`,
                label: formatNumber(totalNormalRevision),
                textClassName: `font-bold`,
            },
            {
                variant: `blue`,
                width: `w-[calc(300px/3)]`,
                label: formatNumber(totalNormalRevoke),
                textClassName: `font-bold`,
            },
            {
                variant: `blue`,
                width: `w-[calc(400px/4)]`,
                label: formatNumber(totalTempChoose),
                textClassName: `font-bold`,
            },
            {
                variant: `blue`,
                width: `w-[calc(400px/4)]`,
                label: formatNumber(totalTempMaintain),
                textClassName: `font-bold`,
            },
            {
                variant: `blue`,
                width: `w-[calc(400px/4)]`,
                label: formatNumber(totalTempRevision),
                textClassName: `font-bold`,
            },
            {
                variant: `blue`,
                width: `w-[calc(400px/4)]`,
                label: formatNumber(totalTempRevoke),
                textClassName: `font-bold`,
            },
        ];
    }, [mockData]);
    return (
        <>
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex items-center justify-end gap-[10px]">
                    <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickSaveExcelButton}>
                        <Image src="/cms/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} unoptimized />
                        엑셀 저장
                    </Button>
                </div>

                <div className="w-full border-t border-solid border-[#052561]">
                    <div className="flex">
                        {columns.map((c, idx) => {
                            if (c.children) {
                                return (
                                    <div className="flex flex-col" key={idx + id}>
                                        <MultiTableThCell {...c} className={cn(styles.minHeight, styles.borderBottom, styles.center)}>
                                            {c.label}
                                        </MultiTableThCell>
                                        <div className="flex">
                                            {c.children.map((i, idx) => {
                                                if (i.children) {
                                                    return (
                                                        <div className="flex flex-col" key={idx + id}>
                                                            <MultiTableThCell {...i} className={cn(styles.minHeight, styles.borderBottom)}>
                                                                {i.label}
                                                            </MultiTableThCell>
                                                            <div className="flex">
                                                                {i.children.map((s, idx) => (
                                                                    <MultiTableThCell {...s} key={idx + id} className={cn(styles.minHeight, styles.borderBottom)}>
                                                                        {s.label}
                                                                    </MultiTableThCell>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    );
                                                } else {
                                                    return (
                                                        <MultiTableThCell {...i} key={idx + id} className={cn(styles.minHeight, styles.borderBottom)}>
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
                                    <MultiTableThCell key={idx + id} {...c} className={cn(styles.minHeight, styles.borderBottom)} innerClassName={styles.innerClassName}>
                                        {c.label}
                                    </MultiTableThCell>
                                );
                            }
                        })}
                    </div>
                    <div>
                        {rows.map((r, idx) => (
                            <div className="flex" key={id + idx}>
                                {r.map((i, idx) => (
                                    <MultiTableTdCell {...i} key={id + idx} className={cn(styles.borderBottom, styles.minHeight)}>
                                        {i.label}
                                    </MultiTableTdCell>
                                ))}
                            </div>
                        ))}
                    </div>
                    <div className="flex">
                        {sums.map((s, idx) => (
                            <MultiTableTdCell key={idx + id} {...s} className={cn(styles.borderBottom, styles.minHeight)}>
                                {s.label}
                            </MultiTableTdCell>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default TableSection;
