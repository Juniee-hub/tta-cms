import { IRootState } from '@/store';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import Select from 'react-select';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from "flatpickr/dist/l10n/ko.js";

const minuteOptions = Array.from({ length: 60 }, (_, i) => ({
    value: i.toString().padStart(2, '0'),
    label: i.toString().padStart(2, '0'),
}));

const ComponentsTab6 = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [date1, setDate1] = useState<any>('2024-02-20');
    const [textareaValue, setTextareaValue] = useState<string>('서비스 접점주관니다.\n이용에 불편을 드려 죄송합니다.');

    return (
        <>
            <div className="pt-5">
                <h1 className="text-xl font-bold">시스템관리</h1>
                <form className="mt-4 overflow-x-auto text-nowrap border-b border-t-2 border-t-black">
                    <div className="mb-4 mt-4 items-center justify-start gap-5 sm:flex md:gap-10">
                        <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                            점검시작일시
                        </label>
                        <div className="flex items-center justify-start gap-2">
                            <Flatpickr
                                value={date1}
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
                                className="form-input h-full max-w-32"
                                onChange={(date) => setDate1(date)}
                            />
                            <Select defaultValue={minuteOptions[11]} options={minuteOptions} isSearchable={false} className="text-nowrap" />
                            <span>시 </span>
                            <Select defaultValue={minuteOptions[18]} options={minuteOptions} isSearchable={false} className="text-nowrap" />
                            <span>분</span>
                        </div>
                    </div>

                    <div className="mb-4 mt-4 items-center justify-start gap-5 sm:flex md:gap-10">
                        <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                            점검종료일시
                        </label>
                        <div className="flex items-center justify-start gap-2">
                            <Flatpickr
                                value={date1}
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
                                className="form-input h-full max-w-32"
                                onChange={(date) => setDate1(date)}
                            />
                            <Select defaultValue={minuteOptions[11]} options={minuteOptions} isSearchable={false} />
                            <span>시 </span>
                            <Select defaultValue={minuteOptions[18]} options={minuteOptions} isSearchable={false} />
                            <span>분</span>
                        </div>
                    </div>

                    <div className="mb-4 mt-4 items-center justify-between gap-5 sm:flex md:gap-10">
                        <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                            점검안내문구
                        </label>
                        <textarea value={textareaValue} onChange={(e) => setTextareaValue(e.target.value)} rows={4} cols={50} className="w-full border p-2" />
                    </div>
                </form>
                <div className={`mt-6 flex flex-col items-center justify-center sm:flex-row`}>
                    <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3">
                        등록
                    </button>
                </div>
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

export default ComponentsTab6;
