'use client';

import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { TDC } from '@/constants/routes';

const BottomSection = () => {
    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={TDC.INQUIRY.SERVICE}>
                    목록
                </LinkButton>
            </div>
            <>
                <Button width="w-[120px]" fontWeight="bold" variant="navy">
                    메일발송
                </Button>
            </>
        </section>
    );
};

export default BottomSection;
