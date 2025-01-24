'use client';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { useState } from 'react';
import { IRootState } from '@/store';
import { useSelector } from 'react-redux';
import { Korean } from "flatpickr/dist/l10n/ko.js";

const DataManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [selectedDate2, setSelectedDate2] = useState<Date | undefined>(undefined);

    return (
        <>
            <div className="panel">
                <form className="py-4">
                    <>
                        <h1 className="font-bold text-2xl mb-4">사용자 데이터</h1>
                        <div className="mb-5">
                            <label className="mb-2 flex flex-col sm:flex-row sm:items-start">
                                <span className="whitespace-nowrap w-full sm:w-44 mb-2 sm:mb-0">다운로드할 데이터 선택</span>
                                <div className="flex items-center gap-4 flex-wrap">
                                    <label className="flex items-center">
                                        <input type="checkbox" name="sendType" className="form-checkbox" />
                                        <span className="ml-2">기업정보</span>
                                    </label>
                                    <label className="flex items-center">
                                        <input type="checkbox" name="sendType" className="form-checkbox" />
                                        <span className="ml-2">전문가 정보</span>
                                    </label>
                                </div>
                            </label>
                        </div>

                        <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                            <button type="button" className="btn btn-primary text-nowrap text-white">
                                엑셀로 다운로드
                            </button>
                        </div>
                    </>
                </form>
                <form className="py-4">
                    <>
                        <h1 className="font-bold text-2xl mb-4">자문 데이터</h1>
                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                            <label className="w-full md:w-44 font-medium mb-1 md:mb-0">기간 필터</label>
                            <input
                                type="text"
                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                placeholder="시작일, 종료일 데이트피커"
                            />
                        </div>
                        <div className="flex flex-col md:flex-row">
                            <label className="w-full md:w-44 font-medium mb-1 md:mb-0">다운로드할 데이터 선택</label>
                            <div className="space-y-2 w-full px-4">
                                {[
                                    {
                                        options: [
                                            { label: '자문신청서', value: 'network' },
                                            { label: '기업 자문결과', value: 'ict' },
                                        ]
                                    },
                                    {
                                        options: [
                                            { label: '전문가 자문결과', value: 'cloud' },
                                            { label: '기업 자문이력', value: 'software' }
                                        ]
                                    },
                                    {
                                        options: [
                                            { label: '전문가 자문이력', value: 'broadcast' },
                                        ]
                                    }
                                ].map((group, idx) => (
                                    <div key={idx} className="flex flex-wrap gap-2 md:gap-4">
                                        {group.options.map((option) => (
                                            <label key={option.value} className="flex items-center gap-2 min-w-[120px]">
                                                <input
                                                    type="checkbox"
                                                    name={`tech_${option.value}`}
                                                    className="form-checkbox"
                                                />
                                                <span className="text-xs md:text-sm">{option.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                            <button type="button" className="btn btn-primary text-nowrap text-white">
                                엑셀로 다운로드
                            </button>
                        </div>
                    </>
                </form>
                <form className="py-4">
                    <>
                        <h1 className="font-bold text-2xl mb-4">사용자 데이터</h1>
                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                            <label className="w-full md:w-44 font-medium mb-1 md:mb-0">기간 필터</label>
                            <input
                                type="text"
                                className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                placeholder="시작일, 종료일 데이트피커"
                            />
                        </div>
                        <div className="flex flex-col md:flex-row mb-4">
                            <label className="w-full md:w-44 font-medium mb-1 md:mb-0">설문응답 기간 선택</label>
                            <div className='flex flex-col gap-4'>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                        placeholder="1년"
                                    />
                                    <input
                                        type="text"
                                        className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                        placeholder="6개월"
                                    />
                                    <input
                                        type="text"
                                        className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                        placeholder="3개월"
                                    />
                                    <input
                                        type="text"
                                        className="form-input w-full md:flex-1 bg-gray-100 border-gray-300 rounded"
                                        placeholder="지난달"
                                    />
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-full sm:w-auto flex flex-row gap-2 items-center">
                                        <Flatpickr
                                            value={selectedDate}
                                            options={{
                                                dateFormat: 'Y-m-d',
                                                position: isRtl ? 'auto right' : 'auto left',
                                                defaultDate: new Date(),
                                                locale: Korean,
                                                disableMobile: true,
                                                onReady: function(selectedDates, dateStr, instance) {
                                                    instance.monthElements.forEach(month => {
                                                        month.style.order = '2';
                                                    });
                                                    instance.yearElements.forEach(year => {
                                                        year.style.order = '1';
                                                    });
                                                },
                                            }}
                                            className="form-input w-full sm:w-40"
                                            onChange={(date) => setSelectedDate(date[0])}
                                            placeholder="시작일"
                                        />
                                        <span className='hidden sm:flex items-center'>~</span>
                                    </div>
                                    <span className='flex items-center'>~</span>
                                    <div className="w-full sm:w-auto">
                                        <Flatpickr
                                            value={selectedDate2}
                                            options={{
                                                dateFormat: 'Y-m-d',
                                                position: isRtl ? 'auto right' : 'auto left',
                                                defaultDate: new Date(),
                                                locale: Korean,
                                                disableMobile: true,
                                                onReady: function(selectedDates, dateStr, instance) {
                                                    instance.monthElements.forEach(month => {
                                                        month.style.order = '2';
                                                    });
                                                    instance.yearElements.forEach(year => {
                                                        year.style.order = '1';
                                                    });
                                                },
                                            }}
                                            className="form-input w-full sm:w-40"
                                            onChange={(date) => setSelectedDate2(date[0])}
                                            placeholder="종료일"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                            <button type="button" className="btn btn-primary text-nowrap text-white">
                                엑셀로 다운로드
                            </button>
                        </div>
                    </>
                </form>
                <style jsx>{`
                    :global(.flatpickr-current-month) {
                        display: flex !important;
                        flex-direction: row !important;
                        align-items: center !important;
                        gap: 8px !important;
                    }
                    
                    :global(.flatpickr-current-month .cur-month) {
                        order: 2 !important;
                    }
                    
                    :global(.flatpickr-current-month .numInputWrapper) {
                        order: 1 !important;
                    }
                `}</style>
            </div>
        </>
    );
};

export default DataManagerListTable;
