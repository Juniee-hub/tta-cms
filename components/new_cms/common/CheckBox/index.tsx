interface Props {
    isSelected?: boolean;
    onChange: (id: string | number) => void;
    id: string | number;
    content: string;
    type?: 'checkbox' | 'radio';
    className?: string;
    width?: string;
}

const CheckBox = ({ isSelected, onChange, id, content, type = 'checkbox', width, className }: Props) => {
    return (
        <label className={`${width} flex w-full cursor-pointer items-center gap-3 ${className}`}>
            <input
                type={type}
                checked={isSelected}
                onChange={(e) => {
                    e.stopPropagation();
                    onChange(id);
                }}
                className="relative left-1 size-5 cursor-pointer rounded-full"
            />
            <h3 className="text-[15px] font-normal text-[#131416]">{content}</h3>
        </label>
    );
};

export default CheckBox;
