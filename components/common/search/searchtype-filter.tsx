import DatePicker from "../datepicker/date-picker";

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
    placeholder = "검색어 입력",
    DateParams
}: SearchConditionFilterProps) => {
    return (
        <div className="flex items-center">
            <label className="w-32 text-label-md">{label}</label>
            <select
                className="form-select w-full sm:w-[150px]"
                value={searchType}
                onChange={(e) => onSearchTypeChange(e.target.value)}
            >
                {options.map((option) => (
                    <option key={option.accessor} value={option.accessor}>
                        {option.title}
                    </option>
                ))}
            </select>
            {!DateParams?.includes(searchType) && (
                <input
                    type="text"
                    className="form-input flex-1 ml-2"
                    value={keyword}
                    onChange={(e) => onKeywordChange(e.target.value)}
                    onKeyPress={onKeyPress}
                    placeholder={placeholder}
                />
            )}
            {DateParams?.includes(searchType) && (
                <DatePicker
                    value={keyword}
                    onChange={(date) => onKeywordChange(date.toISOString())}
                />
            )}
        </div>
    );
};