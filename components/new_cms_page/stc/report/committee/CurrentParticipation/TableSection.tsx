import { useId } from 'react';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import MultiTableThCell from '@/components/new_cms/stc/table/multi/MultiTableThCell';
import MultiTableTdCell from '@/components/new_cms/stc/table/multi/MultiTableTdCell';

const TableSection = () => {
    const TITLE = `위원회별 위원 및 위원회 참여 현황`;
    const id = useId();
    const columns = [
        { width: `w-[60px]`, variant: `lightBlue`, label: `No`, className: `flex items-center justify-center` },
        { width: `w-[400px]`, variant: `lightBlue`, label: `위원회명`, className: `flex items-center justify-center` },
        { width: `w-[180px]`, variant: `lightBlue`, label: `위원회코드`, className: `flex items-center justify-center` },
        { width: `w-[180px]`, variant: `lightBlue`, label: `참여기관수`, className: `flex items-center justify-center` },
        { width: `w-[180px]`, variant: `lightBlue`, label: `현재활동위원 수`, className: `flex items-center justify-center` },
        {
            width: `w-[222px]`,
            variant: `lightBlue`,
            label: `회의개최수`,
            className: `flex items-center justify-center border-b-[1px] border-b-[#e6e8ea]`,
            children: [
                { width: `w-[calc(222px/3)]`, variant: `lightBlue`, label: `대면`, className: `flex items-center justify-center h-full` },
                { width: `w-[calc(222px/3)]`, variant: `lightBlue`, label: `서면`, className: `flex items-center justify-center h-full` },
                { width: `w-[calc(222px/3)]`, variant: `lightBlue`, label: `영상\n원격회의`, className: `flex items-center justify-center text-center h-full` },
            ],
        },
        { width: `w-[180px]`, variant: `lightBlue`, label: `평균참석률`, className: `flex items-center justify-center` },
        { width: `w-[180px]`, variant: `lightBlue`, label: `활동중단여부`, className: `flex items-center justify-center` },
    ];
    const rows = [
        [
            {
                width: `w-[60px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[400px]`,
                variant: `default`,
                label: `표준총회`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `TA`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `활동`,
                className: `py-[16px]`,
            },
        ],
        [
            {
                width: `w-[60px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[400px]`,
                variant: `default`,
                label: `표준총회`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `TA`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `활동`,
                className: `py-[16px]`,
            },
        ],
        [
            {
                width: `w-[60px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[400px]`,
                variant: `default`,
                label: `표준총회`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `TA`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `활동`,
                className: `py-[16px]`,
            },
        ],
        [
            {
                width: `w-[60px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[400px]`,
                variant: `default`,
                label: `표준총회`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `TA`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `활동`,
                className: `py-[16px]`,
            },
        ],
        [
            {
                width: `w-[60px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[400px]`,
                variant: `default`,
                label: `표준총회`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `TA`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `활동`,
                className: `py-[16px]`,
            },
        ],
        [
            {
                width: `w-[60px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[400px]`,
                variant: `default`,
                label: `표준총회`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `TA`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `활동`,
                className: `py-[16px]`,
            },
        ],
        [
            {
                width: `w-[60px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[400px]`,
                variant: `default`,
                label: `표준총회`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `TA`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `00`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[calc(222px/3)]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `0`,
                className: `py-[16px]`,
            },
            {
                width: `w-[180px]`,
                variant: `default`,
                label: `활동`,
                className: `py-[16px]`,
            },
        ],
    ];
    const sumsTotal = [
        {
            width: `w-[calc(60px_+_400px_+_180px)]`,
            variant: `deepBlue`,
            label: `계`,
            className: `py-[16px]`,
        },
        {
            width: `w-[180px]`,
            variant: `blue`,
            label: `0000`,
            className: `py-[16px]`,
        },
        {
            width: `w-[180px]`,
            variant: `blue`,
            label: `0000`,
            className: `py-[16px]`,
        },
        {
            width: `w-[calc(222px/3)]`,
            variant: `blue`,
            label: `0`,
            className: `py-[16px]`,
        },
        {
            width: `w-[calc(222px/3)]`,
            variant: `blue`,
            label: `0`,
            className: `py-[16px]`,
        },
        {
            width: `w-[calc(222px/3)]`,
            variant: `blue`,
            label: `0`,
            className: `py-[16px]`,
        },
        {
            width: `w-[180px]`,
            variant: `blue`,
            label: `0`,
            className: `py-[16px]`,
        },
        {
            width: `w-[180px]`,
            variant: `blue`,
            label: ``,
            className: `py-[16px]`,
        },
    ];
    const sumsCommitteeMember = [
        {
            width: `w-[calc(60px_+_400px_+_180px)]`,
            variant: `deepBlue`,
            label: `계(실질 참여기관, 위원)`,
            className: `py-[16px]`,
        },
        {
            width: `w-[180px]`,
            variant: `blue`,
            label: `0000`,
            className: `py-[16px]`,
        },
        {
            width: `w-[180px]`,
            variant: `blue`,
            label: `0000`,
            className: `py-[16px]`,
        },
        {
            width: `w-[calc(222px/3)]`,
            variant: `blue`,
            label: ``,
            className: `py-[16px]`,
        },
        {
            width: `w-[calc(222px/3)]`,
            variant: `blue`,
            label: ``,
            className: `py-[16px]`,
        },
        {
            width: `w-[calc(222px/3)]`,
            variant: `blue`,
            label: ``,
            className: `py-[16px]`,
        },
        {
            width: `w-[180px]`,
            variant: `blue`,
            label: ``,
            className: `py-[16px]`,
        },
        {
            width: `w-[180px]`,
            variant: `blue`,
            label: ``,
            className: `py-[16px]`,
        },
    ];

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle>{TITLE}</SectionTitle>
            <div className="w-full">
                <div className="flex w-full border-b-[1px] border-b-[#d9d9d9]">
                    {columns.map((column, idx) => {
                        if (column.children !== undefined) {
                            return (
                                <div className="flex flex-col" key={idx + id}>
                                    <MultiTableThCell key={idx + id + column.label} {...column}>
                                        {column.label}
                                    </MultiTableThCell>
                                    <div className="flex items-center">
                                        {column.children.map((item, idx) => (
                                            <MultiTableThCell key={idx + id + item.label} {...item}>
                                                {item.label}
                                            </MultiTableThCell>
                                        ))}
                                    </div>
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
                <div className="w-full">
                    {rows.map((row, idx) => (
                        <div key={idx + id + 'row'} className="flex w-full border-b-[1px] border-b-[#d9d9d9]">
                            {row.map((td, idx) => (
                                <MultiTableTdCell {...td} key={idx + id + 'td'}>
                                    {td.label}
                                </MultiTableTdCell>
                            ))}
                        </div>
                    ))}
                </div>
                <div className="flex w-full border-b-[1px] border-b-[#d9d9d9]">
                    {sumsTotal.map((row, idx) => (
                        <MultiTableTdCell {...row} key={idx + id + 'sumTotal row'}>
                            {row.label}
                        </MultiTableTdCell>
                    ))}
                </div>
                <div className="flex w-full border-b-[1px] border-b-[#d9d9d9]">
                    {sumsCommitteeMember.map((row, idx) => (
                        <MultiTableTdCell {...row} key={idx + id + 'sumTotal row'}>
                            {row.label}
                        </MultiTableTdCell>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TableSection;
