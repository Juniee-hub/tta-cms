'use client';

import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { usePathname } from 'next/navigation';

const ALERT_MESSAGE = {
    create: '정말로 등록하시겠습니까?',
    update: '수정 하시겠습니까?',
    delete: '정말로 삭제하시겠습니까?',
    cancel: '정말로 회의를 취소하시겠습니까?',
};

interface Props {
    state?: string;
    onDelete?: () => void;
}

const BottomSection = ({ state, onDelete }: Props) => {
    const usePath = usePathname();
    const path = usePath.split('/').slice(0, -1).join('/');

    const UpdateActionButton = () => {
        return (
            <>
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={(e) => e.preventDefault()}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit" onClick={(e) => e.preventDefault()}>
                    수정
                </Button>
            </>
        );
    };

    const DefaultActionButton = () => {
        return (
            <>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} type="submit" onClick={(e) => e.preventDefault()}>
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
                <LinkButton width="w-[120px]" fontWeight="bold" href={path}>
                    목록
                </LinkButton>
            </div>
            <div className="flex gap-3">{renderActionButton()}</div>
        </section>
    );
};

export default BottomSection;
