import { useRef } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';
import { useReactToPrint } from 'react-to-print';

interface Props {
    onSave?: () => void;
}

const BottomSection = ({ onSave }: Props) => {
    const router = useRouter();
    const contentRef = useRef(null);
    const handlePrint = useReactToPrint({ contentRef });

    const onRedirect = () => {
        router.push(ISO.DOMESTIC_CONFERENCE);
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const actions = {
        onSave: () => {
            if (onSave) {
                onConfirm('저장 하시겠습니까?', onSave);
            } else {
                onConfirm('저장 하시겠습니까?', onRedirect);
            }
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.DOMESTIC_CONFERENCE}>
                목록
            </LinkButton>
            <div className="flex gap-3">
                {/*TODO: 인쇄 같은경우 안건 파일 기반으로 미리보기 팝업 호출 -> 안건 파일 기반 구현 필요 (api) 인쇄 연결 필요*/}
                <Button width="w-[120px]" fontWeight="bold" onClick={handlePrint}>
                    미리보기
                </Button>
                <div ref={contentRef} />
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onSave}>
                    저장
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
