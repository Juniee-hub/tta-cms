'use client';

import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter } from 'next/navigation';
import { TDC } from '@/constants/routes';

const ALERT_MESSAGE = {
    create: '등록 하시겠습니까?',
    update: '등록 하시겠습니까?',
    delete: '삭제하시겠습니까?',
};

interface Props {
    state?: string;
}

const BottomSection = ({ state }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(TDC.SETTINGS.USER_CATEGORY_CODE);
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
            <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
                <div className="flex gap-3">
                    <LinkButton width="w-[120px]" fontWeight="bold" href={TDC.SETTINGS.USER_CATEGORY_CODE}>
                        목록
                    </LinkButton>
                </div>
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={(e) => handleButtonClick('delete', e)}>
                        삭제
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit" onClick={(e) => handleButtonClick('update', e)}>
                        저장
                    </Button>
                </div>
            </section>
        );
    };

    const DefaultActionButton = () => {
        return (
            <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
                <div className="flex gap-3" />
                <div className="flex gap-3">
                    <LinkButton width="w-[120px]" fontWeight="bold" href={TDC.SETTINGS.USER_CATEGORY_CODE}>
                        취소
                    </LinkButton>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit" onClick={(e) => handleButtonClick('create', e)}>
                        등록
                    </Button>
                </div>
            </section>
        );
    };

    return state === 'update' ? <UpdateActionButton /> : <DefaultActionButton />;
};

export default BottomSection;
