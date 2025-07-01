'use client';

interface Props {
    placeholder?: string;
    value?: string;
    onChange?: (date: string) => void;
    className?: string;
    width?: string;
}

export default function DatePicker({ placeholder = 'YYYY.MM.DD', value = '', onChange = () => {}, className = '', width = 'w-full' }: Props) {
    return (
        <div className={`relative ${width}`}>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={`rounded border border-gray-300 px-3 py-2 text-sm ${width} ${className}`}
            />
            <div className="absolute transform -translate-y-1/2 right-3 top-1/2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M13.3333 2.66667H2.66667C1.93029 2.66667 1.33333 3.26362 1.33333 4.00001V13.3333C1.33333 14.0697 1.93029 14.6667 2.66667 14.6667H13.3333C14.0697 14.6667 14.6667 14.0697 14.6667 13.3333V4.00001C14.6667 3.26362 14.0697 2.66667 13.3333 2.66667Z"
                        stroke="#9FA6AD"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path d="M5.33333 1.33333V4.00001" stroke="#9FA6AD" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10.6667 1.33333V4.00001" stroke="#9FA6AD" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M1.33333 6.66667H14.6667" stroke="#9FA6AD" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
        </div>
    );
}
