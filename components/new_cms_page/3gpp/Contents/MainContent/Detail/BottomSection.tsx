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
};

interface Props {
    state?: string;
    onDelete?: () => void;
}

const BottomSection = ({ state, onDelete }: Props) => {
    const usePath = usePathname();
    const path = usePath.split('/').slice(0, -1).join('/');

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
                        <ButtonAnt
                            type={'primary'}
                            key="submit"
                            htmlType={'submit'}
                            form="contents-form" // TODO : 이게 핵심입니다
                            className="ant-btn ant-btn-primary"
                            onClick={() => setIsModalOpen(false)}
                        >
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

    const UpdateActionButton = () => {
        const [isModalOpen, setIsModalOpen] = useState(false);

        return (
            <>
                <Modal
                    title={'삭제 확인'}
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
                                onDelete?.();
                            }}
                        >
                            삭제
                        </ButtonAnt>,
                    ]}
                >
                    <p>정말로 삭제 하시겠습니까?</p>
                </Modal>
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={() => setIsModalOpen(true)}>
                    삭제
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit">
                    수정
                </Button>
            </>
        );
    };

    // Original code
    // const router = useRouter();
    //
    // const onRedirect = () => {
    //     router.push(THREE_GPP.CONTENTS.MAIN_CONTENT);
    // };
    //
    // const handleButtonClick = (action: string, e?: React.MouseEvent) => {
    //     const message = ALERT_MESSAGE[action];
    //     const SubmitActions = ['create', 'update'];
    //
    //     if (SubmitActions.includes(action) && e) {
    //         return submitAction(message, e);
    //     }
    //
    //     return eventAction(message);
    // };
    //
    // const submitAction = (message: string, e: React.MouseEvent) => {
    //     const confirmed = window.confirm(message);
    //
    //     if (!confirmed) {
    //         e.preventDefault();
    //         return;
    //     }
    //     // TODO: 추후 redirect 제거 후 submit 처리는 상위 컴포넌트에서 처리
    //     onRedirect();
    // };
    //
    // const eventAction = (message: string) => {
    //     const confirmed = window.confirm(message);
    //
    //     if (!confirmed) {
    //         return;
    //     }
    //
    //     // TODO: 삭제 등 submit 이 아닌 이벤트 처리 ( api 연동 )
    //     onRedirect();
    // };
    //
    // const UpdateActionButton = () => {
    //     return (
    //         <>
    //             <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={(e) => handleButtonClick('delete', e)}>
    //                 삭제
    //             </Button>
    //             <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit" onClick={(e) => handleButtonClick('update', e)}>
    //                 수정
    //             </Button>
    //         </Modal>
    //     );
    // };
    //
    // const DefaultActionButton = () => {
    //     return (
    //         <>
    //             <Button width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} type="submit" onClick={(e) => handleButtonClick('create', e)}>
    //                 등록
    //             </Button>
    //         </>
    //     );
    // };
    //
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
