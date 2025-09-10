import React from 'react';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';

export default function MeetingScheduleTableSection() {
    const TITLE = `회의일정`;

    const columns = [
        { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },
        { key: 'num', label: '회의차수', width: 'w-[140px]', className: `text-center` },
        { key: 'dateRange', label: '회의기간', width: 'w-full', className: `text-center` },
        { key: 'location', label: '회의장소', width: 'w-full', className: `text-center` },
        { key: 'sort', label: '회의구분/종류', width: 'w-[240px]', className: `text-center` },
        { key: 'content', label: '회의내용', width: 'w-full', className: `text-center` },
    ];

    const mockData = [
        {
            num: '제 000차',
            dateRange: `YYYY-MM-DD ~ YYYY-MM-DD`,
            location: `엘타워 본관 5층 오르체홀`,
            sort: `정기회의 / 대면회의`,
            content: 'TTA표준채택 등',
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    return (
        <div className={`flex flex-col gap-[15px]`}>
            <SectionTitle isBorder={false} className="text-[17px] font-bold">
                {TITLE}
            </SectionTitle>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => {
                            return (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                    {column.label}
                                </TitleTopHeadTableCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockDataWithId.map((data, idx) => {
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                    })}
                </tbody>
            </table>
        </div>
    );
}
