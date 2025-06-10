'use client';

import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { useRouter } from 'next/navigation';
import { FFW } from '@/constants/routes';

const ALERT_MESSAGE = {
    create: '등록 하시겠습니까?',
    complete: '완료 상태로 변경 하시겠습니까?',
    waiting: '대기 상태로 변경 하시겠습니까?',
    hidden: '숨김 상태로 변경 하시겠습니까?',
    update: '수정 하시겠습니까?',
    delete: '삭제하시겠습니까?',
};

interface Props {
    state?: string;
}

const BottomSection = ({ state }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(FFW.FORUM_NEWS);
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

        // TODO: 취소, 숨김 취소, 숨김 등 submit 이 아닌 이벤트 처리 ( api 연동 )
        onRedirect();
    };

    const DefaultActionButton = () => {
        return (
            <>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} type="submit" onClick={(e) => handleButtonClick('create', e)}>
                    등록
                </Button>
            </>
        );
    };

    const WaitingActionButton = () => {
        return (
            <>
                <Button width="w-[140px]" fontWeight="bold" variant="blue">
                    전체 초기화
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={() => handleButtonClick('complete')}>
                    완료
                </Button>
            </>
        );
    };

    const HiddenActionButton = () => {
        return (
            <>
                <Button width="w-[140px]" fontWeight="bold" variant="blue" onClick={() => handleButtonClick('waiting')}>
                    숨김취소
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={() => handleButtonClick('delete')}>
                    삭제
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="navy" type="submit" onClick={(e) => handleButtonClick('update', e)}>
                    수정
                </Button>
            </>
        );
    };

    const CompleteActionButton = () => {
        return (
            <>
                <Button width="w-[140px]" fontWeight="bold" variant="blue" onClick={() => handleButtonClick('hidden')}>
                    숨김
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={() => handleButtonClick('delete')}>
                    삭제
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="navy" type="submit" onClick={(e) => handleButtonClick('update', e)}>
                    수정
                </Button>
            </>
        );
    };

    const renderActionButton = () => {
        if (state === '대기') {
            return <WaitingActionButton />;
        }

        if (state === '숨김') {
            return <HiddenActionButton />;
        }

        if (state === '완료') {
            return <CompleteActionButton />;
        }

        return <DefaultActionButton />;
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={FFW.FORUM_NEWS}>
                    목록
                </LinkButton>
            </div>
            <div className="flex gap-3">{renderActionButton()}</div>
        </section>
    );
};

export default BottomSection;
