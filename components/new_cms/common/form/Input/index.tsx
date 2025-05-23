interface Props {
    placeholder: string;
    className: string;
    width?: string;
    value?: string;
    onChange?: React.ChangeEventHandler<HTMLInputElement>;
}
const Input = ({ placeholder, className, width, value, onChange }: Props) => {
    return (
        <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`${className} ${width ? width : `w-[100%]`} h-[40px] grow gap-2.5 rounded-[5px] border border-solid border-[#cdd1d0] bg-white px-5 py-[10.5px] `}
        />
    );
};

export default Input;
