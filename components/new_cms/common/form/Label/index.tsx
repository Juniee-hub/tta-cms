import { cn } from '@/lib/utils';
interface Props {
    text: string;
    width?: string;
    className?: string;
}
const Label = ({ text, width, className }: Props) => {
    return <p className={cn(`text-[15px] font-medium  text-[#1e2124] `, className, width)}>{text}</p>;
};

export default Label;
