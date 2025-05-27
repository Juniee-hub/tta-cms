import React from 'react';

interface DropdownInputRowProps {
    width: string;
    height: string;
    selectOptions: { value: string; label: string }[];
    defaultSelectValue?: string;
    onSelectChange?: (value: string) => void;
}

const Dropdown: React.FC<DropdownInputRowProps> = ({ width, height, selectOptions, defaultSelectValue, onSelectChange }) => {
    return (
        <div className={`${width} relative`}>
            <select
                className={`${height} w-full appearance-none rounded border border-gray-300 bg-white px-3 py-1 pr-8 text-sm`}
                defaultValue={defaultSelectValue}
                onChange={(e) => onSelectChange?.(e.target.value)}
            >
                {selectOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 pointer-events-none">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 opacity-50"
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </div>
        </div>
    );
};

export default Dropdown;
