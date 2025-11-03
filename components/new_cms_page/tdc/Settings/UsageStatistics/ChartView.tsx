'use client';

import Button from '@/components/ui/new-cms/Button';
import { Pie } from '@ant-design/plots';
import { DatePicker, Empty } from 'antd';
import locale from 'antd/es/date-picker/locale/ko_KR';
import dayjs, { Dayjs } from 'dayjs';
import TableSection from './TableSection';
import TabSection from './TabSection';
import 'dayjs/locale/ko';
import './ChartView.css';

export type TapType = '일별' | '주별' | '월별' | '연별' | '전체';

interface Props {
    columns: any[];
    datas: any;
    currentTap?: TapType;
    onTapChange?: (tap: TapType) => void;
    onSearch?: (payload: { from?: string | null; to?: string | null }) => void;

    // 🔹 DatePicker 완전 controlled
    startValue?: Dayjs | null;
    endValue?: Dayjs | null;
    onStartChange?: (v: Dayjs | null) => void;
    onEndChange?: (v: Dayjs | null) => void;
    disableStart?: (d: Dayjs) => boolean;
    disableEnd?: (d: Dayjs) => boolean;
}

const ChartView = ({ columns, datas, currentTap = '일별', onTapChange, onSearch, startValue = null, endValue = null, onStartChange, onEndChange, disableStart, disableEnd }: Props) => {
    const onSubmit = () => {
        const from = startValue ? dayjs(startValue).format('YYYY-MM-DD') : null;
        const to = endValue ? dayjs(endValue).format('YYYY-MM-DD') : null;
        onSearch?.({ from, to });
    };

    const config = {
        data: datas?.map((data: any) => ({
            type: data.dateLabel ?? data.date,
            접속자수: data.count,
        })),
        angleField: '접속자수',
        colorField: 'type',
        label: { text: ({ type }: { type: string }) => `${type}`, position: 'outside' as const },
        legend: { color: { title: false, position: 'right' as const, rowPadding: 5 } },
    };

    return (
        <>
            <TabSection currentTap={currentTap} onTapChange={onTapChange ?? (() => {})} />

            <div className="mt-4 flex h-96 gap-5">
                <section className="h-full w-[670px]">{datas?.length > 0 ? <Pie {...config} /> : <Empty />}</section>

                <div className="flex flex-[1_0_0] flex-col gap-5">
                    <section className="flex h-[76px] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
                        <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                            <DatePicker
                                locale={locale}
                                className="h-[44px] w-[283px]"
                                placeholder="시작일"
                                value={startValue}
                                onChange={onStartChange}
                                format="YYYY-MM-DD"
                                allowClear
                                disabledDate={disableStart}
                            />
                            ~
                            <DatePicker
                                locale={locale}
                                className="h-[44px] w-[283px]"
                                placeholder="종료일"
                                value={endValue}
                                onChange={onEndChange}
                                format="YYYY-MM-DD"
                                allowClear
                                disabledDate={disableEnd}
                            />
                            <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                                검색
                            </Button>
                            {/*<Button width="w-[120px]" fontWeight="bold" leftIcon={<ExcelIcon />}>*/}
                            {/*    엑셀 저장*/}
                            {/*</Button>*/}
                        </div>
                    </section>

                    <div>
                        <div className="border-t border-[#052561]" />
                        {datas?.length > 0 ? <TableSection columns={columns} datas={datas} /> : <Empty />}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ChartView;
