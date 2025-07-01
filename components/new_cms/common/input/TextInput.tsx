'use client';

interface Props {
    value?: string;
    setValue?: React.Dispatch<React.SetStateAction<string>>;
    placeholder?: string;
    disabled?: boolean;
}

const TextInput = ({ value, setValue, placeholder, disabled }: Props) => {
    return (
        <input
            type="text"
            placeholder={placeholder || ''}
            className={`flex w-full items-start self-stretch rounded-[5px] border border-[#CDD1D9] p-[10.5px_20px] text-[15px] font-medium text-[#1e2124] focus:outline-none focus:ring-0  ${
                disabled === true ? 'cursor-default bg-gray-100 text-gray-500' : 'bg-white'
            }`}
            value={value}
            onChange={(e) => {
                setValue && setValue(e.target.value);
            }}
            disabled={disabled ? disabled : false}
        />
    );
};

export default TextInput;
