'use client';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import Flatpickr from 'react-flatpickr';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import 'flatpickr/dist/flatpickr.css';
import { FormColor } from '@/components/common/color/form-color';

interface DatePickerProps {
    value: string;
    onChange: (date: Date) => void;
    dateFormat?: string;
    placeholder?: string;
    className?: string;
    maxDate?: Date;
    minDate?: Date;
    readOnly?: boolean;
}

const DatePicker = ({ value, onChange, placeholder = '날짜 선택', dateFormat = 'Y-m-d', className = '', maxDate, minDate, readOnly = false }: DatePickerProps) => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    return (
        <>
            {readOnly ? (
                <input
                    type="text"
                    className={`form-input text-center ${FormColor.readOnlyColor} ${className || 'w-full pr-10'}`}
                    value={value.split('T')[0]}
                />
            ) : (
                <Flatpickr
                    value={value}
                    options={{ 
                        dateFormat: dateFormat,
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
                        maxDate: maxDate,
                        minDate: minDate,
                        clickOpens: !readOnly,
                        allowInput: !readOnly,
                    }}
                    onChange={(dates) => {
                        if (dates.length > 0) {
                            const selectedDate = new Date(dates[0]);
                            selectedDate.setHours(9, 0, 0, 0); // 한국 시간 기준 09:00 (UTC 00:00)
                            onChange(selectedDate);
                        }
                    }}
                    className={`form-input text-center ${className || 'w-full pr-10'} ${readOnly ? 'bg-[#f1f2f3] cursor-not-allowed' : 'cursor-pointer'}`}
                    placeholder={placeholder}
                />
            )}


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
                
                .form-input.text-center {
                    text-align: center;
                }
            `}</style>
        </>
    );
};

export default DatePicker; 