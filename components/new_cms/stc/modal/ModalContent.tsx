import { useEffect } from 'react';
import { cn } from '@/lib/utils';
interface Props {
    children: React.ReactNode;
    isScroll?: boolean;
}

const ModalContent = ({ children, isScroll }: Props) => {
    useEffect(() => {
        document.body.classList.add('overflow-hidden');
        return () => document.body.classList.remove('overflow-hidden');
    }, []);
    return (
        <div className={cn('flex max-h-[80vh] min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pb-6 pt-3 [&::-webkit-scrollbar-button]:hidden', isScroll ? 'overflow-y-auto' : 'overflow-visible')}>
            {children}
        </div>
    );
};

export default ModalContent;
