'use client';

import { CheckboxType } from '@/components/new_cms_page/ffw/Forum/ForumNews';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { FFW } from '@/constants/routes';
import { PlusIcon } from '@radix-ui/react-icons';
import { Button as ButtonAnt, Modal } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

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
    onDelete?: () => void;
    onCategoryChange?: (type: CheckboxType) => void;
    onClearForm?: () => void;
}

const BottomSection = ({ state, onDelete, onCategoryChange, onClearForm }: Props) => {
    const router = useRouter();
    const usePath = usePathname();
    const path = usePath?.split('/').slice(0, -1).join('/');
    const onRedirect = () => {
        router.push(FFW.FORUM.NEWS);
    };
    const [isModalOpen, setIsModalOpen] = useState(false);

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
                <Modal
                    title="등록확인"
                    closable={{ 'aria-label': 'Custom Close Button' }}
                    open={isModalOpen}
                    footer={[
                        <ButtonAnt key="cancel" onClick={() => setIsModalOpen(false)} className="ant-btn">
                            취소
                        </ButtonAnt>,
                        <ButtonAnt
                            type={'primary'}
                            key="submit"
                            htmlType={'submit'}
                            form="forum-form" // 이게 핵심입니다
                            className="ant-btn ant-btn-primary"
                            onClick={() => {
                                setIsModalOpen(false);
                                //@ts-ignore
                                document.getElementById('forum-form')?.requestSubmit(); // 수동 submit 트리거
                            }}
                        >
                            등록
                        </ButtonAnt>,
                    ]}
                    onCancel={() => {
                        setIsModalOpen(false);
                    }}
                    okText={'등록'}
                    cancelText={'취소'}
                >
                    <p>정말로 등록하시겠습니까?</p>
                </Modal>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} type="submit" onClick={() => setIsModalOpen(true)}>
                    등록
                </Button>
            </>
        );
    };

    const WaitingActionButton = () => {
        return (
            <>
                <Button width="w-[140px]" fontWeight="bold" variant="blue" onClick={() => onClearForm && onClearForm()}>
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
                <Button width="w-[140px]" fontWeight="bold" variant="blue" onClick={() => onCategoryChange && onCategoryChange('wait')}>
                    숨김취소
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={() => onDelete?.()}>
                    삭제
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="navy" type="submit">
                    수정
                </Button>
            </>
        );
    };

    const CompleteActionButton = () => {
        return (
            <>
                <Modal
                    title="삭제 확인"
                    open={isModalOpen}
                    onCancel={() => setIsModalOpen(false)}
                    footer={[
                        <ButtonAnt key="cancel" onClick={() => setIsModalOpen(false)}>
                            취소
                        </ButtonAnt>,
                        <ButtonAnt
                            key="confirm"
                            danger
                            type="primary"
                            onClick={() => {
                                setIsModalOpen(false);
                                onDelete?.(); // 부모에서 전달된 삭제 함수 실행
                            }}
                        >
                            삭제
                        </ButtonAnt>,
                    ]}
                >
                    <p>정말로 삭제하시겠습니까?</p>
                </Modal>

                <Button width="w-[140px]" fontWeight="bold" variant="blue" onClick={() => onCategoryChange && onCategoryChange('hide')}>
                    숨김
                </Button>
                <Button
                    width="w-[140px]"
                    fontWeight="bold"
                    variant="red"
                    onClick={() => {
                        setIsModalOpen(true);
                        onDelete?.();
                    }}
                >
                    삭제
                </Button>
                <Button width="w-[140px]" fontWeight="bold" variant="navy" type="submit">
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
                <LinkButton width="w-[120px]" fontWeight="bold" href={path}>
                    목록
                </LinkButton>
            </div>
            <div className="flex gap-3">{renderActionButton()}</div>
        </section>
    );
};

export default BottomSection;
