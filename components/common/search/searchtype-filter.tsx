import Select from 'react-select';
import DatePicker from '../datepicker/date-picker';
import { OptionSelectItem, selectStyles } from '@/utils/select';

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
    DateParams?: string[];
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
    DateParams,
}: SearchConditionFilterProps) => {
    const handleSelectChange = (selectedOption: OptionSelectItem | null) => {
        if (selectedOption) {
            onSearchTypeChange(selectedOption.value); // Pass only the value
        }
    };

    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <label className="mb-0 min-w-[6.25rem] text-body-sm md:text-body-md">{label}</label>
            <Select
                className="tta-select"
                classNamePrefix="react-select"
                options={options.map((option) => ({ label: option.title, value: option.accessor }))}
                placeholder={''}
                styles={selectStyles}
                components={{ IndicatorSeparator: () => null }}
                onChange={handleSelectChange}
                defaultValue={{ label: options[0].title, value: options[0].accessor }}
                // isDisabled={true}
            />
            {!DateParams?.includes(searchType) && (
                <input type="text" className="tta-input tta-input--md md:flex-1" value={keyword} onChange={(e) => onKeywordChange(e.target.value)} onKeyPress={onKeyPress} placeholder={placeholder} />
            )}
            {DateParams?.includes(searchType) && <DatePicker value={keyword} onChange={(date) => onKeywordChange(date.toISOString())} />}
        </div>
    );
};
