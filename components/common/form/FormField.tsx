import { InputHTMLAttributes, TextareaHTMLAttributes, useState, useRef } from 'react';
import { getOracleLength, truncateByteLength } from '@/utils/string';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import { DEXT5Editor } from 'dext5editor-react';
import DatePicker from '@/components/common/datepicker/date-picker';

interface BaseFieldProps {
    label: string;
    error?: string;
    className?: string;
    maxLength?: number; // 자 수 기준 최대 길이
    required?: boolean;
    count?: boolean;
}

interface InputFieldProps extends BaseFieldProps, InputHTMLAttributes<HTMLInputElement> {
    type?: 'text' | 'date' | 'radio' | 'file' | 'hidden' | 'number';
}

interface FileFieldProps extends InputFieldProps {
    value?: string;
    files?: Array<{ fileName?: string; name?: string; file?: File }>;
    onFileRemove?: (index: number) => void;
    'data-files'?: string;
    accept?: string;
}

interface TextAreaFieldProps extends BaseFieldProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
    rows?: number;
}

interface WebEditorConfig {
    id: string;
    initData?: string;
    config: {
        HandlerUrl: string;
        ImageBaseUrl: string;
    };
}

interface WebEditorFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
    label: string;
    error?: string;
    className?: string;
    required?: boolean;
    editorConfig: WebEditorConfig;
}

interface SelectFieldProps extends BaseFieldProps {
    options: { label: string; value: any; hidden?: boolean }[];
    value?: any;
    onChange?: (value: any) => void;
    placeholder?: string;
    name: string;
    readOnly?: boolean
}

interface DatePickerPeriodFieldProps extends BaseFieldProps {
    startDate: string;
    endDate: string;
    onStartDateChange: (value: string) => void;
    onEndDateChange: (value: string) => void;
    startPlaceholder?: string;
    endPlaceholder?: string;
    minDate?: string;
}

const CharacterCount = ({ current, max }: { current: number; max?: number }) => <div className="mt-1 text-body-xs text-gray-500">{max ? `${current}/${max}자` : `${current}자`}</div>;

const RequiredMark = () => <span className="ml-1 text-red-500">*</span>;

const ErrorMessage = ({ message }: { message?: string }) => (message ? <span className="mt-1 text-sm text-red-500">{message}</span> : null);

export const FormField = {
    Input: ({ label, error, className = '', maxLength, required, count = true, ...props }: InputFieldProps) => {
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
            <div className={`mb-4 items-start justify-between gap-6 sm:flex ${className}`}>
                <label className="w-28 shrink-0 pt-2" htmlFor={props.id}>
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <input 
                        className={`form-input ${error ? 'border-red-500' : ''} ${props.readOnly ? 'cursor-not-allowed' : ''}`} 
                        {...props} 
                        value={props.value || ''} 
                        onChange={handleChange} 
                    />
                    <div className="mt-1 flex items-center justify-between">
                        <ErrorMessage message={error} />
                        {(props.type === 'text' || !props.type) && count && <CharacterCount current={length} max={maxLength} />}
                    </div>
                </div>
            </div>
        );
    },

    TextArea: ({ label, error, className = '', maxLength, required, count = true, rows = 3, ...props }: TextAreaFieldProps) => {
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
            <div className={`mb-4 justify-between gap-6 sm:flex ${className}`}>
                <label className="w-28 shrink-0 pt-2" htmlFor={props.id}>
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <textarea rows={rows} className={`form-textarea min-h-[130px] resize-none ${error ? 'border-red-500' : ''} ${props.readOnly ? 'cursor-not-allowed' : ''}`} {...props} value={props.value || ''} onChange={handleChange} />
                    <div className="mt-1 flex items-center justify-between">
                        <ErrorMessage message={error} />
                        {count && <CharacterCount current={length} max={maxLength} />}
                    </div>
                </div>
            </div>
        );
    },

    WebEditor: ({ label, error, className = '', required, editorConfig, ...props }: WebEditorFieldProps) => {
        return (
            <div className={`mb-4 justify-between gap-6 sm:flex ${className}`}>
                <label className="w-28 shrink-0 pt-2">
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <DEXT5Editor
                        id={editorConfig.id}
                        initData={editorConfig.initData}
                        config={editorConfig.config}
                    />
                    <div className="mt-1 flex items-center justify-between">
                        <ErrorMessage message={error} />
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
                const fileInfos = filesArray.map((file) => ({
                    fileName: file.name,
                    file: file,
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
            <div className={`mb-4 items-start justify-between gap-6 sm:flex ${className}`}>
                <label className="w-28 shrink-0">
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <div className="flex">
                        <button type="button" className="btn btn-info shrink-0 rounded-md" onClick={handleUploadClick}>
                            파일선택
                        </button>
                        <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} accept={accept} multiple {...props} />
                        <input
                            ref={fileDisplayRef}
                            type="text"
                            placeholder="현재 등록된 파일이 없습니다."
                            defaultValue={value}
                            readOnly
                            data-files={dataFiles}
                            className={`form-input rounded-md ${error ? 'border-red-500' : ''}`}
                        />
                    </div>
                    <ErrorMessage message={error} />

                    {files && files.length > 0 && (
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            {files.map((file, index) => (
                                <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                    <IconPdf className="h-5 w-5" />
                                    <span>{file?.fileName || file?.name}</span>
                                    <button type="button" onClick={() => handleRemoveFile(index)} className="text-gray-500 hover:text-gray-700">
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
    Radio: ({
        label,
        options,
        name,
        value,
        onChange,
        error,
        className = '',
        required,
        readOnly,
    }: {
        label: string;
        options: { label: string; value: 'Y' | 'N' }[];
        name: string;
        value?: 'Y' | 'N';
        onChange?: (value: 'Y' | 'N') => void;
        error?: string;
        className?: string;
        required?: boolean;
        readOnly?: boolean;
    }) => (
        <div className={`mb-4 items-start gap-6 sm:flex ${className}`}>
            <label className="w-28 shrink-0 pt-2">
                {label}
                {required && <RequiredMark />}
            </label>
            <div className="flex grow flex-col">
                <div className="flex gap-4">
                    {options.map((option) => (
                        <div key={option.value} className="flex">
                            <div className={`flex items-center justify-center border border-[#e0e6ed] px-3 font-semibold dark:border-[#17263c] dark:bg-[#1b2e4b] ltr:rounded-l-md ltr:border-r-0 rtl:rounded-r-md rtl:border-l-0 ${
                                readOnly ? 'cursor-not-allowed bg-[#f1f2f3]' : ''
                            }`}>
                                <input
                                    type="radio"
                                    className={`form-radio border-[#e0e6ed] text-info dark:border-white-dark ltr:mr-0 rtl:ml-0 ${
                                        value === option.value && readOnly ? 'bg-blue-500 checked:bg-blue-500' : ''
                                    }`}
                                    name={name}
                                    value={option.value}
                                    checked={value === option.value}
                                    onChange={(e) => !readOnly && onChange?.(e.target.value as 'Y' | 'N')}
                                    disabled={readOnly}
                                />
                            </div>
                            <input 
                                type="text" 
                                readOnly 
                                value={option.label} 
                                className={`form-input rounded-md rounded-l-none ${error ? 'border-red-500' : ''} ${
                                    readOnly 
                                        ? `cursor-not-allowed ${value === option.value ? 'bg-blue-50 text-blue-900 dark:bg-blue-900 dark:text-blue-50' : 'bg-[#f1f2f3]'}`
                                        : 'bg-white dark:bg-[#1b2e4b]'
                                }`} 
                            />
                        </div>
                    ))}
                </div>
                <ErrorMessage message={error} />
            </div>
        </div>
    ),

    Select: ({ label, options, value, name, onChange, error, className = '', required, placeholder, readOnly }: SelectFieldProps) => {
        const [selectedValue, setSelectedValue] = useState(value);

        const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
            if (!readOnly) {
                setSelectedValue(e.target.value);
                onChange?.(e.target.value);
            }
        };

        return (
            <div className={`mb-4 items-start justify-between gap-6 sm:flex ${className}`}>
                <input type="hidden" name={name} value={selectedValue} />
                <label className="w-28 shrink-0 pt-2">
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <select 
                        className={`selectize form-select ${error ? 'border-red-500' : ''} ${readOnly ? 'cursor-not-allowed' : ''}`} 
                        value={selectedValue || ''} 
                        onChange={handleChange}
                        disabled={readOnly}
                    >
                        {placeholder && (
                            <option value="" disabled>
                                {placeholder}
                            </option>
                        )}
                        {options.map((option) => (
                            <option key={option.value} value={option.value} hidden={option.hidden}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <ErrorMessage message={error} />
                </div>
            </div>
        );
    },

    Hidden: ({ name, value, ...props }: InputHTMLAttributes<HTMLInputElement>) => <input type="hidden" name={name} value={value || ''} {...props} />,

    DatePickerPeriod: ({ 
        label, 
        error, 
        className = '', 
        required,
        startDate,
        endDate,
        onStartDateChange,
        onEndDateChange,
        startPlaceholder = "시작일",
        endPlaceholder = "종료일",
        minDate
    }: DatePickerPeriodFieldProps) => {
        console.log(1111, startDate);
        return (
            <div className={`mb-4 items-start justify-between gap-6 sm:flex ${className}`}>
                <label className="w-28 shrink-0 pt-2">
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <div className="flex items-center gap-2">
                        <DatePicker
                            value={startDate || ''}
                            onChange={(date) => onStartDateChange(date.toISOString())}
                            placeholder={startPlaceholder}
                            minDate={minDate ? new Date(minDate) : undefined}
                        />
                        <span className="px-2">~</span>
                        <DatePicker
                            value={endDate || ''}
                            onChange={(date) => onEndDateChange(date.toISOString())}
                            placeholder={endPlaceholder}
                            minDate={minDate ? new Date(minDate) : undefined}
                        />
                    </div>
                    <ErrorMessage message={error} />
                </div>
            </div>
        );
    },
};
