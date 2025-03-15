interface SelectFilterProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
    selectMinWidth?: string;
    onChangeComplete?: () => void;
    className?: string;
    minWidth?: string;
}

export const SelectFilter = ({ label, value, onChange, options, onChangeComplete, selectMinWidth = 'sm:w-[150px]', className='relative z-10', minWidth='min-w-[6.25rem]' }: SelectFilterProps) => (
    <div className={`flex flex-col gap-4 md:flex-row md:items-center ${className}`}>
        <label className={`mb-0 ${minWidth} text-body-sm md:text-body-md font-medium`}>{label}</label>
        <select className={`form-select ${selectMinWidth}`} value={value} onChange={(e) => {onChange(e.target.value); onChangeComplete?.();}}>
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    </div>
);
