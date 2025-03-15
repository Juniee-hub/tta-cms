interface TextFilterProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    onKeyPress?: (e: React.KeyboardEvent) => void;
    minWidth?: string;
}

export const TextFilter = ({ label, value, onChange, placeholder, onKeyPress, minWidth='min-w-[6.25rem]' }: TextFilterProps) => (
    <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <label className={`mb-0 ${minWidth} text-body-sm md:text-body-md font-medium`}>{label}</label>
        <input type="text" className="tta-input tta-input--md md:flex-1" value={value} onChange={(e) => onChange(e.target.value)} onKeyPress={onKeyPress} placeholder={placeholder} />
    </div>
);
