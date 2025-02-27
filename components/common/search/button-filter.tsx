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
    <div className="flex items-center gap-4">
        <label className="mb-0 min-w-[6.25rem] text-body-sm md:text-body-md">{label}</label>
        <div className="flex gap-2">
            {options.map((option) => (
                <button
                    key={option.value}
                    onClick={() => {
                        onChange(option.value);
                        onChangeComplete?.();
                    }}
                    className={`tta-btn tta-btn--md ${value === option.value ? 'tta-btn-secondary' : 'tta-btn-tertiary'}`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    </div>
);
