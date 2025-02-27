interface SelectFilterProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
    onChangeComplete?: () => void;
}

export const SelectFilter = ({ label, value, onChange, options, onChangeComplete }: SelectFilterProps) => (
    <div className="flex items-center">
        <label className="w-32 text-label-sm md:text-label-md">{label}</label>
        <select className="form-select sm:w-[150px]" value={value} onChange={(e) => {onChange(e.target.value); onChangeComplete?.();}}>
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    </div>
);
