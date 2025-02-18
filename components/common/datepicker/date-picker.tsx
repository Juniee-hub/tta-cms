'use client';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Flatpickr from 'react-flatpickr';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import 'flatpickr/dist/flatpickr.css';

interface DatePickerProps {
    value: string;
    onChange: (date: Date) => void;
    placeholder?: string;
    className?: string;
}

const DatePicker = ({ value, onChange, placeholder = 'YYYY-MM-DD', className = '' }: DatePickerProps) => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    return (
        <>
            <Flatpickr
                value={value}
                options={{ 
                    dateFormat: 'Y-m-d',
                    position: isRtl ? 'auto right' : 'auto left',
                    defaultDate: new Date(),
                    locale: Korean,
                    disableMobile: true,
                    enableTime: false,
                    onReady: function(selectedDates, dateStr, instance) {
                        instance.monthElements.forEach(month => {
                            month.style.order = '2';
                        });
                        instance.yearElements.forEach(year => {
                            year.style.order = '1';
                        });
                    },
                }}
                onChange={(dates) => {
                    if (dates.length > 0) {
                        const selectedDate = new Date(dates[0]);
                        selectedDate.setHours(9, 0, 0, 0); // 한국 시간 기준 09:00 (UTC 00:00)
                        onChange(selectedDate);
                    }
                }}
                className={`form-input w-full pr-10 ${className}`}
                placeholder={placeholder}
            />
            <style jsx global>{`
                .flatpickr-current-month {
                    display: flex !important;
                    flex-direction: row !important;
                    align-items: center !important;
                    gap: 8px !important;
                }
                
                .flatpickr-current-month .cur-month {
                    order: 2 !important;
                }
                
                .flatpickr-current-month .numInputWrapper {
                    order: 1 !important;
                }
            `}</style>
        </>
    );
};

export default DatePicker; 