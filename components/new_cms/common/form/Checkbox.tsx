import React, { useState } from 'react';

interface Props {
    label?: string;
    isChecked?: boolean;
    setIsChecked?: React.Dispatch<React.SetStateAction<boolean>>;
    disabled?: boolean;
}

const Checkbox = ({ isChecked, setIsChecked, label, disabled }: Props) => {
    const [ischecked, setIschecked] = useState(false);

    const handleToggle = () => {
        if (disabled) return;
        if (setIsChecked) {
            setIsChecked(!isChecked);
        } else {
            setIschecked(!ischecked);
        }
    };

    return (
        <div className="flex items-center gap-3">
            <button
                type="button"
                onClick={handleToggle}
                className={`flex h-5 w-5 items-center justify-center border-[0.8px] border-solid border-[#c3c8d1] bg-white ${disabled && 'cursor-default'}`}
                aria-pressed={isChecked || ischecked}
            >
                {isChecked && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="#256EF4">
                        <path d="M8.33363 12.989L5.58947 10.2448L4.41113 11.4231L8.33363 15.3456L16.4228 7.25646L15.2445 6.07812L8.33363 12.989Z" />
                    </svg>
                )}
                {isChecked === undefined && ischecked && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="#256EF4">
                        <path d="M8.33363 12.989L5.58947 10.2448L4.41113 11.4231L8.33363 15.3456L16.4228 7.25646L15.2445 6.07812L8.33363 12.989Z" />
                    </svg>
                )}
            </button>
            {label && (
                <label onClick={handleToggle} className={`whitespace-nowrap text-[15px] font-medium leading-[10%] text-[#1e2124] ${disabled ? 'cursor-default' : 'cursor-pointer'}`}>
                    {label}
                </label>
            )}
        </div>
    );
};

interface ControlCheckboxProps {
    isChecked: boolean;
    onChange?: (value: boolean) => void;
    disabled?: boolean;
}

export const ControlCheckbox = ({ isChecked, onChange, disabled }: ControlCheckboxProps) => {
    const onChangeValue = (value: boolean) => {
        if (onChange) {
            onChange(value);
        }
    };

    return (
        <div className="flex items-center gap-3">
            <button
                type="button"
                onClick={() => onChangeValue(!isChecked)}
                className={`flex h-5 w-5 items-center justify-center border-[0.8px] border-solid border-[#c3c8d1] bg-white ${disabled && 'cursor-default'}`}
                aria-pressed={isChecked}
            >
                {isChecked && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="#256EF4">
                        <path d="M8.33363 12.989L5.58947 10.2448L4.41113 11.4231L8.33363 15.3456L16.4228 7.25646L15.2445 6.07812L8.33363 12.989Z" />
                    </svg>
                )}
            </button>
        </div>
    );
};

export default Checkbox;
