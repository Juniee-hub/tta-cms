'use client';

import LinkButton from '@/components/ui/new-cms/LinkButton';
import Button from '@/components/ui/new-cms/Button';
import { ISO } from '@/constants/routes';

interface Props {
    onUpdate: () => void | Promise<void>;
    isUpdating: boolean;
}

const BottomSection = ({ onUpdate, isUpdating }: Props) => {
    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.OUTLINE}>
                목록
            </LinkButton>
            <Button 
                width="w-[120px]" 
                fontWeight="bold" 
                variant="navy" 
                onClick={onUpdate}
                disabled={isUpdating}
            >
                {isUpdating ? '수정 중...' : '수정'}
            </Button>
        </section>
    );
};

export default BottomSection;
