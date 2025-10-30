import { cn } from '@/lib/utils';
interface Props {
    text: string;
    width?: string;
    className?: string;
    onClick?: () => void;
}
const Label = ({ text, width, className, onClick }: Props) => {
    return (
        <p className={cn(`text-[15px] font-medium  text-[#1e2124] `, className, width, onClick !== undefined && 'cursor-pointer')} onClick={onClick}>
            {text}
        </p>
    );
};

export default Label;
