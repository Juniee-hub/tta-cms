'use client';

import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { TDC } from '@/constants/routes';

const ALERT_MESSAGE = {
    create: '등록 하시겠습니까?',
    update: '수정 하시겠습니까?',
};

interface Props {
    state?: string;
    setIsPreviewModalOpen: (isOpen: boolean) => void;
}

const BottomSection = ({ state, setIsPreviewModalOpen }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(TDC.TERM.LIST);
    };

    const handleButtonClick = (action: string, e?: React.MouseEvent) => {
        const message = ALERT_MESSAGE[action];
        const SubmitActions = ['create', 'update'];

        if (SubmitActions.includes(action) && e) {
            return submitAction(message, e);
        }

        return eventAction(message);
    };

    const submitAction = (message: string, e: React.MouseEvent) => {
        const confirmed = window.confirm(message);

        if (!confirmed) {
            e.preventDefault();
            return;
        }
        // TODO: 추후 redirect 제거 후 submit 처리는 상위 컴포넌트에서 처리
        onRedirect();
    };

    const eventAction = (message: string) => {
        const confirmed = window.confirm(message);

        if (!confirmed) {
            return;
        }

        // TODO: 삭제 등 submit 이 아닌 이벤트 처리 ( api 연동 )
        onRedirect();
    };

    const UpdateActionButton = () => {
        return (
            <>
                <Button width="w-[120px]" fontWeight="bold" variant="bgBlue" type="submit" onClick={(e) => handleButtonClick('update', e)}>
                    번호유지 저장
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit" onClick={(e) => handleButtonClick('create', e)}>
                    개정
                </Button>
            </>
        );
    };

    const DefaultActionButton = () => {
        return (
            <>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit" onClick={(e) => handleButtonClick('create', e)}>
                    저장
                </Button>
            </>
        );
    };

    const renderActionButton = () => {
        if (state === 'update') {
            return <UpdateActionButton />;
        }

        return <DefaultActionButton />;
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-end gap-3 self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={TDC.TERM.LIST}>
                취소
            </LinkButton>
            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={() => setIsPreviewModalOpen(true)}>
                미리보기
            </Button>
            <div className="flex gap-3">{renderActionButton()}</div>
        </section>
    );
};

export default BottomSection;
