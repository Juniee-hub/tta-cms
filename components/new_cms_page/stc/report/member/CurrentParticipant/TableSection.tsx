import { useId } from 'react';
import MultiTableThCell from '@/components/new_cms/stc/table/multi/MultiTableThCell';
import MultiTableTdCell from '@/components/new_cms/stc/table/multi/MultiTableTdCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

const TableSection = () => {
    const id = useId();
    const TITLE = `위원회별 참석 현황`;

    const columns = [
        {
            width: `w-[60px]`,
            label: `No`,
            variant: `lightBlue`,
            className: `flex items-center justify-center`,
        },
        {
            width: `w-[300px]`,
            label: `위원회직책`,
            variant: `lightBlue`,
            className: `flex items-center justify-center`,
        },
        {
            width: `w-[180px]`,
            label: `성명`,
            variant: `lightBlue`,
            className: `flex items-center justify-center`,
        },
        {
            width: `w-[180px]`,
            label: `회사명`,
            variant: `lightBlue`,
            className: `flex items-center justify-center`,
        },
        {
            width: `w-[180px]`,
            label: `직위`,
            variant: `lightBlue`,
            className: `flex items-center justify-center`,
        },
        {
            width: `w-[340px]`,
            label: `YYYY.MM.DD`,
            variant: `lightBlue`,
            className: `flex items-center justify-center`,
            children: [
                { width: `w-[calc(340px/2)]`, label: `참석여부`, variant: `lightBlue`, className: `flex items-center justify-center` },
                { width: `w-[calc(340px/2)]`, label: `기고문 제출여부`, variant: `lightBlue`, className: `flex items-center justify-center` },
            ],
        },
        {
            width: `w-[340px]`,
            label: `YYYY.MM.DD`,
            variant: `lightBlue`,
            className: `flex items-center justify-center`,
            children: [
                { width: `w-[calc(340px/2)]`, label: `참석여부`, variant: `lightBlue`, className: `flex items-center justify-center` },
                { width: `w-[calc(340px/2)]`, label: `기고문 제출여부`, variant: `lightBlue`, className: `flex items-center justify-center` },
            ],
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
                width: `w-[300px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `회사명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `교수`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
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
                width: `w-[300px]`,
                label: `부의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `회사명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `교수`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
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
                width: `w-[300px]`,
                label: `부의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `기업명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `박사`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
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
                width: `w-[300px]`,
                label: `간사`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `회사명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `교수`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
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
                width: `w-[300px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `회사명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `교수`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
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
                width: `w-[300px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `회사명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `교수`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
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
                width: `w-[300px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `회사명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `교수`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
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
                width: `w-[300px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `회사명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `교수`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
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
                width: `w-[300px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `회사명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `교수`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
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
                width: `w-[300px]`,
                label: `의장`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `성명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `회사명`,
                variant: `default`,
            },
            {
                width: `w-[180px]`,
                label: `교수`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `O`,
                variant: `default`,
            },
            {
                width: `w-[calc(340px/2)]`,
                label: `X`,
                variant: `default`,
            },
        ],
    ];

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle>{TITLE}</SectionTitle>
            <div className="flex border-b-[1px] border-b-[#e6e8ea]">
                {columns.map((column, idx) => {
                    if (column.children !== undefined) {
                        return (
                            <div className="flex flex-col" key={idx + id + `column-col`}>
                                <MultiTableThCell {...column} className="border-b-[1px] border-b-[#e6e8ea]">
                                    {column.label}
                                </MultiTableThCell>
                                <div className="flex">
                                    {column.children.map((th, idx) => (
                                        <MultiTableThCell {...th} key={idx + id + `th`}>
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
                    <div className="flex border-b-[1px] border-b-[#e6e8ea]" key={idx + id + 'row'}>
                        {row.map((td, idx) => (
                            <MultiTableTdCell {...td} key={idx + id + `td`} className="!py-[14px]">
                                {td.label}
                            </MultiTableTdCell>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TableSection;
