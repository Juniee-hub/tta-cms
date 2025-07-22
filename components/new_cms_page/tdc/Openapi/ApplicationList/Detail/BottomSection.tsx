'use client';

import { usePathname, useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { TDC } from '@/constants/routes';

interface Props {
    currentState: string;
}

interface ActionButtonProps {
    e: React.MouseEvent;
    redirectUrl?: string;
}

const BottomSection = ({ currentState }: Props) => {
    const router = useRouter();
    const pathname = usePathname();

    const onRedirect = ({ e, redirectUrl = TDC.OPENAPI_APPLICATIONS }: ActionButtonProps) => {
        e.preventDefault();
        return router.push(redirectUrl);
    };

    const variantActions = {
        대기: {
            actionButton: (
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" onClick={(e) => onRedirect({ e, redirectUrl: `${pathname}?state=반려` })}>
                        반려
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={() => handleActionButtonConfirm('승인하시겠습니까?')}>
                        승인
                    </Button>
                </div>
            ),
        },
        반려: {
            actionButton: (
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" onClick={(e) => onRedirect({ e })}>
                        취소
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={() => handleActionButtonConfirm('저장하시겠습니까?')}>
                        저장
                    </Button>
                </div>
            ),
        },
    };

    // TODO: 추후 api 기능 추가
    const handleActionButtonConfirm = (alertMessage: string) => {
        const confirm = window.confirm(alertMessage);
        if (!confirm) {
            return;
        }

        return onRedirect({ e: new Event('click') as unknown as React.MouseEvent });
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={TDC.OPENAPI_APPLICATIONS}>
                    목록
                </LinkButton>
            </div>
            {variantActions[currentState as keyof typeof variantActions]?.actionButton}
        </section>
    );
};

export default BottomSection;
