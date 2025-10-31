'use client';

import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { TDC } from '@/constants/routes';
import { PlusIcon } from '@radix-ui/react-icons';
import { useRouter } from 'next/navigation';

const ALERT_MESSAGE = {
    create: '등록 하시겠습니까?',
    update: '수정 하시겠습니까?',
    delete: '삭제하시겠습니까?',
};

interface Props {
    state?: string;
    onDelete?: () => void;
}

const BottomSection = ({ state, onDelete }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(TDC.MANAGEMENT.BOARD.NOTICE);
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
    };

    const eventAction = (message: string) => {
        const confirmed = window.confirm(message);

        if (!confirmed) {
            return;
        }
        if (message.includes('삭제')) {
            onDelete?.();
        }
    };

    const UpdateActionButton = () => {
        return (
            <>
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={(e) => handleButtonClick('delete', e)}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit" onClick={(e) => handleButtonClick('update', e)}>
                    수정
                </Button>
            </>
        );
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

    const renderActionButton = () => {
        if (state === 'update') {
            return <UpdateActionButton />;
        }

        return <DefaultActionButton />;
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton
                    width="w-[120px]"
                    fontWeight="bold"
                    href={'#'}
                    onClick={() => {
                        router.back();
                    }}
                >
                    목록
                </LinkButton>
            </div>
            <div className="flex gap-3">{renderActionButton()}</div>
        </section>
    );
};

export default BottomSection;
