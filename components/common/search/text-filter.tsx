interface TextFilterProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    onKeyPress?: (e: React.KeyboardEvent) => void;
}

export const TextFilter = ({ label, value, onChange, placeholder, onKeyPress }: TextFilterProps) => (
    <div className="flex items-center">
        <label className="w-32 text-label-sm md:text-label-md">{label}</label>
        <input type="text" className="tta-input tta-input--md md:flex-1" value={value} onChange={(e) => onChange(e.target.value)} onKeyPress={onKeyPress} placeholder={placeholder} />
    </div>
);
