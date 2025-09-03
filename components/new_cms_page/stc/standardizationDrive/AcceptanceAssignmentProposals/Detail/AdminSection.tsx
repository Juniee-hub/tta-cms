'use client';
import { useState } from 'react';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import { RadioInput } from '@/components/new_cms/stc/input/RadioInput';

const TITLE = `관리자용`;

export default function AdminSection() {
    const RADIO_DATA = [
        { value: '웹신청', label: '웹신청' },
        { value: '문서신청', label: '문서신청' },
        { value: '과제계획', label: '과제계획' },
    ];
    const [how, setHow] = useState(RADIO_DATA[0].value);

    const handleChangeValue = (value: string) => {
        setHow(value);
    };
    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `신청방법` },
            content: <RadioInput options={RADIO_DATA} defaultValue={how} name="신청방법" onChange={(value) => handleChangeValue(value)} />,
        },
    ];
    return (
        <div>
            <SectionTitle isSub={true}>{TITLE}</SectionTitle>
            <TitleLeftTable data={TABLE_DATA} />
        </div>
    );
}
