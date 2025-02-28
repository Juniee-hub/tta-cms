interface SelectFilterProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
    selectMinWidth?: string;
    onChangeComplete?: () => void;
}

export const SelectFilter = ({ label, value, onChange, options, onChangeComplete, selectMinWidth = 'sm:w-[150px]' }: SelectFilterProps) => (
    <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <label className="mb-0 min-w-[6.25rem] text-body-sm md:text-body-md">{label}</label>
        <select className={`form-select ${selectMinWidth}`} value={value} onChange={(e) => {onChange(e.target.value); onChangeComplete?.();}}>
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    </div>
);
