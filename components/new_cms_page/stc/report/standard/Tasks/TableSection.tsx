import { useId } from 'react';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import MultiTableThCell from '@/components/new_cms/stc/table/multi/MultiTableThCell';
import MultiTableTdCell from '@/components/new_cms/stc/table/multi/MultiTableTdCell';

const TableSection = () => {
    const TITLE = `표준 및 표준화과제`;
    const id = useId();
    const columns = [
        [
            { width: `w-[278px]`, variant: `lightGray`, label: `구분`, innerClassName: `justify-end` },
            { width: `w-[278px]`, variant: `deepBlue`, label: `위원회`, innerClassName: `justify-start` },
        ],
        { width: `w-full`, variant: `lightGray`, label: `제정표준`, className: `flex items-center justify-center` },
        { width: `w-full`, variant: `lightGray`, label: `개정표준`, className: `flex items-center justify-center` },
        { width: `w-full`, variant: `lightGray`, label: `폐지표준`, className: `flex items-center justify-center` },
        { width: `w-full`, variant: `lightGray`, label: `기술보고서`, className: `flex items-center justify-center` },
        { width: `w-[186px] min-w-[186px]`, variant: `deepBlue`, label: `총계`, className: `flex items-center justify-center` },
    ];
    const rows = [
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `blue`,
                label: `SPC`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `0`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `lightBlue`,
                label: `SPC`,
                className: `py-[12.5px] px-[75px] justify-end`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `blue`,
                label: `TC2`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `lightBlue`,
                label: `PG201`,
                className: `py-[12.5px] px-[75px] justify-end`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `lightBlue`,
                label: `PG214`,
                className: `py-[12.5px] px-[75px] justify-end`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `lightBlue`,
                label: `PG216`,
                className: `py-[12.5px] px-[75px] justify-end`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `lightBlue`,
                label: `PG218`,
                className: `py-[12.5px] px-[75px] justify-end`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `lightBlue`,
                label: `PG221`,
                className: `py-[12.5px] px-[75px] justify-end`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `lightBlue`,
                label: `PG224`,
                className: `py-[12.5px] px-[75px] justify-end`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `lightBlue`,
                label: `PG225`,
                className: `py-[12.5px] px-[75px] justify-end`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `-`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `blue`,
                label: `TC4`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
        [
            {
                width: `w-[278px] min-w-[278px]`,
                variant: `lightBlue`,
                label: `PG409`,
                className: `py-[12.5px] px-[75px] justify-end`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-full`,
                variant: `default`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
            {
                width: `w-[186px] min-w-[186px]`,
                variant: `blue`,
                label: `00`,
                className: `py-[12.5px] px-[75px]`,
            },
        ],
    ];

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle>{TITLE}</SectionTitle>
            <div className="w-full">
                <div className="flex w-full border-b-[1px] border-b-[#d9d9d9]">
                    {columns.map((item, idx) => {
                        if (Array.isArray(item)) {
                            return (
                                <div className="flex flex-col" key={idx + id}>
                                    {item.map((v, idx) => (
                                        <MultiTableThCell key={idx + id + v.label} {...v}>
                                            {v.label}
                                        </MultiTableThCell>
                                    ))}
                                </div>
                            );
                        } else {
                            return (
                                <MultiTableThCell key={idx + id + item.label} {...item}>
                                    {item.label}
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
            </div>
        </section>
    );
};

export default TableSection;
