import { cn } from '@/lib/utils';
import { useId } from 'react';
import MultiTableThCell from '@/components/new_cms/stc/table/multi/MultiTableThCell';
import MultiTableTdCell from '@/components/new_cms/stc/table/multi/MultiTableTdCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

const TableSection = () => {
    const id = useId();
    const columns = [
        {
            width: `w-[60px]`,
            label: `No`,
            variant: `lightBlue`,
            className: `flex justify-center items-center`,
        },
        {
            width: `w-[400px]`,
            label: `위원회직책`,
            variant: `lightBlue`,
            className: `flex justify-center items-center`,
        },
        {
            width: `w-[180px]`,
            label: `성명`,
            variant: `lightBlue`,
            className: `flex justify-center items-center`,
        },

        {
            width: `w-[222px]`,
            label: `소속기관`,
            variant: `lightBlue`,
            children: [
                {
                    width: `w-[222px]`,
                    label: `부서명`,
                    variant: `lightBlue`,
                },
            ],
        },
        {
            width: `w-[180px]`,
            label: `자격여부`,
            variant: `lightBlue`,
            className: `flex justify-center items-center`,
        },
        {
            width: `w-[180px]`,
            label: `기고서 제출`,
            variant: `lightBlue`,
            className: `flex justify-center items-center`,
        },
        {
            width: `w-[180px]`,
            label: `서명`,
            variant: `lightBlue`,
            className: `flex justify-center items-center`,
        },
        {
            width: `w-[180px]`,
            label: `비고 (수당 O,X)`,
            variant: `lightBlue`,
            className: `flex justify-center items-center`,
        },
    ];

    const rows = [
        [
            {
                width: `w-[60px]`,
                label: `00`,
                variant: `default`,
            },

            {
                width: `w-[400px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            [
                {
                    width: `w-[222px]`,
                    label: `기관`,
                    variant: `default`,
                },
                {
                    width: `w-[222px]`,
                    label: `부서명`,
                    variant: `default`,
                },
            ],
            {
                width: `w-[180px]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `Y/N`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: ``,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: ``,
                variant: `default`,
            },
        ],
        [
            {
                width: `w-[60px]`,
                label: `00`,
                variant: `default`,
            },

            {
                width: `w-[400px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            [
                {
                    width: `w-[222px]`,
                    label: `기관`,
                    variant: `default`,
                },
                {
                    width: `w-[222px]`,
                    label: `부서명`,
                    variant: `default`,
                },
            ],
            {
                width: `w-[180px]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `Y/N`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: ``,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: ``,
                variant: `default`,
            },
        ],
        [
            {
                width: `w-[60px]`,
                label: `00`,
                variant: `default`,
            },

            {
                width: `w-[400px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            [
                {
                    width: `w-[222px]`,
                    label: `기관`,
                    variant: `default`,
                },
                {
                    width: `w-[222px]`,
                    label: `부서명`,
                    variant: `default`,
                },
            ],
            {
                width: `w-[180px]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `Y/N`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: ``,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: ``,
                variant: `default`,
            },
        ],
        [
            {
                width: `w-[60px]`,
                label: `00`,
                variant: `default`,
            },

            {
                width: `w-[400px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            [
                {
                    width: `w-[222px]`,
                    label: `기관`,
                    variant: `default`,
                },
                {
                    width: `w-[222px]`,
                    label: `부서명`,
                    variant: `default`,
                },
            ],
            {
                width: `w-[180px]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `Y/N`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: ``,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: ``,
                variant: `default`,
            },
        ],
        [
            {
                width: `w-[60px]`,
                label: `00`,
                variant: `default`,
            },

            {
                width: `w-[400px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            [
                {
                    width: `w-[222px]`,
                    label: `기관`,
                    variant: `default`,
                },
                {
                    width: `w-[222px]`,
                    label: `부서명`,
                    variant: `default`,
                },
            ],
            {
                width: `w-[180px]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `Y/N`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: ``,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: ``,
                variant: `default`,
            },
        ],
    ];
    const sums = [
        {
            width: `w-[180px]`,
            label: `합계`,
            variant: `deepBlue`,
        },
        {
            width: `w-[calc(180px*3)]`,
            label: `Y/N`,
            variant: `blue`,
        },
    ];
    const TITLE = `위원회명 참가자 명단(PG000)`;

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle button={<p className="text-right text-[15px]  font-medium text-[#6d7882]">제 00차 정기회의 날짜 : YYYY-MM-DD</p>}>{TITLE}</SectionTitle>
            <div className="flex border-b-[1px] border-b-[#e6e8ea]">
                {columns.map((column, idx) => {
                    if (column.children !== undefined) {
                        return (
                            <div className={cn('flex flex-col', column.width)} key={idx + id + column.label}>
                                <MultiTableThCell {...column} className="border-b-[1px] border-b-[#e6e8ea]">
                                    {column.label}
                                </MultiTableThCell>
                                {column.children.map((item, idx) => (
                                    <MultiTableThCell key={idx + id + item.label} {...item}>
                                        {item.label}
                                    </MultiTableThCell>
                                ))}
                            </div>
                        );
                    } else {
                        return (
                            <MultiTableThCell key={idx + id + column.label} {...column}>
                                {column.label}
                            </MultiTableThCell>
                        );
                    }
                })}
            </div>
            <div className="flex flex-col">
                {rows.map((row, idx) => (
                    <div className="flex border-b-[1px] border-b-[#e6e8ea]" key={idx + id + 'row'}>
                        {row.map((td, idx) => {
                            if (Array.isArray(td)) {
                                return (
                                    <div className="flex flex-col" key={idx + id + 'td-col'}>
                                        {td.map((cell, idx) => (
                                            <MultiTableTdCell
                                                key={idx + id + 'td-col-cell'}
                                                {...cell}
                                                className={cn(idx === td.length - 1 ? '!border-r-[1px] border-r-[#e6e8ea]' : 'border-b-[1px] border-b-[#e6e8ea]')}
                                            >
                                                {cell.label}
                                            </MultiTableTdCell>
                                        ))}
                                    </div>
                                );
                            } else {
                                return (
                                    <MultiTableTdCell key={idx + id + 'td'} {...td}>
                                        {td.label}
                                    </MultiTableTdCell>
                                );
                            }
                        })}
                    </div>
                ))}
            </div>
            <div className="flex justify-end border-b-[1px] border-b-[#e6e8ea]">
                {sums.map((td, idx) => (
                    <MultiTableTdCell {...td} key={idx + id + `sum-td`} className="!py-[12.5px]">
                        {td.label}
                    </MultiTableTdCell>
                ))}
            </div>
        </section>
    );
};

export default TableSection;
