import React, { useState } from 'react';

interface Props {
    label: string;
    isChecked?: boolean;
    setIsChecked?: React.Dispatch<React.SetStateAction<boolean>>;
}

const Checkbox = ({ isChecked, setIsChecked, label }: Props) => {
    const [ischecked, setIschecked] = useState(false);
    return (
        <div className="flex items-center gap-3">
            <button
                type="button"
                onClick={() => {
                    if (setIsChecked) {
                        setIsChecked(!isChecked);
                    } else {
                        setIschecked(!ischecked);
                    }
                }}
                className="flex h-5 w-5 items-center justify-center border-[0.8px] border-solid border-[#c3c8d1] bg-white"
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

            <label
                onClick={() => {
                    if (setIsChecked) {
                        setIsChecked(!isChecked);
                    } else {
                        setIschecked(!ischecked);
                    }
                }}
                className="cursor-pointer text-[15px] font-medium leading-[10%] text-[#1e2124]"
            >
                {label}
            </label>
        </div>
    );
};

export default Checkbox;
