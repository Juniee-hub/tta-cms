import React, { SetStateAction, useState } from 'react';
import { cn } from '@/lib/utils';
import Modal from '.';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import TitleLeftTable from '../table/TitleLeftTable/TitleLeftTable';
import TitleTopHeadTableCell from '../table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '../table/titleTopTable/TitleTopTableRowCell';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function SetMeetingModal({ onClose }: Props) {
    const SelectMeetingTable = () => {
        const [num, setNum] = useState('선택');
        const NUM_DROPDOWN_ITEMS = ['전체', '지정한 프로젝트 그룹에 따라 변동'];

        const labelHandler = (label: string, currentValue: string) => {
            return `${currentValue !== label ? currentValue : label}`;
        };

        const TABLE_DATA = [
            {
                title: { width: `w-[140px]`, title: `회의차수` },
                content: <Dropdown label={labelHandler('선택', num)} items={NUM_DROPDOWN_ITEMS} currentValue={num} onChangeValue={(value) => setNum(value)} className="max-w-[200px]" />,
            },
        ];
        return <TitleLeftTable data={TABLE_DATA} variant="gray" />;
    };

    const MeetingScheduleTable = () => {
        const TITLE = `회의일정`;

        const columns = [
            { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },
            { key: 'num', label: '회의차수', width: 'w-full', className: `text-center` },
            { key: 'dateRange', label: '회의기간', width: 'w-full', className: `text-center` },
            { key: 'location', label: '회의장소', width: 'w-[140px]', className: `text-center` },
            { key: 'sort', label: '회의구분/종류', width: 'w-full', className: `text-center` },
            { key: 'content', label: '회의내용', width: 'w-full', className: `text-center` },
        ];

        const mockData = [
            {
                num: '제 000차',
                dateRange: `YYYY-MM-DD ~ YYYY-MM-DD`,
                location: `ETRI`,
                sort: `정기회의 대면회의`,
                content: '표준초안 및 ToR변경논의',
            },
        ];

        const mockDataWithId = mockData.map((item, idx) => ({
            ...item,
            id: '0' + idx,
        }));

        return (
            <>
                <SectionTitle isBorder={false}>{TITLE}</SectionTitle>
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
            </>
        );
    };

    const Content = () => {
        const styles = {
            ctn: `flex flex-col gap-6`,
        };
        return (
            <div className={cn(styles.ctn)}>
                <SelectMeetingTable />
                <MeetingScheduleTable />
            </div>
        );
    };

    const handleSave = () => {
        if (window.confirm('저장하시겠습니까?')) {
            //TODO:  저장 이벤트 추가
        }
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
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSave}>
                    저장
                </Button>
            </>
        );
    };
    return <Modal title="단체표준안 심의 회의 지정" onClose={onClose} width="w-[1268px]" content={<Content />} bottom={<Bottom />} />;
}
