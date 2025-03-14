export type OptionSelectItem = {
    value: string;
    label: string;
};
export const selectStyles = {
    control: (base, state) => ({
        ...base,
        height: '40px',
        'min-height': '40px',
        borderRadius: '6px',
        boxShadow: state.isFocused ? '0px 5px 15px rgba(0, 0, 0, 0.07)' : 0,
        borderColor: state.isFocused ? '#112FBB' : '#888EA8',
        backgroundColor: state.isDisabled ? '#f1f2f3' : 'white',
        color: state.isDisabled ? '#0E1726' : 'black', // Text color for disabled
        cursor: state.isDisabled ? 'not-allowed' : 'default',
        '&:hover': {
            borderColor: state.isFocused ? '#153AEA' : '#888EA8',
        },
        zIndex: state.isFocused ? 10001 : 0,
    }),
    dropdownIndicator: (provided: any, state: any) => ({
        ...provided,
        color: state.isFocused ? '#4F46E5' : '#33363D', // Indigo when focused, gray otherwise
        ':hover': {
            color: '#4F46E5', // Hover color
        },
    }),
    menu: (provided) => ({
        ...provided,
        border: '1px solid #888EA8', // Custom border color (e.g., Tailwind's indigo-600)
        borderRadius: '6px',
    }),
    placeholder: (defaultStyles) => {
        return {
            ...defaultStyles,
            color: '#A7ABBE',
            opacity: 0.5,
        };
    },
    option: (base, { isFocused, isSelected, isDisabled }) => {
        return {
            ...base,
            backgroundColor: isFocused ? '#E6E6E6' : isSelected ? '#CCCCCC' : '#FFFFFF',
            color: isDisabled ? '#0E1726' : '#171A1C',
            width: 'auto',
        };
    },
    singleValue: (provided, state) => ({
        ...provided,
        color: state.isDisabled ? '#0E1726' : '#171A1C',
    }),
    input: (provided, state) => ({
        ...provided,
        color: state.isDisabled ? '#0E1726' : '#171A1C',
    }),
};
