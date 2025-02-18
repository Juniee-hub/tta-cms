interface SelectFilterProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
}

export const SelectFilter = ({ label, value, onChange, options }: SelectFilterProps) => (
    <div className="flex items-center">
        <label className="w-32 text-sm font-medium">{label}</label>
        <select
            className="form-select flex-1"
            value={value}
            onChange={(e) => onChange(e.target.value)}
        >
            {options.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
            ))}
        </select>
    </div>
);
