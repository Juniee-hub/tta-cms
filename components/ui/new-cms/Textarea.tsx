import { cn } from '@/lib/utils';

interface Props {
    name: string;
    placeholder?: string;
    value?: string;
    className?: string;
    disabled?: boolean;
    height?: string;
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const Textarea = ({ name, placeholder, value, className, disabled, height = 'h-[110px]', onChange }: Props) => {
    return (
        <textarea
            name={name}
            placeholder={placeholder}
            onChange={onChange}
            className={cn(
                'flex w-full resize-none items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white px-5 py-[10.5px] text-[15px] font-medium text-[#1E2124] focus:outline-none focus:ring-0',
                height,
                className
            )}
            value={value}
            disabled={disabled}
        />
    );
};

export default Textarea;
