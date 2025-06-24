import LinkButton from '@/components/ui/new-cms/LinkButton';
import { FFW } from '@/constants/routes';

const BottomSection = () => {
    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={FFW.FORUM.NEWS}>
                    목록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
