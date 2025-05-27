interface Props {
    price: number;
    unit: string;
}
const PriceContent = ({ price, unit }: Props) => {
    return (
        <p>
            <span className="text-[15px] font-medium text-[#1e2124]">{price}</span>
            <span className="text-[15px] font-semibold  text-[#052561]">{unit}</span>
        </p>
    );
};

export default PriceContent;
