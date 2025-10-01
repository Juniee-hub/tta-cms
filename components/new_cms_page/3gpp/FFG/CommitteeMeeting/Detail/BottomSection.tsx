'use client';

import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Button as ButtonAnt, Modal } from 'antd';

const ALERT_MESSAGE = {
    create: '정말로 등록하시겠습니까?',
    update: '수정 하시겠습니까?',
    delete: '정말로 삭제하시겠습니까?',
    cancel: '정말로 회의를 취소하시겠습니까?',
};

interface Props {
    state?: string;
    onDelete?: () => void;
    onCancel?: () => void;
}

const BottomSection = ({ state, onDelete, onCancel }: Props) => {
    const usePath = usePathname();
    const path = usePath.split('/').slice(0, -1).join('/');

    const UpdateActionButton = () => {
        const [isModalOpen, setIsModalOpen] = useState(false);
        const [modalType, setModalType] = useState<string | null>(null);

        return (
            <>
                <Modal
                    title={`${modalType} 확인`}
                    open={isModalOpen}
                    onCancel={() => setIsModalOpen(false)}
                    footer={[
                        <ButtonAnt key={'cancel'} onClick={() => setIsModalOpen(false)}>
                            취소
                        </ButtonAnt>,
                        <ButtonAnt
                            key={'confirm'}
                            danger
                            type={'primary'}
                            onClick={() => {
                                setIsModalOpen(false);
                                if (modalType === '삭제') {
                                    onDelete?.();
                                }
                                if (modalType === '회의 취소') {
                                    onCancel?.();
                                }
                            }}
                        >
                            {modalType}
                        </ButtonAnt>,
                    ]}
                >
                    <p>{modalType === '삭제' && ALERT_MESSAGE.delete}</p>
                    <p>{modalType === '회의 취소' && ALERT_MESSAGE.cancel}</p>
                </Modal>
                <Button
                    width={'w-[120px]'}
                    fontWeight={'bold'}
                    variant={'red'}
                    onClick={() => {
                        setModalType('삭제');
                        setIsModalOpen(true);
                    }}
                >
                    삭제
                </Button>
                <Button
                    width={'w-[120px]'}
                    fontWeight={'bold'}
                    variant={'allRed'}
                    onClick={() => {
                        setModalType('회의 취소');
                        setIsModalOpen(true);
                    }}
                >
                    회의 취소
                </Button>
                <Button width={'w-[120px]'} fontWeight={'bold'} variant={'navy'} type={'submit'}>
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
                    title={'등록확인'}
                    closable={{ 'aria-label': 'Custom Close Button' }}
                    open={isModalOpen}
                    onCancel={() => setIsModalOpen(false)}
                    footer={[
                        <ButtonAnt key="cancel" onClick={() => setIsModalOpen(false)} className="ant-btn">
                            취소
                        </ButtonAnt>,
                        <ButtonAnt type={'primary'} key="submit" htmlType={'submit'} form={'ffg-schedule-form'} className="ant-btn ant-btn-primary" onClick={() => setIsModalOpen(false)}>
                            등록
                        </ButtonAnt>,
                    ]}
                >
                    <p>{ALERT_MESSAGE.create}</p>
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
