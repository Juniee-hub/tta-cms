import { InputHTMLAttributes, TextareaHTMLAttributes, useState, useRef } from 'react';
import { getOracleLength, truncateByteLength } from '@/utils/string';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';

interface BaseFieldProps {
    label: string;
    error?: string;
    className?: string;
    maxLength?: number;  // 자 수 기준 최대 길이
    required?: boolean;
}

interface InputFieldProps extends BaseFieldProps, InputHTMLAttributes<HTMLInputElement> {
    type?: 'text' | 'date' | 'radio' | 'file' | 'hidden';
}

interface FileFieldProps extends InputFieldProps {
    value?: string;
    files?: Array<{ fileName?: string; name?: string; file?: File }>;
    onFileRemove?: (index: number) => void;
    'data-files'?: string;
    accept?: string;
}

interface TextAreaFieldProps extends BaseFieldProps, TextareaHTMLAttributes<HTMLTextAreaElement> {}

interface SelectFieldProps extends BaseFieldProps {
    options: { label: string; value: any }[];
    value?: any;
    onChange?: (value: any) => void;
    placeholder?: string;
    name: string;
}

const CharacterCount = ({ current, max }: { current: number; max?: number }) => (
    <div className="text-body-xs text-gray-500 mt-1">
      {max ? `${current}/${max}자` : `${current}자`}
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
        const [length, setLength] = useState(props.value ? getOracleLength(props.value.toString()) : 0);

        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const newValue = e.target.value;
            const byteLength = getOracleLength(newValue);
            
            if (maxLength && byteLength > maxLength) {
                e.target.value = truncateByteLength(newValue, maxLength);
                setLength(getOracleLength(e.target.value));
            } else {
                setLength(byteLength);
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
        const [length, setLength] = useState(props.value ? getOracleLength(props.value.toString()) : 0);

        const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
            const newValue = e.target.value;
            const byteLength = getOracleLength(newValue);
            
            if (maxLength && byteLength > maxLength) {
                e.target.value = truncateByteLength(newValue, maxLength);
                setLength(getOracleLength(e.target.value));
            } else {
                setLength(byteLength);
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

    File: ({ 
        label, 
        error, 
        className = '', 
        onChange, 
        value,
        required,
        files = [],
        onFileRemove,
        'data-files': dataFiles,
        accept,
        fileInputRef,
        fileDisplayRef,
        ...props 
    }: FileFieldProps & { 
        fileInputRef?: React.RefObject<HTMLInputElement>;
        fileDisplayRef?: React.RefObject<HTMLInputElement>;
    }) => {
        const handleUploadClick = () => {
            fileInputRef?.current?.click();
        };
    
        const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const selectedFiles = e.target.files;
            if (selectedFiles && selectedFiles.length > 0) {
                const filesArray = Array.from(selectedFiles);
                const fileInfos = filesArray.map(file => ({
                    fileName: file.name,
                    file: file
                }));
                
                if (fileDisplayRef?.current) {
                    fileDisplayRef.current.value = `${files.length + filesArray.length}개의 파일이 선택됨`;
                    fileDisplayRef.current.setAttribute('data-files', JSON.stringify([...files, ...fileInfos]));
                }
                
                if (onChange) {
                    e.currentTarget.files = selectedFiles;
                    onChange(e);
                }
            }
        };

        const handleRemoveFile = (index: number) => {
            if (onFileRemove) {
                onFileRemove(index);
                
                const updatedFiles = files.filter((_, i) => i !== index);
                if (fileDisplayRef?.current) {
                    fileDisplayRef.current.value = `${updatedFiles.length}개의 파일이 선택됨`;
                    fileDisplayRef.current.setAttribute('data-files', JSON.stringify(updatedFiles));
                }
            }
        };

        return (
            <div className={`mb-4 items-start justify-between gap-5 sm:flex md:gap-10 ${className}`}>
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
                            onChange={handleFileChange}
                            accept={accept}
                            multiple
                            {...props}
                        />
                        <input
                            ref={fileDisplayRef}
                            type="text"
                            placeholder="현재 등록된 파일이 없습니다."
                            defaultValue={value}
                            readOnly
                            data-files={dataFiles}
                            className={`form-input rounded-l-none ${error ? 'border-red-500' : ''}`}
                        />
                    </div>
                    <ErrorMessage message={error} />
                    
                    {files && files.length > 0 && (
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            {files.map((file, index) => (
                                <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                    <IconPdf className="h-5 w-5" />
                                    <span>{file?.fileName || file?.name}</span>
                                    <button 
                                        type="button" 
                                        onClick={() => handleRemoveFile(index)}
                                        className="text-gray-500 hover:text-gray-700"
                                    >
                                        <IconX className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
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
    ),

    Select: ({ label, options, value,name, onChange, error, className = '', required, placeholder }: SelectFieldProps) => {
        // console.log(value,options);
        const [selectedValue, setSelectedValue] = useState(value);

        const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
            setSelectedValue(e.target.value);
            onChange?.(e.target.value);
        };

        return (
        <div className={`mb-4 items-start justify-between gap-5 sm:flex md:gap-10 ${className}`}>
            <input type="hidden" name={name} value={selectedValue} />
            <label className="w-24 shrink-0 pt-2">
                {label}
                {required && <RequiredMark />}
            </label>
            <div className="flex grow flex-col">
                <select
                    className={`selectize form-select ${error ? 'border-red-500' : ''}`}
                    value={selectedValue || ''}
                    onChange={handleChange}
                >
                    {placeholder && (
                        <option value="" disabled>
                            {placeholder}
                        </option>
                    )}
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <ErrorMessage message={error} />
            </div>
        </div>
    )},

    Hidden: ({ name, value, ...props }: InputHTMLAttributes<HTMLInputElement>) => (
        <input type="hidden" name={name} value={value || ''} {...props} />
    )
}; 