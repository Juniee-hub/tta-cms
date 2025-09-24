import { cn } from '@/lib/utils';

interface Props {
    name: string;
    placeholder?: string;
    value?: string;
    defaultValue?: string;
    className?: string;
    disabled?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onClick?: (e: React.MouseEvent<HTMLInputElement>) => void;
    readOnly?: boolean;
}

const Input = ({ name, placeholder, value, defaultValue, className, disabled, onChange, onClick, readOnly = false }: Props) => {
    return (
        <input
            type="text"
            name={name}
            placeholder={placeholder}
            className={cn(
                'flex w-full items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white px-5 py-[10.5px] text-[15px] font-medium text-[#1E2124] focus:outline-none focus:ring-0',
                disabled && 'bg-[#F4F5F6] text-[#6D7882]',
                className
            )}
            value={value}
            defaultValue={defaultValue}
            disabled={disabled}
            onChange={onChange}
            autoComplete={onClick ? 'off' : 'on'}
            onClick={onClick}
            readOnly={readOnly}
        />
    );
};

export default Input;

type CounterProps = Props & {
    maxLength: number;
    counterClassName?: string;
    onExceed?: (attemptValue: string) => void;
};

export const InputWithCounter: React.FC<CounterProps> = ({ maxLength, value, onChange, className, counterClassName, disabled, onClick, name, placeholder, onExceed }) => {
    const raw = value ?? '';
    const clamped = raw.length > maxLength ? raw.slice(0, maxLength) : raw;
    const length = clamped.length;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const nextRaw = e.target.value ?? '';
        const next = nextRaw.slice(0, maxLength);

        if (nextRaw.length > maxLength && onExceed) {
            onExceed(nextRaw);
        }

        if (onChange) {
            const synthetic = {
                ...e,
                target: { ...e.target, value: next },
                currentTarget: { ...e.currentTarget, value: next },
            } as React.ChangeEvent<HTMLInputElement>;
            onChange(synthetic);
        }
    };

    return (
        <div className="relative">
            <Input name={name} placeholder={placeholder} value={clamped} disabled={disabled} onChange={handleChange} onClick={onClick} className={cn('pr-[72px]', className)} />

            <span
                aria-hidden
                className={cn(
                    'pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 select-none text-[15px] font-medium',
                    disabled ? 'text-[#9AA4AE]' : length >= maxLength ? 'text-[#E84D3D]' : 'text-[#8a949e]',
                    counterClassName
                )}
            >
                {length}/{maxLength}자
            </span>
        </div>
    );
};
