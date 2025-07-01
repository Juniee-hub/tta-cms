interface Props {
    datas: string[];
    name: string;
    checkedValue?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
}

const RadioBox = ({ datas, name, checkedValue, onChange, className }: Props) => {
    return (
        <div className={`flex gap-20 p-[10px] ${className}`}>
            {datas.map((data) => (
                <label key={data} className="flex cursor-pointer items-center gap-3 font-normal">
                    <input type="radio" value={data} name={name} className="size-5" checked={checkedValue === data} onChange={onChange} />
                    <p>{data}</p>
                </label>
            ))}
        </div>
    );
};

export default RadioBox;
