interface ButtonOption {
    label: string;
    value: string;
}

interface ButtonFilterProps {
    label: string;
    value: string;
    options: ButtonOption[];
    onChange: (value: string) => void;
    onChangeComplete?: () => void;
}

export const ButtonFilter = ({ label, value, options, onChange, onChangeComplete }: ButtonFilterProps) => (
    <div className="flex items-center">
        <label className="w-32 text-sm font-medium">{label}</label>
        <div className="flex gap-2">
            {options.map((option) => (
                <button
                    key={option.value}
                    onClick={() => {
                        onChange(option.value);
                        onChangeComplete?.();
                    }}
                    className={`btn btn-outline shadow-none ${
                        value === option.value ? 'bg-blue-500 text-white' : ''
                    }`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    </div>
);