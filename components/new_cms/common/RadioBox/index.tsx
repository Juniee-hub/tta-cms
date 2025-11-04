interface Props {
    datas: string[];
    name: string;
    checkedValue?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    isDisabled?: boolean;
}

const RadioBox = ({ datas, name, checkedValue, onChange, className, isDisabled = false }: Props) => {
    return (
        <div className={`flex gap-20 p-[10px] ${className}`}>
            {datas.map((data) => (
                <label key={data} className={`flex items-center gap-3 font-normal ${isDisabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
                    <input 
                        type="radio" 
                        value={data} 
                        name={name} 
                        className="size-5" 
                        checked={checkedValue === data} 
                        onChange={onChange} 
                        disabled={isDisabled}
                    />
                    <p>{data}</p>
                </label>
            ))}
        </div>
    );
};

export default RadioBox;
