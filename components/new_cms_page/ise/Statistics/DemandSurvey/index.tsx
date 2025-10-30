'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import Button from '@/components/ui/new-cms/Button';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

interface Props {
    title: string;
}

//TODO: 추후 통계 영역 크기 지정 및 통계 api 연결 필요
const StatisticsDemandSurvey = ({ title }: Props) => {
    const [date, setDate] = useState({
        startDate: '',
        endDate: '',
    });

    return (
        <>
            <Title>{title} 통계</Title>
            <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
                <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                    <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                    <div className="flex items-center gap-[10px]">
                        <FormInputCalendar name="startDate" onChange={(value) => setDate({ ...date, startDate: value.toISOString().split('T')[0] })} width="w-[250px]" />
                        ~
                        <FormInputCalendar name="endDate" onChange={(value) => setDate({ ...date, endDate: value.toISOString().split('T')[0] })} width="w-[250px]" />
                    </div>
                    <Button width="w-[86px]" variant="navy" fontWeight="bold">
                        검색
                    </Button>
                </div>
            </section>
            <section className=""></section>
        </>
    );
};

export default StatisticsDemandSurvey;
