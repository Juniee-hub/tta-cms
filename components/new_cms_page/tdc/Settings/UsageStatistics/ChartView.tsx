'use client';

import { useState } from 'react';
import TabSection from './TabSection';
import TableSection from './TableSection';
import { TapType } from '.';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Button from '@/components/ui/new-cms/Button';
import ExcelIcon from '@/components/icon/new_cms/icon-excel';

//TODO: 실제 타입 정의 필요
interface Props {
    columns: any[];
    datas: any[];
}

const ChartView = ({ columns, datas }: Props) => {
    //TODO: currentTap에 따른 data 변경 필요
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [currentTap, setCurrentTap] = useState<TapType>('일별');

    const onSubmit = () => {};

    return (
        <>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />

            <div className="mt-4 flex h-96 gap-5">
                <section className="h-full w-[670px] bg-blue-200"></section>

                <div className="flex flex-[1_0_0] flex-col gap-5">
                    <section className="flex h-[76px] flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
                        <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                            <FormInputCalendar name="startDate" onChange={(value) => setStartDate(value)} width="w-[283px]" />
                            ~
                            <FormInputCalendar name="endDate" onChange={(value) => setEndDate(value)} width="w-[283px]" />
                            <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                                검색
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" leftIcon={<ExcelIcon />}>
                                엑셀 저장
                            </Button>
                        </div>
                    </section>
                    <div>
                        <div className="border-t border-[#052561]" />
                        <TableSection columns={columns} datas={datas} />
                    </div>
                </div>
            </div>
        </>
    );
};

export default ChartView;
