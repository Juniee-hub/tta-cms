'use client';

import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { ConfigProvider, DatePicker } from 'antd';
import koKR from 'antd/locale/ko_KR';
import dayjs from 'dayjs';
import 'dayjs/locale/ko';
import { SearchType } from '.';
import './SearchSection.css';

dayjs.locale('ko');

const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['전체', '유효회원', '납입유예', '투표권 상실', '자격정지', '제명'];

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const labelHandler = (label: string, currentValue: string) => `${currentValue === '' ? label : currentValue}`;

    return (
        <ConfigProvider locale={koKR}>
            <section className="mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
                <div className="flex flex-col gap-[10px]">
                    <div className="flex h-11 items-center gap-[20px]">
                        <label className="w-[69px] text-[15px] font-bold leading-[10%] text-[#222222]">검색조건</label>

                        <div className="flex h-[44px] w-[606px] items-center gap-2.5">
                            <Dropdown
                                label={labelHandler('자격', searchState.range)}
                                items={COUNT_DROPDOWN_ITEMS_CONDITION_1}
                                currentValue={searchState.range}
                                onChangeValue={(value) => onSearchChange('range', value)}
                            />

                            <DatePicker
                                placeholder="날짜 선택"
                                size="middle"
                                format="YYYY-MM-DD"
                                value={searchState.date ? dayjs(searchState.date, 'YYYY-MM-DD') : null}
                                onChange={(d) => onSearchChange('date', d ? d.format('YYYY-MM-DD') : '')}
                                className="h-[44px] w-[250px]"
                                allowClear
                            />

                            <button onClick={onSubmit} className="flex h-[44px] items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" type="button">
                                검색
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </ConfigProvider>
    );
};

export default SearchSection;
