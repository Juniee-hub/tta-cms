import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface Props {
    label?: string;

    checked?: boolean;

    defaultChecked?: boolean;

    onCheckedChange?: (checked: boolean) => void;

    disabled?: boolean;

    labelToggle?: boolean;

    className?: string;
}

/** 기존 스타일 유지 + 접근성(키보드) + 컨트롤드/언컨트롤드 동시 지원 */
const ControlledCheckBox = ({ label, checked, defaultChecked = false, onCheckedChange, disabled, labelToggle = true, className }: Props) => {
    const isControlled = typeof checked === 'boolean';
    const [innerChecked, setInnerChecked] = useState(defaultChecked);
    const value = isControlled ? checked! : innerChecked;

    const toggle = () => {
        if (disabled) return;
        const next = !value;
        if (!isControlled) setInnerChecked(next);
        onCheckedChange?.(next);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (disabled) return;
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
        }
    };

    return (
        <div className={cn('flex items-center gap-3', className)}>
            <button
                type="button"
                onClick={toggle}
                onKeyDown={handleKeyDown}
                role="checkbox"
                aria-checked={value}
                aria-label={label}
                disabled={disabled}
                className={cn('flex h-5 w-5 items-center justify-center border-[0.8px] border-solid border-[#c3c8d1] bg-white', disabled ? 'cursor-default opacity-70' : 'cursor-pointer')}
            >
                {value && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="#256EF4">
                        <path d="M8.33363 12.989L5.58947 10.2448L4.41113 11.4231L8.33363 15.3456L16.4228 7.25646L15.2445 6.07812L8.33363 12.989Z" />
                    </svg>
                )}
            </button>

            {label && (
                <label
                    onClick={labelToggle && !disabled ? toggle : undefined}
                    className={cn('text-[15px] font-medium leading-[10%] text-[#1e2124]', disabled ? 'cursor-default' : labelToggle ? 'cursor-pointer' : 'cursor-default')}
                >
                    {label}
                </label>
            )}
        </div>
    );
};

export default ControlledCheckBox;
