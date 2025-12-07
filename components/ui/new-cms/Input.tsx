import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface Props {
    name: string;
    placeholder?: string;
    value?: string;
    defaultValue?: string;
    className?: string;
    disabled?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onClick?: (e: React.MouseEvent<HTMLInputElement>) => void;
    onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    readOnly?: boolean;
}

const Input = forwardRef<HTMLInputElement, Props>(({
    name,
    placeholder,
    value,
    defaultValue,
    className,
    disabled,
    onChange,
    onClick,
    onKeyDown,
    readOnly = false
}, ref) => {
    return (
        <input
            ref={ref}
            type="text"
            name={name}
            placeholder={placeholder}
            className={cn(
                'flex w-full items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white px-5 py-[10.5px] text-[15px] font-medium text-[#1E2124] focus:outline-none focus:ring-0',
                disabled && 'bg-[#F4F5F6] text-[#6D7882]',
                className
            )}
            {...(value !== undefined ? { value: value ?? '' } : {})}
            {...(value === undefined && defaultValue !== undefined ? { defaultValue } : {})}
            disabled={disabled}
            onChange={onChange}
            autoComplete={onClick ? 'off' : 'on'}
            onClick={onClick}
            onKeyDown={onKeyDown}
            readOnly={readOnly}
        />
    );
});

Input.displayName = 'Input';

export default Input;
