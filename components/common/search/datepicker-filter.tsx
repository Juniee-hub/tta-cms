import DatePicker from '@/components/common/datepicker/date-picker';

interface DatePickerFilterProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
}

export const DatePickerFilter = ({ label, value, onChange }: DatePickerFilterProps) => (
    <div className="flex items-center">
        <label className="w-32 text-sm font-medium">{label}</label>
        <div className="flex gap-2">
            <DatePicker
                value={value || ''}
                onChange={(date) => onChange(date.toISOString())}
            />
        </div>
    </div>
);

interface DatePickerPeriodFilterProps {
    label: string;
    startDate: string;
    endDate: string;
    startDateChange: (value: string) => void;
    endDateChange: (value: string) => void;
}

export const DatePickerPeriodFilter = ({ label, startDate, endDate, startDateChange, endDateChange }: DatePickerPeriodFilterProps) => (
    <div className="flex items-center">
        <label className="w-32 text-sm font-medium">{label}</label>
        <div className="flex gap-2 justify-center items-center">
            <DatePicker
                value={startDate || ''}
                onChange={(date) => startDateChange(date.toISOString())}
                placeholder="시작일"
            />
            <span>~</span>
            <DatePicker
                value={endDate || ''}
                onChange={(date) => endDateChange(date.toISOString())}
                placeholder="종료일"
            />
        </div>
    </div>
);
