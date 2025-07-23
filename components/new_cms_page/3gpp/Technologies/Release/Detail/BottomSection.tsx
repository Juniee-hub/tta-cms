'use client';

import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { Button as ButtonAnt, Modal } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

const ALERT_MESSAGE = {
    create: '등록 하시겠습니까?',
    update: '수정 하시겠습니까?',
    delete: '삭제하시겠습니까?',
};

interface Props {
    state?: string;
    onDelete: () => void;
}

const BottomSection = ({ state, onDelete }: Props) => {
    const router = useRouter();

    const usePath = usePathname();
    const path = usePath?.split('/').slice(0, -1).join('/');

    const onRedirect = () => {
        router.back();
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
        const [isModalOpen, setIsModalOpen] = useState(false);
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
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="red"
                    onClick={() => setIsModalOpen(true)}
                >
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit">
                    수정
                </Button>
            </>
        );
    };

    const DefaultActionButton = () => {
        const [isModalOpen, setIsModalOpen] = useState(false);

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
                            form="release-form" // 이게 핵심입니다
                            className="ant-btn ant-btn-primary"
                            onClick={() => setIsModalOpen(false)}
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
                <Button width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} onClick={() => setIsModalOpen(true)}>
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
