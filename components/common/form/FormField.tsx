import { InputHTMLAttributes, TextareaHTMLAttributes, useState, useRef } from 'react';
import { getOracleLength, truncateByteLength } from '@/utils/string';

interface BaseFieldProps {
    label: string;
    error?: string;
    className?: string;
    maxLength?: number;  // 자 수 기준 최대 길이
    required?: boolean;
}

interface InputFieldProps extends BaseFieldProps, InputHTMLAttributes<HTMLInputElement> {
    type?: 'text' | 'date' | 'radio' | 'file';
}

interface TextAreaFieldProps extends BaseFieldProps, TextareaHTMLAttributes<HTMLTextAreaElement> {}

const CharacterCount = ({ current, max }: { current: number; max?: number }) => (
    


    <div className="text-xs text-gray-500 mt-1">
        {max ? `${current*3}/${max}자` : `${current*3}자`}
    </div>
);

const RequiredMark = () => (
    <span className="text-red-500 ml-1">*</span>
);

const ErrorMessage = ({ message }: { message?: string }) => (
    message ? <span className="text-red-500 text-sm mt-1">{message}</span> : null
);

export const FormField = {
    Input: ({ label, error, className = '', maxLength, required, ...props }: InputFieldProps) => {
        const [length, setLength] = useState(props.value ? props.value.toString().length : 0);

        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const newValue = e.target.value;
            const byteLength = getOracleLength(newValue);
            
            if (maxLength && byteLength > maxLength) {
                e.target.value = truncateByteLength(newValue, maxLength);
                setLength(e.target.value.length);
            } else {
                setLength(newValue.length);
            }
            
            props.onChange?.(e);
        };

        return (
            <div className={`mb-4 items-start justify-between gap-5 sm:flex md:gap-10 ${className}`}>
                <label className="w-24 shrink-0 pt-2" htmlFor={props.id}>
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <input
                        className={`form-input ${error ? 'border-red-500' : ''}`}
                        {...props}
                        value={props.value || ''}
                        onChange={handleChange}
                    />
                    <div className="flex justify-between items-center mt-1">
                        <ErrorMessage message={error} />
                        {(props.type === 'text' || !props.type) && (
                            <CharacterCount current={length} max={maxLength} />
                        )}
                    </div>
                </div>
            </div>
        );
    },

    TextArea: ({ label, error, className = '', maxLength, required, ...props }: TextAreaFieldProps) => {
        const [length, setLength] = useState(props.value ? props.value.toString().length : 0);

        const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
            const newValue = e.target.value;
            const byteLength = getOracleLength(newValue);
            
            if (maxLength && byteLength > maxLength) {
                e.target.value = truncateByteLength(newValue, maxLength);
                setLength(e.target.value.length);
            } else {
                setLength(newValue.length);
            }
            
            props.onChange?.(e);
        };

        return (
            <div className={`mb-4 justify-between gap-5 sm:flex md:gap-10 ${className}`}>
                <label className="w-24 shrink-0 pt-2" htmlFor={props.id}>
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <textarea
                        className={`form-textarea min-h-[130px] resize-none ${error ? 'border-red-500' : ''}`}
                        {...props}
                        value={props.value || ''}
                        onChange={handleChange}
                    />
                    <div className="flex justify-between items-center mt-1">
                        <ErrorMessage message={error} />
                        <CharacterCount current={length} max={maxLength} />
                    </div>
                </div>
            </div>
        );
    },

    File: ({ label, error, className = '', onChange, value, required, ...props }: InputFieldProps & {
        value?: string;
        onUploadClick?: () => void;
    }) => {
        const fileInputRef = useRef<HTMLInputElement>(null);

        const handleUploadClick = () => {
            fileInputRef.current?.click();
        };

        return (
            <div className={`mb-4 items-center justify-between gap-5 sm:flex md:gap-10 ${className}`}>
                <label className="w-24 shrink-0">
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <div className="flex">
                        <button 
                            type="button" 
                            className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none"
                            onClick={handleUploadClick}
                        >
                            파일선택
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            className="hidden"
                            onChange={onChange}
                            {...props}
                        />
                        <input
                            type="text"
                            placeholder="No file selected"
                            value={value}
                            readOnly
                            className={`form-input rounded-l-none ${value && 'rounded-none'} ${error ? 'border-red-500' : ''}`}
                        />
                    </div>
                    <ErrorMessage message={error} />
                </div>
            </div>
        );
    },

    Radio: ({ label, options, name, value, onChange, error, className = '', required }: {
        label: string;
        options: { label: string; value: 'Y' | 'N' }[];
        name: string;
        value?: 'Y' | 'N';
        onChange?: (value: 'Y' | 'N') => void;
        error?: string;
        className?: string;
        required?: boolean;
    }) => (
        <div className={`mb-4 items-start gap-5 sm:flex md:gap-10 ${className}`}>
            <label className="w-24 shrink-0 pt-2">
                {label}
                {required && <RequiredMark />}
            </label>
            <div className="flex flex-col grow">
                <div className="flex gap-4">
                    {options.map((option) => (
                        <div key={option.value} className="flex">
                            <div className="bg-[#f1f2f3] dark:bg-[#1b2e4b] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-[#e0e6ed] dark:border-[#17263c]">
                                <input
                                    type="radio"
                                    className="form-radio text-info border-[#e0e6ed] dark:border-white-dark ltr:mr-0 rtl:ml-0"
                                    name={name}
                                    value={option.value}
                                    checked={value === option.value}
                                    onChange={(e) => onChange?.(e.target.value as 'Y' | 'N')}
                                />
                            </div>
                            <input 
                                type="text" 
                                readOnly 
                                value={option.label}
                                className={`form-input ltr:rounded-l-none rtl:rounded-r-none bg-white dark:bg-[#1b2e4b] ${error ? 'border-red-500' : ''}`}
                            />
                        </div>
                    ))}
                </div>
                <ErrorMessage message={error} />
            </div>
        </div>
    )
}; 