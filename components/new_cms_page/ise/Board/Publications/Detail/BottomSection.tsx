import type { MouseEvent } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { ISE } from '@/constants/routes';

interface Props {
    state?: 'create' | 'detail';
    formId: string;
}

const BottomSection = ({ state = 'detail', formId }: Props) => {
    const isCreate = state === 'create';
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISE.BOARD.PUBLICATIONS);
    };

    const submitForm = () => {
        const formElement = document.getElementById(formId) as HTMLFormElement | null;
        if (!formElement) {
            console.error(`폼 요소를 찾을 수 없습니다. formId: ${formId}`);
            return;
        }

        if (typeof formElement.requestSubmit === 'function') {
            formElement.requestSubmit();
        } else {
            formElement.submit();
        }
    };

    const onConfirm = (message: string, callback: () => void, e?: MouseEvent<HTMLButtonElement>) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            return callback();
        }

        e?.preventDefault();
        return;
    };

    const actions = {
        onCreate: (e: MouseEvent<HTMLButtonElement>) => {
            onConfirm('등록 하시겠습니까?', submitForm, e);
        },
        onUpdate: (e: MouseEvent<HTMLButtonElement>) => {
            onConfirm('수정 하시겠습니까?', submitForm, e);
        },
        onDelete: () => {
            onConfirm('삭제 하시겠습니까?', onRedirect);
        },
    };

    const randerComponents = () => {
        if (isCreate) {
            return (
                <div className="flex w-full justify-end gap-3">
                    <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.BOARD.PUBLICATIONS}>
                        취소
                    </LinkButton>
                    <Button width="w-[120px]" fontWeight="bold" type="button" variant="navy" onClick={actions.onCreate}>
                        등록
                    </Button>
                </div>
            );
        }

        return (
            <div className="flex w-full justify-between">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISE.BOARD.PUBLICATIONS}>
                    목록
                </LinkButton>
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onDelete}>
                        삭제
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" type="button" variant="navy" onClick={actions.onUpdate}>
                        수정
                    </Button>
                </div>
            </div>
        );
    };

    return <section className="mt-[34px] flex w-full items-center justify-between self-stretch">{randerComponents()}</section>;
};

export default BottomSection;
