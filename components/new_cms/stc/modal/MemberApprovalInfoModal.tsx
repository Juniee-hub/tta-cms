import React, { SetStateAction, useState } from 'react';
import { cn } from '@/lib/utils';
import Modal from '.';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import TitleLeftTable from '../table/TitleLeftTable/TitleLeftTable';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

export default function MemberApprovalInfoModal({ onClose }: Props) {
    const SelectMeetingTable = () => {
        const [cc, setCc] = useState('선택');
        const CC_DROPDOWN_ITEMS = ['전체', '운영위원회', '전략계획위원회', '프로젝트조정위원회', '관련 정보통신용어표준화위원회'];

        const [group, setGroup] = useState('선택');
        const GROUP_DROPDOWN_ITEMS = ['전체', '지정한 운영위원회에 따라 변동'];
        const [num, setNum] = useState('선택');
        const NUM_DROPDOWN_ITEMS = ['전체', '지정한 프로젝트 그룹에 따라 변동'];

        const labelHandler = (label: string, currentValue: string) => {
            return `${currentValue !== label ? currentValue : label}`;
        };

        const TABLE_DATA = [
            {
                title: { width: `w-[140px]`, title: `CC 지정` },
                content: <Dropdown label={labelHandler('선택', cc)} items={CC_DROPDOWN_ITEMS} currentValue={cc} onChangeValue={(value) => setCc(value)} className="max-w-[500px]" />,
            },
            {
                title: { width: `w-[140px]`, title: `프로젝트 그룹` },
                content: <Dropdown label={labelHandler('선택', group)} items={GROUP_DROPDOWN_ITEMS} currentValue={group} onChangeValue={(value) => setGroup(value)} className="max-w-[500px]" />,
            },
            {
                title: { width: `w-[140px]`, title: `회의차수` },
                content: <Dropdown label={labelHandler('선택', num)} items={NUM_DROPDOWN_ITEMS} currentValue={num} onChangeValue={(value) => setNum(value)} className="max-w-[500px]" />,
            },
        ];
        return <TitleLeftTable data={TABLE_DATA} variant="blue" />;
    };

    const Content = () => {
        const styles = {
            ctn: `flex flex-col gap-6`,
        };
        return (
            <div className={cn(styles.ctn)}>
                <SelectMeetingTable />
            </div>
        );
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
            </>
        );
    };

    return <Modal title="" onClose={onClose} width="w-[1268px]" content={<Content />} bottom={<Bottom />} />;
}
