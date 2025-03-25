import Select from 'react-select';
import DatePicker from '../datepicker/date-picker';
import { OptionSelectItem, selectStyles } from '@/utils/select';
import { DatePickerPeriodFilter } from './datepicker-filter';

interface SearchConditionOption {
    accessor: string;
    title: string;
}

interface SearchConditionFilterProps {
    label?: string;
    searchType: string;
    keyword: string;
    options: SearchConditionOption[];
    onSearchTypeChange: (value: string) => void;
    onKeywordChange: (value: string) => void;
    onKeyPress?: (e: React.KeyboardEvent) => void;
    placeholder?: string;
    className?: string;
    DateParams?: string[];
    startDate?: string;
    endDate?: string;
    onStartDateChange?: (value: string) => void;
    onEndDateChange?: (value: string) => void;
    minWidth?: string;
    maxLength?: number;
}

export const SearchConditionFilter = ({
    label = '검색 조건',
    searchType,
    keyword,
    options,
    onSearchTypeChange,
    onKeywordChange,
    onKeyPress,
    placeholder = '검색어 입력',
    className = 'relative z-10',
    DateParams,
    startDate,
    endDate,
    onStartDateChange,
    onEndDateChange,
    minWidth='min-w-[6.25rem]',
    maxLength = 300,
}: SearchConditionFilterProps) => {
    const handleSelectChange = (selectedOption: OptionSelectItem | null) => {
        if (selectedOption) {
            onSearchTypeChange(selectedOption.value); // Pass only the value
        }
    };

    return (
        <div className={`flex flex-col gap-4 md:flex-row md:items-center ${className}`}>
            <label className={`mb-0 ${minWidth} text-body-sm md:text-body-md font-medium`}>{label}</label>
            <Select
                className="tta-select"
                classNamePrefix="react-select"
                options={options.map((option) => ({ label: option.title, value: option.accessor }))}
                placeholder={''}
                styles={selectStyles}
                components={{ IndicatorSeparator: () => null }}
                onChange={handleSelectChange}
                value={{ label: options.find(opt => opt.accessor === searchType)?.title || options[0].title, 
                        value: searchType || options[0].accessor }}
            />
            {!DateParams?.includes(searchType) && (
                <input type="text" className="tta-input tta-input--md md:flex-1" value={keyword} onChange={(e) => onKeywordChange(e.target.value)} onKeyPress={onKeyPress} placeholder={placeholder} maxLength={maxLength} />
            )}
            {DateParams?.includes(searchType) && 
                <DatePickerPeriodFilter 
                    label={label} 
                    startDate={startDate || new Date().toISOString()}
                    endDate={endDate || new Date().toISOString()}
                    startDateChange={(date) => onStartDateChange?.(date)}
                    endDateChange={(date) => onEndDateChange?.(date)}
                    noLabel={true}
                />
            }
        </div>
    );
};
