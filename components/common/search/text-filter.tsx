interface TextFilterProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    onKeyPress?: (e: React.KeyboardEvent) => void;
    minWidth?: string;
    type?: 'text' | 'number';
    maxLength?: number;
}

export const TextFilter = ({ label, value, onChange, placeholder, onKeyPress, minWidth='min-w-[6.25rem]', type='text', maxLength = 300 }: TextFilterProps) => (
    <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <label className={`mb-0 ${minWidth} text-body-sm md:text-body-md font-medium`}>{label}</label>
        <input
            type={type}
            className="tta-input tta-input--md md:flex-1"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyPress={onKeyPress}
            placeholder={placeholder}
            min={type === 'number' ? 1 : undefined}
            maxLength={maxLength}
        />
    </div>
);
