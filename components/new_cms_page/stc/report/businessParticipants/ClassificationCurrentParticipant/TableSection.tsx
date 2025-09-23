import { cn } from '@/lib/utils';
import { useId } from 'react';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import MultiTableThCell from '@/components/new_cms/stc/table/multi/MultiTableThCell';
import MultiTableTdCell from '@/components/new_cms/stc/table/multi/MultiTableTdCell';

const TableSection = () => {
    const TITLE = `참가구분별/업체구분별 참가현황`;

    const id = useId();
    const columns = [
        { width: `min-w-[150px] w-[150px]`, label: `구분`, variant: `lightBlue`, className: `flex items-center justify-center` },
        {
            width: `w-[357.5px]`,
            label: `정회원사`,
            variant: `lightBlue`,
            children: [
                { width: `w-[calc(357.5px/2)]`, label: `참가사`, variant: `lightBlue` },
                { width: `w-[calc(357.5px/2)]`, label: `참여위원`, variant: `lightBlue` },
            ],
        },
        {
            width: `w-[357.5px]`,
            label: `협력회원사`,
            variant: `lightBlue`,
            children: [
                { width: `w-[calc(357.5px/2)]`, label: `참가사`, variant: `lightBlue` },
                { width: `w-[calc(357.5px/2)]`, label: `참여위원`, variant: `lightBlue` },
            ],
        },
        {
            width: `w-[357.5px]`,
            label: `준회원사`,
            variant: `lightBlue`,
            children: [
                { width: `w-[calc(357.5px/2)]`, label: `참가사`, variant: `lightBlue` },
                { width: `w-[calc(357.5px/2)]`, label: `참여위원`, variant: `lightBlue` },
            ],
        },
        {
            width: `w-[357.5px]`,
            label: `계`,
            variant: `deepBlue`,
            children: [
                { width: `w-[calc(357.5px/2)]`, label: `참가사`, variant: `deepBlue` },
                { width: `w-[calc(357.5px/2)]`, label: `참여위원`, variant: `deepBlue` },
            ],
        },
    ];

    const rows = [
        [
            {
                width: `w-[150px]`,
                variant: `default`,
                label: `통신사업자`,
                className: `justify-start`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `000`,
            },
        ],
        [
            {
                width: `w-[150px]`,
                variant: `default`,
                label: `일반업체`,
                className: `justify-start`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `000`,
            },
        ],
        [
            {
                width: `w-[150px]`,
                variant: `default`,
                label: `협/단체`,
                className: `justify-start`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `000`,
            },
        ],
        [
            {
                width: `w-[150px]`,
                variant: `default`,
                label: `연구소`,
                className: `justify-start`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `000`,
            },
        ],
        [
            {
                width: `w-[150px]`,
                variant: `default`,
                label: `대학`,
                className: `justify-start`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `000`,
            },
        ],
        [
            {
                width: `w-[150px]`,
                variant: `default`,
                label: `정부 공공기관`,
                className: `justify-start`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `000`,
            },
        ],
        [
            {
                width: `w-[150px]`,
                variant: `default`,
                label: `방송사`,
                className: `justify-start`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `000`,
            },
        ],
        [
            {
                width: `w-[150px]`,
                variant: `default`,
                label: `외국업체`,
                className: `justify-start`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `000`,
            },
        ],
        [
            {
                width: `w-[150px]`,
                variant: `default`,
                label: `기타`,
                className: `justify-start`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `default`,
                label: `000`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `0`,
            },
            {
                width: `w-[calc(357.5px/2)]`,
                variant: `blue`,
                label: `000`,
            },
        ],
    ];

    const sums = [
        {
            width: `w-[150px]`,
            variant: `deepBlue`,
            label: `계`,
            className: `justify-start`,
        },
        {
            width: `w-[calc(357.5px/2)]`,
            variant: `blue`,
            label: `0`,
        },
        {
            width: `w-[calc(357.5px/2)]`,
            variant: `blue`,
            label: `000`,
        },
        {
            width: `w-[calc(357.5px/2)]`,
            variant: `blue`,
            label: `0`,
        },
        {
            width: `w-[calc(357.5px/2)]`,
            variant: `blue`,
            label: `000`,
        },
        {
            width: `w-[calc(357.5px/2)]`,
            variant: `blue`,
            label: `0`,
        },
        {
            width: `w-[calc(357.5px/2)]`,
            variant: `blue`,
            label: `000`,
        },
        {
            width: `w-[calc(357.5px/2)]`,
            variant: `blue`,
            label: `0`,
        },
        {
            width: `w-[calc(357.5px/2)]`,
            variant: `blue`,
            label: `000`,
        },
    ];

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle>{TITLE}</SectionTitle>
            <div className="flex w-full">
                {columns.map((column, idx) => {
                    if (column.children !== undefined) {
                        return (
                            <div className="flex flex-col" key={idx + id + `column-col`}>
                                <MultiTableThCell {...column} className="border-b-[1px] border-b-[#e6e8ea]">
                                    {column.label}
                                </MultiTableThCell>
                                <div className="flex">
                                    {column.children.map((th, idx) => (
                                        <MultiTableThCell {...th} key={id + idx + `th`}>
                                            {th.label}
                                        </MultiTableThCell>
                                    ))}
                                </div>
                            </div>
                        );
                    } else {
                        return (
                            <MultiTableThCell key={idx + id + `column`} {...column}>
                                {column.label}
                            </MultiTableThCell>
                        );
                    }
                })}
            </div>
            <div>
                {rows.map((row, idx) => (
                    <div className="flex border-b-[1px] border-b-[#e6e8ea]" key={idx + id + `row`}>
                        {row.map((td, idx) => (
                            <MultiTableTdCell key={idx + id + `td`} {...td} className={cn(td.className, 'h-[48px]')}>
                                {td.label}
                            </MultiTableTdCell>
                        ))}
                    </div>
                ))}
            </div>
            <div className="flex border-b-[1px] border-b-[#e6e8ea]">
                {sums.map((td, idx) => (
                    <MultiTableTdCell key={idx + id + `td`} {...td} className={cn(td.className, 'h-[48px]')}>
                        {td.label}
                    </MultiTableTdCell>
                ))}
            </div>
        </section>
    );
};

export default TableSection;
