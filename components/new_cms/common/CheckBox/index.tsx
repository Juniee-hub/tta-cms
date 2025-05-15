interface Props {
    isSelected?: boolean;
    onChange: (id: string | number) => void;
    id: string | number;
    content: string;
}

const CheckBox = ({ isSelected, onChange, id, content }: Props) => {
    return (
        <label className="flex cursor-pointer items-center gap-3">
            <input
                type="checkbox"
                checked={isSelected}
                onChange={(e) => {
                    e.stopPropagation();
                    onChange(id);
                }}
                className="size-5"
            />
            <h3 className="text-[15px] font-normal text-[#131416]">{content}</h3>
        </label>
    );
};

export default CheckBox;
