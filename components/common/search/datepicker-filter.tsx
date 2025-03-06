import DatePicker from '@/components/common/datepicker/date-picker';

interface DatePickerFilterProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    readOnly?: boolean;
}

export const DatePickerFilter = ({ label, value, onChange, readOnly }: DatePickerFilterProps) => (
    <div className="mb-4 flex items-center gap-4">
        <label className="w-[6.25rem] font-bold">{label}</label>
        <div className="flex gap-2">
            <DatePicker value={value || ''} onChange={(date) => onChange(date.toISOString())} readOnly={readOnly} className="!bg-[#fff]" />
        </div>
    </div>
);

interface DatePickerPeriodFilterProps {
    label: string;
    startDate: string;
    endDate: string;
    startDateChange: (value: string) => void;
    endDateChange: (value: string) => void;
    noLabel?: boolean;
}

export const DatePickerPeriodFilter = ({ label, startDate, endDate, startDateChange, endDateChange, noLabel }: DatePickerPeriodFilterProps) => (
    <div className="flex items-center gap-4">
        {!noLabel && <label className="w-[6.25rem] font-bold">{label}</label>}
        <div className="flex items-center justify-center gap-2">
            <DatePicker value={startDate || ''} onChange={(date) => startDateChange(date.toISOString())} placeholder="시작일" />
            <span>~</span>
            <DatePicker value={endDate || ''} onChange={(date) => endDateChange(date.toISOString())} placeholder="종료일" />
        </div>
    </div>
);
