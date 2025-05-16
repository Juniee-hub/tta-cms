import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';

const BottomSection = () => {
    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href="/forum/news">
                    목록
                </LinkButton>
            </div>
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} type="submit">
                    등록
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
