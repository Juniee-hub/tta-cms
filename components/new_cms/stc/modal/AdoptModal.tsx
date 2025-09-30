import React, { SetStateAction, useState } from 'react';
import { cn } from '@/lib/utils';
import Modal from './Modal';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import { SectionTitle } from '@/components/new_cms/stc/text';
import { TitleLeftTable } from '@/components/new_cms/stc/table';
import TitleTopHeadTableCell from '../table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '../table/titleTopTable/TitleTopTableRowCell';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function AdoptModal({ onClose }: Props) {
    const ListTable = () => {
        const columns = [
            { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },
            { key: 'taskNum', label: '제안번호', width: 'w-full', className: `text-center` },
            { key: 'title', label: '제안표준명', width: 'w-full', className: `text-center` },
            { key: 'org', label: '관련 표준화위원회', width: 'w-full', className: `text-center` },
            { key: 'status', label: '쳬택처리', width: 'w-[100px]', className: `text-center` },
            { key: 'proposalNum', label: '과제번호', width: 'w-full', className: `text-center` },
        ];

        const mockData = [
            {
                taskNum: '00000000',
                title: `제안표준명`,
                org: `관련 표준화위원회`,
                status: `Y`,
                proposalNum: '0000-0000',
            },
            {
                taskNum: '00000000',
                title: `제안표준명`,
                org: `관련 표준화위원회`,
                status: `Y`,
                proposalNum: '0000-0000',
            },
            {
                taskNum: '00000000',
                title: `제안표준명`,
                org: `관련 표준화위원회`,
                status: `Y`,
                proposalNum: '0000-0000',
            },
            {
                taskNum: '00000000',
                title: `제안표준명`,
                org: `관련 표준화위원회`,
                status: `Y`,
                proposalNum: '0000-0000',
            },
        ];

        const mockDataWithId = mockData.map((item, idx) => ({
            ...item,
            id: '0' + (idx + 1),
        }));

        return (
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] ">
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
        );
    };

    const SelectMeetingTable = () => {
        const [cc, setCc] = useState('선택');
        const CC_DROPDOWN_ITEMS = ['전체', '운영위원회', '전략계획위원회', '프로젝트조정위원회', '관련 정보통신용어표준화위원회'];

        const [group, setGroup] = useState('선택');
        const GROUP_DROPDOWN_ITEMS = ['전체', '지정한 운영위원회에 따라 변동'];
        const [num, setNum] = useState('선택');
        const NUM_DROPDOWN_ITEMS = ['전체', '지정한 프로젝트 그룹에 따라 변동'];

        const onChangeDropdownLabel = (label: string, currentValue: string) => {
            return `${currentValue !== label ? currentValue : label}`;
        };

        const TITLE = `과제 채택 회의 지정`;
        const TABLE_DATA = [
            {
                title: { width: `w-[140px]`, title: `CC 지정` },
                content: <Dropdown label={onChangeDropdownLabel('선택', cc)} items={CC_DROPDOWN_ITEMS} currentValue={cc} onChangeValue={(value) => setCc(value)} className="max-w-[500px]" />,
            },
            {
                title: { width: `w-[140px]`, title: `프로젝트 그룹` },
                content: (
                    <Dropdown label={onChangeDropdownLabel('선택', group)} items={GROUP_DROPDOWN_ITEMS} currentValue={group} onChangeValue={(value) => setGroup(value)} className="max-w-[500px]" />
                ),
            },
            {
                title: { width: `w-[140px]`, title: `회의차수` },
                content: <Dropdown label={onChangeDropdownLabel('선택', num)} items={NUM_DROPDOWN_ITEMS} currentValue={num} onChangeValue={(value) => setNum(value)} className="max-w-[500px]" />,
            },
        ];
        return (
            <div>
                <SectionTitle>{TITLE}</SectionTitle>
                <TitleLeftTable data={TABLE_DATA} variant="gray" />
            </div>
        );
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
            id: '0' + (idx + 1),
        }));

        return (
            <>
                <SectionTitle>{TITLE}</SectionTitle>
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] ">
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
                <ListTable />
                <SelectMeetingTable />
                <MeetingScheduleTable />
            </div>
        );
    };

    const onClickSaveButton = () => {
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
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton}>
                    저장
                </Button>
            </>
        );
    };
    return <Modal title="과제 채택 처리" onClose={onClose} width="w-[1268px]" content={<Content />} bottom={<Bottom />} />;
}
