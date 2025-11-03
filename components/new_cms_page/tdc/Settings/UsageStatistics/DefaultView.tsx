'use client';

import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { SETTINGS } from '@/lib/data/tdc/dropdown';
import { DatePicker, Empty } from 'antd';
import locale from 'antd/es/date-picker/locale/ko_KR';
import { Dayjs } from 'dayjs';
import { useState } from 'react';
import { TapType } from '.';
import TableSection from './TableSection';
import TabSection from './TabSection';
import 'dayjs/locale/ko';
import './ChartView.css';

//TODO: 실제 타입 정의 필요
interface Props {
    columns: any[];
    datas: any;
    descriptions?: string[];
    label: string;
    startValue?: Dayjs | null;
    onStartChange?: (v: Dayjs | null) => void;
}

const DefaultView = ({ columns, datas, descriptions, label, startValue, onStartChange }: Props) => {
    //TODO: currentTap에 따른 data 변경 필요
    const [date, setDate] = useState<Date | null>(null);
    const [currentTap, setCurrentTap] = useState<TapType>('일별');
    const [currentHasTermNumber, setCurrentHasTermNumber] = useState<string>('용어번호 있음');
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [renderCount, setRenderCount] = useState<number>(10);
    const [totalCount, setTotalCount] = useState<number>(30);

    const defaultOptions = {
        hasAllTap: false,
        hasPagination: false,
        isFullHeight: false,
        hasDropdown: false,
    };

    const detailOptions = {
        popularSearchValue: {
            ...defaultOptions,
        },
        viewCount: {
            ...defaultOptions,
            hasAllTap: true,
            isFullHeight: true,
            // hasPagination: true,
        },
        frequencyCount: {
            ...defaultOptions,
            hasDropdown: true,
            isFullHeight: true,
        },
    };

    const onSubmit = () => {};

    return (
        <>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} hasAllTap={detailOptions[label].hasAllTap} />
            <div className={`${detailOptions[label].isFullHeight ? 'h-[624px]' : 'h-96'} mt-4 flex gap-5`}>
                <section className="flex flex-[1_0_0] flex-col gap-5">
                    <section className="flex h-[76px] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
                        <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                            <DatePicker locale={locale} className="h-[44px] w-[283px]" placeholder="시작일" value={startValue} onChange={onStartChange} format="YYYY-MM-DD" allowClear />
                            {detailOptions[label].hasDropdown && (
                                <Dropdown label={currentHasTermNumber} width="w-[200px]" items={SETTINGS.HAS_TERM_NUMBER} currentValue={currentHasTermNumber} onChangeValue={setCurrentHasTermNumber} />
                            )}
                            <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                                검색
                            </Button>
                        </div>
                        {/*<Button width="w-[120px]" fontWeight="bold" leftIcon={<ExcelIcon />}>*/}
                        {/*    엑셀 저장*/}
                        {/*</Button>*/}
                    </section>
                    <div>
                        <div className="border-t border-[#052561]" />
                        {datas?.length > 0 && <TableSection columns={columns} datas={datas} height={detailOptions[label].isFullHeight ? 'h-[528px]' : 'h-72'} />}
                        {datas?.length < 1 && <Empty />}
                    </div>
                </section>
            </div>
            {descriptions && (
                <div className="flex flex-col gap-1">
                    {descriptions.map((description) => (
                        <p key={description} className="font-medium text-[#1E2124]">
                            {description}
                        </p>
                    ))}
                </div>
            )}
            {detailOptions[label].hasPagination && (
                <section className="mt-6 flex items-center justify-center self-stretch">
                    <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={setCurrentPage} renderCount={renderCount} />
                </section>
            )}
        </>
    );
};

export default DefaultView;
