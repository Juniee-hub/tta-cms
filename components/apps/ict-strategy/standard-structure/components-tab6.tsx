import { IRootState } from '@/store';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import Select from 'react-select';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import { useApiPortals } from '@/services/icts';
import { CreateMaintenanceRequest } from '@/types/parameters';
import { CreateFormButton, DeleteFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import { convertKoreanDateToISO } from '@/components/common/datepicker/UTC-to-KTC';
import LoadingDialog from '@/components/common/form/Loading';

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
    const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
    const [isReleaseModalOpen, setIsReleaseModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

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

    const handleSubmit = async () => {

        setIsRegisterModalOpen(false);
        setIsLoading(true);

        let startDateString = convertKoreanDateToISO(formData.startDate);

        let endDateString = convertKoreanDateToISO(formData.endDate);

        const request = {
            startDate: startDateString,
            endDate: endDateString,
            content: formData.content,
        };

        try {
            await postCreateMaintenance(request);
        } catch (error) {
            console.log(error);
        }

        setFormData(defaultFormData);
        setIsLoading(false);
    };

    const handleReleaseMaintenance = async () => {

        setIsReleaseModalOpen(false);
        setIsLoading(true);

        let startDateString = "1945-08-15T12:00:00"

        let endDateString = "1945-08-15T12:00:00"

        const request = {
            startDate: startDateString,
            endDate: endDateString,
            content: "점검 해제입니다.",
        };

        try {
            await postCreateMaintenance(request);
        } catch (error) {
            console.log(error);
        }

        setFormData(defaultFormData);
        setIsLoading(false);
    };

    return (
        <>
            <div className="pt-5">
                <h1 className="text-xl font-bold text-gray-900 mb-4 pt-1">시스템 관리</h1>
                <form className="overflow-x-auto text-nowrap border-b border-t-2 border-t-black">
                    <div className="mb-4 mt-4 items-center justify-start gap-5 sm:flex md:gap-10">
                        <label className="text-nowrap w-full shrink-0 sm:w-40 font-medium" htmlFor="version">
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
                                className="text-nowrap min-w-[100px] text-sm relative z-20"
                                menuPortalTarget={document.body}
                                styles={{
                                    menuPortal: (base) => ({ 
                                        ...base, 
                                        zIndex: 9999
                                    }),
                                    menu: (base) => ({
                                        ...base,
                                    })
                                }}
                            />
                            <span className="text-sm">시 </span>
                            <Select 
                                value={minuteOptions.find(opt => opt.value === new Date(formData.startDate).getMinutes().toString().padStart(2, '0'))}
                                onChange={(option) => handleTimeChange('start', 'minute', option?.value || '00')}
                                options={minuteOptions} 
                                isSearchable={false} 
                                className="text-nowrap min-w-[100px] text-sm relative z-20" 
                                menuPortalTarget={document.body}
                                styles={{
                                    menuPortal: (base) => ({ 
                                        ...base, 
                                        zIndex: 9999
                                    }),
                                    menu: (base) => ({
                                        ...base,
                                    })
                                }}
                            />
                            <span className="text-sm">분</span>
                        </div>
                    </div>

                    <div className="mb-4 mt-4 items-center justify-start gap-5 sm:flex md:gap-10">
                        <label className="text-nowrap w-32 shrink-0 sm:w-40 font-medium" htmlFor="version">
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
                                className="min-w-[100px] text-sm relative z-10"
                                menuPortalTarget={document.body}
                                styles={{
                                    menuPortal: (base) => ({ 
                                        ...base, 
                                        zIndex: 9999
                                    }),
                                    menu: (base) => ({
                                        ...base,
                                    })
                                }}
                            />
                            <span className="text-sm">시 </span>
                            <Select 
                                value={minuteOptions.find(opt => opt.value === new Date(formData.endDate).getMinutes().toString().padStart(2, '0'))}
                                onChange={(option) => handleTimeChange('end', 'minute', option?.value || '00')}
                                options={minuteOptions} 
                                isSearchable={false} 
                                className="min-w-[100px] text-sm relative z-10"
                                menuPortalTarget={document.body}
                                styles={{
                                    menuPortal: (base) => ({ 
                                        ...base, 
                                        zIndex: 9999
                                    }),
                                    menu: (base) => ({
                                        ...base,
                                    })
                                }}
                            />
                            <span className="text-sm">분</span>
                        </div>
                    </div>

                    <div className="mb-4 mt-4 items-center justify-between gap-5 sm:flex md:gap-10">
                        <label className="text-nowrap w-32 shrink-0 sm:w-40 font-medium" htmlFor="version">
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
                <div className={`mt-4 flex flex-col items-center justify-center sm:flex-row gap-2`}>
                    <CreateFormButton text="등록" onClick={() => setIsRegisterModalOpen(true)} />
                    <DeleteFormButton type="button" text="점검 해제" onClick={() => setIsReleaseModalOpen(true)} />
                </div>
                
            </div>

            <CheckModal
                isOpen={isRegisterModalOpen}
                onClose={() => setIsRegisterModalOpen(false)}
                onConfirm={handleSubmit}
                type="update"
                title="점검 등록"
                message="점검 등록을 진행하시겠습니까?"
            />

            <CheckModal
                isOpen={isReleaseModalOpen}
                onClose={() => setIsReleaseModalOpen(false)}
                onConfirm={handleReleaseMaintenance}
                type="delete"
                title="점검 해제"
                message="점검 해제를 진행하시겠습니까?"
            />

            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default ComponentsTab6;
