import { IRootState } from '@/store';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import Select from 'react-select';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import { useApiPortals } from '@/services/icts';
import { CreateMaintenanceRequest } from '@/types/parameters';

const minuteOptions = Array.from({ length: 60 }, (_, i) => ({
    value: i.toString().padStart(2, '0'),
    label: i.toString().padStart(2, '0'),
}));

const hourOptions = Array.from({ length: 25 }, (_, i) => ({
    value: i.toString().padStart(2, '0'),
    label: i.toString().padStart(2, '0'),
}));

const defaultFormData = {
    startDate: new Date().toISOString(),
    endDate: new Date().toISOString(),
    content: '서비스 점검입니다.\n이용에 불편을 드려 죄송합니다.',
};

const ComponentsTab6 = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [formData, setFormData] = useState<CreateMaintenanceRequest>(defaultFormData);

    const { postCreateMaintenance } = useApiPortals();

    const handleDateChange = (date: Date, type: 'start' | 'end') => {
        const currentDate = new Date(type === 'start' ? formData.startDate : formData.endDate);
        const newDate = new Date(date);
        newDate.setHours(currentDate.getHours(), currentDate.getMinutes(), 0);
        
        setFormData(prev => ({
            ...prev,
            [type === 'start' ? 'startDate' : 'endDate']: newDate.toISOString()
        }));
    };

    const handleTimeChange = (type: 'start' | 'end', timeType: 'hour' | 'minute', value: string) => {
        const currentDate = new Date(type === 'start' ? formData.startDate : formData.endDate);
        
        if (timeType === 'hour') {
            currentDate.setHours(parseInt(value));
        } else {
            currentDate.setMinutes(parseInt(value));
        }

        setFormData(prev => ({
            ...prev,
            [type === 'start' ? 'startDate' : 'endDate']: currentDate.toISOString()
        }));
    };

    const handleSubmit = () => {
        const request = {
            startDate: formData.startDate,
            endDate: formData.endDate,
            content: formData.content,
        };

        try {
            postCreateMaintenance(request);
        } catch (error) {
            console.error(error);
        }

        setFormData(defaultFormData);
    };

    return (
        <>
            <div className="container mx-auto pt-10 px-4">
                <h1 className="text-xl font-bold mb-8">시스템 관리</h1>
                <form className="mt-8 overflow-x-auto text-nowrap border-b border-t-2 border-t-black">
                    <div className="mb-6 mt-6 items-center justify-start gap-5 sm:flex md:gap-10">
                        <label className="text-nowrap w-full shrink-0 sm:w-40" htmlFor="version">
                            점검 시작 일시
                        </label>
                        <div className="flex items-center justify-start gap-4">
                            <Flatpickr
                                value={new Date(formData.startDate)}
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
                                className="form-input h-full min-w-[120px] max-w-[140px] text-sm"
                                onChange={(dates) => handleDateChange(dates[0], 'start')}
                            />
                            <Select 
                                value={hourOptions.find(opt => opt.value === new Date(formData.startDate).getHours().toString().padStart(2, '0'))}
                                onChange={(option) => handleTimeChange('start', 'hour', option?.value || '00')}
                                options={hourOptions} 
                                isSearchable={false} 
                                className="text-nowrap min-w-[100px] text-sm" 
                            />
                            <span className="text-sm">시 </span>
                            <Select 
                                value={minuteOptions.find(opt => opt.value === new Date(formData.startDate).getMinutes().toString().padStart(2, '0'))}
                                onChange={(option) => handleTimeChange('start', 'minute', option?.value || '00')}
                                options={minuteOptions} 
                                isSearchable={false} 
                                className="text-nowrap min-w-[100px] text-sm" 
                            />
                            <span className="text-sm">분</span>
                        </div>
                    </div>

                    <div className="mb-6 mt-6 items-center justify-start gap-5 sm:flex md:gap-10">
                        <label className="text-nowrap w-32 shrink-0 sm:w-40" htmlFor="version">
                            점검 종료 일시
                        </label>
                        <div className="flex items-center justify-start gap-4">
                            <Flatpickr
                                value={new Date(formData.endDate)}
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
                                className="form-input h-full min-w-[120px] max-w-[140px] text-sm"
                                onChange={(dates) => handleDateChange(dates[0], 'end')}
                            />
                            <Select 
                                value={hourOptions.find(opt => opt.value === new Date(formData.endDate).getHours().toString().padStart(2, '0'))}
                                onChange={(option) => handleTimeChange('end', 'hour', option?.value || '00')}
                                options={hourOptions} 
                                isSearchable={false} 
                                className="min-w-[100px] text-sm"
                            />
                            <span className="text-sm">시 </span>
                            <Select 
                                value={minuteOptions.find(opt => opt.value === new Date(formData.endDate).getMinutes().toString().padStart(2, '0'))}
                                onChange={(option) => handleTimeChange('end', 'minute', option?.value || '00')}
                                options={minuteOptions} 
                                isSearchable={false} 
                                className="min-w-[100px] text-sm"
                            />
                            <span className="text-sm">분</span>
                        </div>
                    </div>

                    <div className="mb-6 mt-6 items-center justify-between gap-5 sm:flex md:gap-10">
                        <label className="text-nowrap w-32 shrink-0 sm:w-40" htmlFor="version">
                            점검 안내 문구
                        </label>
                        <textarea 
                            value={formData.content} 
                            onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))} 
                            rows={6} 
                            className="w-full border p-4 text-sm" 
                        />
                    </div>
                </form>
                <div className={`mt-8 flex flex-col items-center justify-center sm:flex-row`}>
                    <button 
                        type="button" 
                        className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3 px-6 py-2 text-sm"
                        onClick={handleSubmit}
                    >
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
