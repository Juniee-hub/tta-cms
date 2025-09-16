import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';
import { useId } from 'react';
import MultiTableThCell from '@/components/new_cms/stc/table/multi/MultiTableThCell';
import MultiTableTdCell from '@/components/new_cms/stc/table/multi/MultiTableTdCell';
import { cn } from '@/lib/utils';
import { s } from '@fullcalendar/core/internal-common';

const TableSection = () => {
    const id = useId();

    const styles = {
        center: `h-auto items-center`,
        innerClassName: `h-full`,
        borderBottom: ` border-b border-solid border-[#e6e8ea]`,
        minHeight: `min-h-[48px]`,
    };
    const handleSaveExcel = () => {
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

    const rows = [
        [
            {
                variant: `default`,
                width: `w-[350px]`,
                label: `지능정보기반 기술위원회`,
            },
            {
                variant: `default`,
                width: `w-[230px]`,
                label: `TC010`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
        ],
        [
            {
                variant: `default`,
                width: `w-[350px]`,
                label: `이동통신 기술위원회`,
            },
            {
                variant: `default`,
                width: `w-[230px]`,
                label: `TC011`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
        ],
        [
            {
                variant: `default`,
                width: `w-[350px]`,
                label: `통신망 기술위원회`,
            },
            {
                variant: `default`,
                width: `w-[230px]`,
                label: `TC2`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
        ],
        [
            {
                variant: `default`,
                width: `w-[350px]`,
                label: `ICT 융합 기술위원회`,
            },
            {
                variant: `default`,
                width: `w-[230px]`,
                label: `TC4`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
        ],
        [
            {
                variant: `default`,
                width: `w-[350px]`,
                label: `소프트웨어/콘텐츠 기술위원회`,
            },
            {
                variant: `default`,
                width: `w-[230px]`,
                label: `TC6`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
        ],
        [
            {
                variant: `default`,
                width: `w-[350px]`,
                label: `방송 기술위원회`,
            },
            {
                variant: `default`,
                width: `w-[230px]`,
                label: `TC8`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
        ],
        [
            {
                variant: `default`,
                width: `w-[350px]`,
                label: `전파/무선통신 기술위원회`,
            },
            {
                variant: `default`,
                width: `w-[230px]`,
                label: `TC9`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[150px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
            {
                variant: `default`,
                width: `w-[100px]`,
                label: `0`,
            },
        ],
    ];

    const sums = [
        {
            variant: `deepBlue`,
            width: `w-[580px]`,
            label: `총계`,
            textClassName: `font-bold`,
        },
        {
            variant: `blue`,
            width: `w-[150px]`,
            label: `0`,
            textClassName: `font-bold`,
        },
        {
            variant: `blue`,
            width: `w-[150px]`,
            label: `0`,
            textClassName: `font-bold`,
        },
        {
            variant: `blue`,
            width: `w-[100px]`,
            label: `0`,
            textClassName: `font-bold`,
        },
        {
            variant: `blue`,
            width: `w-[100px]`,
            label: `0`,
            textClassName: `font-bold`,
        },
        {
            variant: `blue`,
            width: `w-[100px]`,
            label: `0`,
            textClassName: `font-bold`,
        },
        {
            variant: `blue`,
            width: `w-[100px]`,
            label: `0`,
            textClassName: `font-bold`,
        },
        {
            variant: `blue`,
            width: `w-[100px]`,
            label: `0`,
            textClassName: `font-bold`,
        },
        {
            variant: `blue`,
            width: `w-[100px]`,
            label: `0`,
            textClassName: `font-bold`,
        },
        {
            variant: `blue`,
            width: `w-[100px]`,
            label: `0`,
            textClassName: `font-bold`,
        },
    ];
    return (
        <>
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex items-center justify-end gap-[10px]">
                    <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleSaveExcel}>
                        <Image src="/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} />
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
