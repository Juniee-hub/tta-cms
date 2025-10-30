import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISE } from '@/constants/routes';

const BottomSection = () => {
    return (
        <section className="mt-[34px] flex w-full items-center self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.MAIL.SEND_RESERVATION_MANAGEMENT}>
                목록
            </LinkButton>
        </section>
    );
};

export default BottomSection;
