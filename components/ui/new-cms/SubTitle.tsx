import { cn } from '@/lib/utils';

interface Props {
    children: React.ReactNode;
    className?: string;
}

const SubTitle = ({ children, className }: Props) => {
    return <h2 className={cn('mt-[20px] text-[18px] font-semibold  text-[#131416]', className)}>{children}</h2>;
};

export default SubTitle;
