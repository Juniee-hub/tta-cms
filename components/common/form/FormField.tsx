import Select from 'react-select';
import { InputHTMLAttributes, TextareaHTMLAttributes, useState, useRef, useEffect } from 'react';
import { getOracleLength, truncateByteLength } from '@/utils/string';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import { DEXT5Editor } from 'dext5editor-react';
import DatePicker from '@/components/common/datepicker/date-picker';
import Image from 'next/image';
import { ChangeEvent } from 'react';
import { FileAttachmentButton, FileDeleteButton } from '@/components/common/button/file';
import { UseFormSetValue } from 'react-hook-form';
import { OptionSelectItem, selectStyles } from '@/utils/select';
import { removeHtmlTags } from '@/lib/utils';
import { FormColor } from '@/components/common/color/form-color';
import { IconSelector } from '@/components/common/icon/icon-selector';
import { PreviewModal } from '@/components/common/modal/PreviewModal';
import PDFViewerCommon from '../PDFController/PDFControllerCommon';

export const FormLabel = 'font-medium shrink-0 md:pt-2';

interface BaseFieldProps {
    label: string;
    error?: string;
    className?: string;
    bgColor?: string;
    maxLength?: number; // 자 수 기준 최대 길이
    required?: boolean;
    count?: boolean;
    disabled?: boolean;
    minWidth?: string;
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
    oneFile?: boolean;
}

interface TextAreaFieldProps extends BaseFieldProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
    rows?: number;
}

interface WebEditorConfig {
    id: string;
    initData?: string;
    config?: {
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
    minWidth?: string;
    site?: string;
    setValue?: UseFormSetValue<any>;
    readOnly?: boolean;
}

interface SelectFieldProps extends BaseFieldProps {
    options: { label: string; value: any; hidden?: boolean }[];
    value?: any;
    onChange?: (value: any) => void;
    placeholder?: string;
    name: string;
    readOnly?: boolean;
}

interface DatePickerPeriodFieldProps extends BaseFieldProps {
    startDate: string;
    endDate: string;
    onStartDateChange: (value: string) => void;
    onEndDateChange: (value: string) => void;
    startPlaceholder?: string;
    endPlaceholder?: string;
    minDate?: string;
    readOnly?: boolean;
    format?: string;
}

interface DatePickerFieldProps extends BaseFieldProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    minDate?: string | undefined;
    readOnly?: boolean;
    format?: string;
}

interface FileAttachmentFormProps {
    label?: string;
    files: any[];
    setFiles: (files: any[]) => void;
    register?: any;
    setValue?: UseFormSetValue<any>;
    setValueParameterName?: string;
    setActiveDeleteFile?: (active: boolean) => void;
    activeDeleteFile?: boolean;
    handleSetFileDeleteIds?: (fileId: number) => void;
    error?: string;
    required?: boolean;
    readOnly?: boolean;
    isView?: boolean;
    downloadHandler?: (any) => void;
    className?: string;
    minWidth?: string;
    showFileName?: boolean;
    onlyOneFile?: boolean;
    placeholder?: string;
    accept?: string;
    oneFile?: boolean;
    _type?: string;
}

interface FileAttachmentFormWithPreviewProps extends BaseFieldProps {
    register?: any;
    setValue?: UseFormSetValue<any>;
    setValueParameterName?: string;
    error?: string;
    files?: any;
    setFiles?: (files: any) => void;
    isActiveDeleteFile?: boolean;
    handleSetFileDelete?: () => void;
    setActiveDeleteFile?: (active: number[]) => void;
    handleSetFileDeleteIds?: (fileId: number) => void;
    readOnly?: boolean;
    isView?: boolean;
    downloadHandler?: (file: any) => void;
    imagePreview?: string | null;
    setImagePreview?: (preview: string | null) => void;
}

interface CheckboxFieldProps extends BaseFieldProps {
    options: { label: string; value: number; checked?: boolean }[];
    onChange: (value: number, checked: boolean, options: { label: string; value: number; checked?: boolean }[]) => void;
    className?: string;
}

const CharacterCount = ({ current, max }: { current: number; max?: number }) => <div className="mt-1 text-body-xs text-gray-500">{max ? `${current}/${max}자` : `${current}자`}</div>;

const RequiredMark = () => <span className="ml-1 text-red-500">*</span>;

const ErrorMessage = ({ message }: { message?: string }) =>
    message ? (
        <span className="mt-1 inline-flex items-center gap-1 text-sm text-red-500">
            <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M1.33337 7.99984C1.33337 11.6817 4.31814 14.6665 8.00004 14.6665C11.6819 14.6665 14.6667 11.6817 14.6667 7.99984C14.6667 4.31794 11.6819 1.33317 8.00004 1.33317C4.31814 1.33317 1.33337 4.31794 1.33337 7.99984Z"
                    fill="#DE3412"
                />
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M6.37664 5.62301C6.16836 5.41473 5.83068 5.41473 5.6224 5.62301C5.41412 5.83129 5.41412 6.16897 5.6224 6.37725L7.24579 8.00065L5.62344 9.62301C5.41516 9.83129 5.41516 10.169 5.62344 10.3773C5.83172 10.5855 6.1694 10.5855 6.37768 10.3773L8.00004 8.7549L9.6224 10.3773C9.83068 10.5855 10.1684 10.5855 10.3766 10.3773C10.5849 10.169 10.5849 9.83129 10.3766 9.62301L8.75429 8.00065L10.3777 6.37725C10.586 6.16897 10.586 5.83129 10.3777 5.62301C10.1694 5.41473 9.83172 5.41473 9.62344 5.62301L8.00004 7.2464L6.37664 5.62301Z"
                    fill="white"
                />
            </svg>
            {message}
        </span>
    ) : null;

export const RequiredSet = {
    RequiredMark: RequiredMark,
    ErrorMessage: ErrorMessage,
};

export const FormField = {
    Input: ({ label, error, className = '', maxLength, required, count = true, minWidth = 'min-w-[6.25rem]', bgColor = '', ...props }: InputFieldProps) => {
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

        const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
            if (props.type === 'number') {
                const charCode = e.charCode;
                // 숫자와 백스페이스, 화살표 키만 허용
                if (charCode < 48 || charCode > 57) {
                    e.preventDefault();
                    return;
                }
            }
        };

        return (
            <div className={`mb-4 items-start justify-between gap-4 sm:flex ${className}`}>
                {/* <label className={`${minWidth} shrink-0 md:pt-2`} htmlFor={props.id}> */}
                <label className={`${minWidth}  ${FormLabel}`} htmlFor={props.id}>
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <input
                        className={`form-input ${error ? 'border-red-500' : ''} ${bgColor}`}
                        type={props.type}
                        id={props.id}
                        value={props.value || ''}
                        readOnly={props.readOnly}
                        onChange={handleChange}
                        onKeyPress={handleKeyPress}
                        min={props.type === 'number' ? 1 : undefined}
                        placeholder={props.placeholder}
                    />

                    <div className="mt-1 flex items-center justify-between">
                        <ErrorMessage message={error} />
                        {(props.type === 'text' || !props.type) && count && <CharacterCount current={length} max={maxLength} />}
                    </div>
                </div>
            </div>
        );
    },

    TextArea: ({ label, error, className = '', maxLength, required, count = true, rows = 3, minWidth = 'min-w-[6.25rem]', disabled, ...props }: TextAreaFieldProps) => {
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
            <div className={`mb-4 justify-between gap-4 sm:flex ${className}`}>
                <label className={`${minWidth}  ${FormLabel}`} htmlFor={props.id}>
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <textarea
                        className={`form-textarea min-h-[130px] resize-none ${error ? 'border-red-500' : ''} ${props.readOnly ? FormColor.readOnlyColor : ''} ${
                            disabled ? FormColor.disabledColor : ''
                        }`}
                        {...props}
                        value={props.value || ''}
                        onChange={handleChange}
                    />
                    <div className="mt-1 flex items-center justify-between">
                        <ErrorMessage message={error} />
                        {count && <CharacterCount current={length} max={maxLength} />}
                    </div>
                </div>
            </div>
        );
    },

    WebEditor: ({ label, error, className = '', setValue, required, editorConfig, minWidth = 'min-w-[6.25rem]', site = 'portal', readOnly = false, ...props }: WebEditorFieldProps) => {
        const config =
            site == 'portal'
                ? {
                      HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
                      ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
                      Width: '100%',
                  }
                : {
                      HandlerUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL + '/api/v1/web-editor',
                      ImageBaseUrl: process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL,
                      Width: '100%',
                  };

        const [isEditorReady, setIsEditorReady] = useState(false);
        const [showPreview, setShowPreview] = useState(false);
        const [previewContent, setPreviewContent] = useState('');
        const [deviceType, setDeviceType] = useState('mobile');

        useEffect(() => {
            const checkEditor = setInterval(() => {
                if ((window as any).DEXT5 && (window as any).DEXT5.getEditor) {
                    setIsEditorReady(true);
                    clearInterval(checkEditor);
                }
            }, 100);

            return () => clearInterval(checkEditor);
        }, []);

        useEffect(() => {
            if (!isEditorReady || !setValue) return;

            try {
                const editorContent = (window as any).DEXT5.getBodyValue(editorConfig.id) || '';
                setValue(editorConfig.id, removeHtmlTags(editorContent));
            } catch (error) {
                console.log('DEXT5 editor error:', error);
            }
        }, [isEditorReady, setValue]);

        const handleOpenPreview = (event: React.MouseEvent<HTMLButtonElement>) => {
            event.preventDefault();
            if (isEditorReady) {
                try {
                    const content = (window as any).DEXT5.getBodyValue(editorConfig.id) || '';
                    setPreviewContent(content);
                    setShowPreview(true);
                } catch (error) {
                    console.log('Error getting editor content:', error);
                }
            }
        };

        return (
            <>
                {!readOnly ? (
                    <div className={`mb-4 justify-between gap-4 sm:flex ${className}`}>
                        <label className={`${minWidth} ${FormLabel}`}>
                            {label}
                            {required && <RequiredMark />}
                        </label>
                        <div className="flex grow flex-col">
                            <div className='flex gap-2 mb-2'>
                                <button 
                                    type="button" 
                                    className="btn btn-info shrink-0 rounded-md"
                                    onClick={handleOpenPreview}
                                >
                                    미리보기
                                </button>
                            </div>
                            <DEXT5Editor id={editorConfig.id} initData={editorConfig.initData} config={config} readOnly={readOnly} />
                            <div className="mt-1 flex items-center justify-between">
                                <ErrorMessage message={error} />
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className={`mb-4 justify-between gap-4 sm:flex ${className}`}>
                        <label className={`${minWidth} ${FormLabel}`}>
                            {label}
                            {required && <RequiredMark />}
                        </label>
                        <div className="flex grow flex-col">
                            <div
                                className={`form-textarea min-h-[130px] resize-none ${error ? 'border-red-500' : ''} ${readOnly ? FormColor.readOnlyColor : ''}`}
                                style={{ minHeight: '12rem' }}
                                dangerouslySetInnerHTML={{
                                    __html: editorConfig?.initData || '',
                                }}
                            />
                        </div>
                    </div>
                )}

                {showPreview && (
                    <PreviewModal
                        isOpen={showPreview}
                        onClose={() => setShowPreview(false)}
                        content={previewContent}
                    />
                )}
            </>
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
        minWidth = 'min-w-[6.25rem]',
        oneFile = false,
        ...props
    }: FileFieldProps & {
        fileInputRef?: React.RefObject<HTMLInputElement>;
        fileDisplayRef?: React.RefObject<HTMLInputElement>;
        oneFile?: boolean;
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
            <>
                <div className={`mb-4 items-start justify-between gap-4 sm:flex ${className}`}>
                    {/* <label className={`${minWidth} shrink-0 md:pt-2`} htmlFor={props.id}> */}
                    <label className={`${minWidth}  ${FormLabel}`} htmlFor={props.id}>
                        {label}
                        {required && <RequiredMark />}
                    </label>
                    <div className="flex grow gap-2">
                        <button type="button" className="btn btn-info shrink-0 rounded-md" onClick={handleUploadClick}>
                            파일선택
                        </button>
                        <input ref={fileInputRef} type="file" multiple {...props} accept={accept} onChange={handleFileChange} className="hidden" />
                        <input
                            ref={fileDisplayRef}
                            type="text"
                            placeholder="현재 등록된 파일이 없습니다."
                            // defaultValue={value}
                            value={`${files.length}개의 파일이 등록되었습니다.`}
                            readOnly
                            data-files={dataFiles}
                            className={`form-input rounded-md ${error ? 'border-red-500' : ''}`}
                        />
                        <ErrorMessage message={error} />
                    </div>
                </div>

                {files.length > 0 && (
                    <div className={`mb-4 items-start gap-4 text-sm sm:flex ${className}`}>
                        {/* <div className={`${minWidth} shrink-0 md:pt-2`}></div> */}
                        // {/* <div className={`${minWidth} font-semibold shrink-0 md:pt-2`}></div> */}
                        <div className="flex flex-wrap items-center gap-2">
                            {files.map((file, index) => (
                                <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                    <IconPdf className="!h-5 !w-5" />
                                    <span>{file?.fileName || file?.name}</span>
                                    <button type="button" onClick={() => handleRemoveFile(index)}>
                                        <IconX />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </>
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
        minWidth = 'min-w-[6.25rem]',
        ...props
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
        minWidth?: string;
        props?: any;
    }) => (
        <div className={`mb-4 items-start justify-between gap-4 sm:flex ${className}`}>
            <label className={`${minWidth}  ${FormLabel}`} htmlFor={props.id}>
                {label}
                {required && <RequiredMark />}
            </label>
            <div className="mt-2 flex grow flex-col">
                <div className="flex gap-4">
                    {options.map((option) => (
                        <label key={option.value} className={`tta-radio ${readOnly ? 'cursor-not-allowed' : ''}`}>
                            {option.label}
                            <input type="radio" name={name} value={option.value} checked={value === option.value} onChange={(e) => onChange?.(e.target.value as 'Y' | 'N')} disabled={readOnly} />
                            <span className={`tta-radio--checkmark ${readOnly ? 'cursor-not-allowed' : ''}`}></span>
                        </label>
                    ))}
                </div>
                <ErrorMessage message={error} />
            </div>
        </div>
    ),

    MultiRadio: ({
        label,
        options,
        name,
        value,
        onChange,
        error,
        className = '',
        required,
        readOnly,
        minWidth = 'min-w-[6.25rem]',
        ...props
    }: {
        label: string;
        options: { label: string; value: string }[];
        name: string;
        value?: string;
        onChange?: (value: string) => void;
        error?: string;
        className?: string;
        required?: boolean;
        readOnly?: boolean;
        minWidth?: string;
        props?: any;
    }) => (
        <div className={`mb-4 items-start justify-between gap-4 sm:flex ${className}`}>
            <label className={`${minWidth}  ${FormLabel}`} htmlFor={props.id}>
                {label}
                {required && <RequiredMark />}
            </label>
            <div className="mt-2 flex grow flex-col">
                <div className="flex gap-4">
                    {options.map((option) => (
                        <label key={option.value} className={`tta-radio ${readOnly ? 'cursor-not-allowed' : ''}`}>
                            {option.label}
                            <input type="radio" name={name} value={option.value} checked={value === option.value} onChange={(e) => onChange?.(e.target.value as 'Y' | 'N')} disabled={readOnly} />
                            <span className={`tta-radio--checkmark ${readOnly ? 'cursor-not-allowed' : ''}  ${value !== option.value && readOnly ? 'bg-gray-200' : ''}`}></span>
                        </label>
                    ))}
                </div>
                <ErrorMessage message={error} />
            </div>
        </div>
    ),

    Select: ({ label, options, value, name, onChange, error, className = 'relative z-10', required, placeholder, readOnly, disabled, minWidth = 'min-w-[6.25rem]', ...props }: SelectFieldProps) => {
        const [selectedValue, setSelectedValue] = useState(value);

        useEffect(() => {
            setSelectedValue(value ?? null);
        }, [value]);

        const handleChange = (selectedOption: OptionSelectItem | null) => {
            if (selectedOption) {
                setSelectedValue(selectedOption.value);
                onChange?.(selectedOption.value);
            } else {
                setSelectedValue(null);
                onChange?.(null);
            }
        };

        return (
            <div className={`mb-4 items-start justify-between gap-4 sm:flex ${className}`}>
                <input type="hidden" name={name} value={selectedValue} />
                <label className={`${minWidth}  ${FormLabel}`} htmlFor={props.id}>
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className="flex grow flex-col">
                    <Select
                        className="tta-select"
                        classNamePrefix="react-select"
                        options={options.filter((option) => !option.hidden)}
                        placeholder={''}
                        styles={selectStyles}
                        components={{ IndicatorSeparator: () => null }}
                        onChange={handleChange}
                        value={options.find((option) => option.value === selectedValue) || null}
                        isDisabled={disabled || readOnly}
                        menuPosition="fixed"
                        noOptionsMessage={() => '선택 가능한 항목이 없습니다.'}
                    />
                    <ErrorMessage message={error} />
                </div>
            </div>
        );
    },

    DatePickerPeriod: ({
        label,
        error,
        className = '',
        required,
        startDate,
        endDate,
        onStartDateChange,
        onEndDateChange,
        startPlaceholder = '시작일',
        endPlaceholder = '종료일',
        minDate,
        minWidth = 'min-w-[6.25rem]',
        readOnly = false,
        format,
        ...props
    }: DatePickerPeriodFieldProps) => {
        return (
            <div className={`mb-4 items-start justify-between gap-4 sm:flex ${className}`}>
                {/* <label className={`${minWidth} shrink-0 md:pt-2`} htmlFor={props.id}> */}
                <label className={`${minWidth}  ${FormLabel}`} htmlFor={props.id}>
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
                            readOnly={readOnly}
                            dateFormat={format}
                        />
                        <span className="px-2">~</span>
                        <DatePicker
                            value={endDate || ''}
                            onChange={(date) => onEndDateChange(date.toISOString())}
                            placeholder={endPlaceholder}
                            minDate={minDate ? new Date(minDate) : undefined}
                            readOnly={readOnly}
                            dateFormat={format}
                        />
                    </div>
                    <ErrorMessage message={error} />
                </div>
            </div>
        );
    },

    DatePicker: ({
        label,
        error,
        className = '',
        required,
        minWidth = 'min-w-[6.25rem]',
        value,
        onChange,
        placeholder = '날짜 선택',
        minDate,
        readOnly = false,
        format,
        ...props
    }: DatePickerFieldProps) => {
        return (
            <div className={`mb-4 items-start justify-between gap-4 sm:flex`}>
                <label className={`${minWidth}  ${FormLabel}`} htmlFor={props.id}>
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className={`flex grow flex-col ${className}`}>
                    <DatePicker
                        value={value}
                        onChange={(date) => onChange(date.toISOString())}
                        placeholder={placeholder}
                        minDate={minDate ? new Date(minDate) : undefined}
                        readOnly={readOnly}
                        dateFormat={format}
                    />
                    <ErrorMessage message={error} />
                </div>
            </div>
        );
    },

    YearPicker: ({
        label,
        error,
        className = '',
        required,
        minWidth = 'min-w-[6.25rem]',
        value,
        onChange,
        placeholder = '연도 선택',
        minYear,
        maxYear,
        readOnly = false,
        ...props
    }: {
        label: string;
        error?: string;
        className?: string;
        required?: boolean;
        minWidth?: string;
        value: string;
        onChange: (value: string) => void;
        placeholder?: string;
        minYear?: number;
        maxYear?: number;
        readOnly?: boolean;
    }) => {
        const currentYear = new Date().getFullYear();
        const years = Array.from(
            { length: (maxYear || currentYear) - (minYear || currentYear - 100) + 1 },
            (_, i) => (minYear || currentYear - 100) + i
        ).reverse();

        return (
            <div className={`mb-4 items-start justify-between gap-4 sm:flex`}>
                <label className={`${minWidth}  ${FormLabel}`} htmlFor={props.id}>
                    {label}
                    {required && <RequiredMark />}
                </label>
                <div className={`flex grow flex-col ${className}`}>
                    <select
                        className={`form-select ${error ? 'border-red-500' : ''} ${readOnly ? FormColor.readOnlyColor : ''}`}
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        disabled={readOnly}
                    >
                        <option value="">{placeholder}</option>
                        {years.map((year) => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))}
                    </select>
                    <ErrorMessage message={error} />
                </div>
            </div>
        );
    },

    FileAttachmentForm: ({
        label = '첨부파일',
        files,
        setFiles,
        setValue,
        setValueParameterName = 'files',
        register,
        setActiveDeleteFile,
        handleSetFileDeleteIds,
        className = '',
        error,
        required,
        readOnly,
        isView,
        downloadHandler,
        minWidth = 'min-w-[6.25rem]',
        showFileName = false,
        onlyOneFile = false,
        placeholder = '선택된 파일이 없습니다.',
        accept = '*.*',
        oneFile = false,
        _type,
        ...props
    }: FileAttachmentFormProps) => {
        const fileInputRef = useRef<HTMLInputElement | null>(null);

        const handleUploadClick = () => {
            if (fileInputRef.current) {
                fileInputRef.current.click();
            }
        };

        const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
            const selectedFiles = e.target.files;

            if (selectedFiles && selectedFiles.length > 0) {
                if (onlyOneFile) {
                    setFiles([selectedFiles[0]]);
                    if (register || setValue) {
                        if (register) {
                            register(setValueParameterName).onChange(e);
                        }
                        if (setValue) {
                            setValue(setValueParameterName, [selectedFiles[0]]);
                        }
                    }
                } else {
                    // Convert FileList to Array and add all selected files
                    const newFiles = Array.from(selectedFiles);
                    setFiles([...files, ...newFiles]);
                    if (register || setValue) {
                        if (register) {
                            register(setValueParameterName).onChange(e);
                        }
                        if (setValue) {
                            setValue(setValueParameterName, [...files, ...newFiles]);
                        }
                    }
                }

                if (setActiveDeleteFile) {
                    setActiveDeleteFile(true);
                }
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            }
        };

        const handleRemoveFile = (indexToRemove: number) => {
            setFiles([...files.filter((_, index) => index !== indexToRemove)]);
            if (setValue) {
                setValue(setValueParameterName, [...files.filter((_, index) => index !== indexToRemove)]);
            }
            if (files.length - 1 === 0) {
                if (setActiveDeleteFile) {
                    setActiveDeleteFile(false);
                }
            }
        };

        return (
            <>
                <div className={`mb-4 items-start justify-between gap-4 sm:flex ${className}`}>
                    {/* <label className={`${minWidth} shrink-0 md:pt-2`}> */}
                    <label className={`${minWidth}  ${FormLabel}`} htmlFor={props.id}>
                        {label}
                        {required && <span className="ml-1 text-red-500">*</span>}
                    </label>
                    <div className="flex-1">
                        <div className="flex grow gap-2">
                            {!readOnly && <FileAttachmentButton text="파일선택" onClick={handleUploadClick} />}
                            <input ref={fileInputRef} id="fileInput" type="file" accept={accept} onChange={handleFileChange} className="hidden" multiple={!onlyOneFile} />
                            <input
                                type="text"
                                id="attachment"
                                placeholder={placeholder}
                                value={files.length > 0 ? (showFileName ? files.map((file) => file.fileName || file.name).join(', ') : files.length + '개의 파일이 선택됨') : placeholder}
                                // readOnly
                                className={`form-input rounded-md rounded-r-md ${readOnly ? FormColor.readOnlyColor : ''}`}
                            />
                        </div>
                        {files.length === 0 && <ErrorMessage message={error} />}
                    </div>
                </div>
                {files.length > 0 && (
                    <div className={`mb-4 items-start justify-start gap-4 sm:flex ${className}`}>
                        {/* <div className={`${minWidth} shrink-0 md:pt-2`}></div> */}
                        <div className={`${minWidth} shrink-0 font-semibold md:pt-2`}></div>
                        <div className="flex flex-wrap items-center gap-2">
                            {files.length > 0 &&
                                !showFileName &&
                                files.map((file: any, index: number) => (
                                    <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                        {/* {getFileIcon(file.fileName || file.name || file.imageName)} */}
                                        <IconSelector filename={file.fileName || file.name || file.imageName} className="!mx-auto" height={16} width={16} />
                                        {_type&& (file.fileId || file.imageApi || file.mgnFileId) ? (
                                            <PDFViewerCommon fileName={file.fileName || file.name || file.imageName} fileId={file.fileId || file.imageApi || file.mgnFileId} type={_type} />
                                        ) : (
                                            <span className={isView ? 'cursor-pointer text-blue-600 hover:text-blue-800' : ''} onClick={() => isView && downloadHandler && downloadHandler(file)}>
                                                {file.fileName || file.name || file.imageName}
                                        </span>)}
                                        {!readOnly &&
                                            ((file.fileId || file.imageApi || file.mgnFileId) && handleSetFileDeleteIds ? (
                                                <button
                                                    type="button"
                                                    onClick={() => handleSetFileDeleteIds(file.fileId ? file.fileId : file.imageApi ? file.imageApi.split('/').pop() : file.mgnFileId)}
                                                    className="text-red-500 hover:text-red-700"
                                                >
                                                    <IconX className="!h-4 !w-4" />
                                                </button>
                                            ) : (
                                                <button type="button" onClick={() => handleRemoveFile(index)} className="text-red-500 hover:text-red-700">
                                                    <IconX className="!h-4 !w-4" />
                                                </button>
                                            ))}
                                    </div>
                                ))}
                        </div>
                    </div>
                )}
            </>
        );
    },

    FileAttachmentFormWithPreview: ({
        files,
        setFiles,
        isActiveDeleteFile,
        handleSetFileDelete,
        setActiveDeleteFile,
        handleSetFileDeleteIds,
        className = '',
        error,
        required,
        readOnly,
        minWidth = 'min-w-[6.25rem]',
        register,
        setValue,
        setValueParameterName = 'file',
        imagePreview,
        setImagePreview,
        ...props
    }: FileAttachmentFormWithPreviewProps) => {
        const fileInputRef = useRef<HTMLInputElement | null>(null);

        const handleUploadClick = () => {
            if (!readOnly) {
                fileInputRef.current?.click();
            }
        };

        const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
            if (handleSetFileDelete) {
                handleSetFileDelete();
            }

            if (e.target.files && e.target.files.length > 0) {
                const uploadedFile = e.target.files[0];
                setFiles?.(uploadedFile);

                // 이미지 프리뷰 생성
                const previewUrl = URL.createObjectURL(uploadedFile);
                setImagePreview?.(previewUrl);

                if (register && setValue) {
                    register(setValueParameterName).onChange(e);
                    setValue(setValueParameterName, uploadedFile);
                }
            }
        };

        return (
            <div className={`mb-4 flex flex-col items-start gap-4 sm:flex-row sm:items-start ${className}`}>
                <label htmlFor="image" className={`shrink-0 pt-2 text-left font-medium ${minWidth}`}>
                    {props.label || '이미지'}
                    {required && <span className="ml-1 text-red-500">*</span>}
                </label>
                <div className="flex grow flex-col gap-2">
                    <div className="flex h-72 w-full items-center justify-center rounded-md border border-tta-color/border-input-fill p-4">
                        {imagePreview ? (
                            <div className="relative h-full w-full">
                                <Image src={imagePreview} alt="Preview" fill className="object-contain" sizes="(max-width: 768px) 100vw, 700px" priority />
                            </div>
                        ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gray-200 font-bold text-gray-500">이미지 없음</div>
                        )}
                    </div>

                    <div className="flex-1">
                        <div className="flex grow gap-2">
                            <FileAttachmentButton text="파일선택" onClick={handleUploadClick} disabled={readOnly} />
                            <input
                                ref={(e) => {
                                    if (register) {
                                        register('file').ref(e);
                                    }
                                    fileInputRef.current = e;
                                }}
                                type="file"
                                className="hidden"
                                onChange={handleFileChange}
                                accept="image/*"
                                disabled={readOnly}
                            />
                            <input
                                type="text"
                                placeholder="현재 등록된 파일이 없습니다."
                                value={files?.name ? '이미지 업로드 완료' : imagePreview ? '이미지 업로드 완료' : ''}
                                // readOnly
                                className={`form-input rounded-md rounded-r-md ${error ? 'border-red-500' : ''} ${readOnly ? FormColor.readOnlyColor : ''}`}
                            />
                            {/* {!readOnly && (files || imagePreview) && <FileDeleteButton text="삭제" onClick={handleRemoveFile} />} */}
                        </div>
                    </div>
                    {error && <ErrorMessage message={error} />}
                </div>
            </div>
        );
    },

    Checkbox: ({
        label,
        options,
        onChange,
        error,
        className = '',
        required,
        minWidth = 'min-w-[6.25rem]',
        ...props
    }: {
        label: string;
        options: { label: string; value: number; checked?: boolean }[];
        onChange: (value: number, checked: boolean, options: { label: string; value: number; checked?: boolean }[]) => void;
        error?: string;
        className?: string;
        required?: boolean;
        minWidth?: string;
        props?: any;
    }) => (
        <div className={`mb-4 items-start justify-between gap-4 sm:flex ${className}`}>
            <label className={`${minWidth}  ${FormLabel}`} htmlFor={props.id}>
                {label}
                {required && <RequiredMark />}
            </label>
            <div className="mt-2 flex grow flex-col">
                <div className="flex gap-4">
                    {options.map((option) => (
                        <label key={option.value} className="tta-checkbox">
                            {option.label}
                            <input
                                type="checkbox"
                                // className="form-checkbox hover:border-tta-bg/primary"
                                checked={option.checked}
                                onChange={(e) => onChange(option.value, e.target.checked, options)}
                            />
                            <span className="tta-checkbox--checkmark"></span>
                        </label>
                    ))}
                </div>
                <ErrorMessage message={error} />
            </div>
        </div>
    ),

    RejectNote: ({
        // label,
        value,
        onChange,
        error,
        className = '',
        required,
        minWidth = 'min-w-[6.25rem]',
        maxLength = 100,
        placeholder = '반려 사유를 입력하세요.',
        ...props
    }: {
        // label: string;
        value: string;
        onChange: (value: string) => void;
        error?: string;
        className?: string;
        required?: boolean;
        minWidth?: string;
        maxLength?: number;
        placeholder?: string;
        props?: any;
    }) => (
        <div className="flex grow flex-col">
            <textarea className="form-input flex h-32 flex-col gap-3 rounded border" placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} maxLength={maxLength} />
            <div className="mt-1 flex items-center justify-between">
                <CharacterCount current={value.length} max={maxLength} />
            </div>
            <ErrorMessage message={error} />
        </div>
    ),
};
