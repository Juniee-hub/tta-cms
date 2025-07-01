'use client';
import { useState } from 'react';
import Modal from '@/components/new_cms/bpt/modal';
import EmailModal from '@/components/new_cms/bpt/modal/EmailModal';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { SearchType } from '.';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    searchState: SearchType;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, searchState }: Props) => {
    const [isEmailModalOepn, setIsEmailModalOpen] = useState(false);
    const onDeleteVote = () => {
        const isConfirmed = window.confirm('투표권 상실 처리 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 체크박스 선택된 글 상태 변경
        }
    };
    const onDefermentPay = () => {
        const isConfirmed = window.confirm('납입유예 처리 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 체크박스 선택된 글 상태 변경
        }
    };
    const onSuspensionQualifications = () => {
        const isConfirmed = window.confirm('자격정지 처리 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 체크박스 선택된 글 상태 변경
        }
    };
    const onExpulsionName = () => {
        const isConfirmed = window.confirm('제명 처리 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 체크박스 선택된 글 상태 변경
        }
    };
    const onSendMail = () => {
        setIsEmailModalOpen(true);
    };

    const buttonLeft = (searchState) => {
        switch (searchState.range) {
            case '유효회원':
                return <></>;
            case '납입유예':
                return <></>;
            case '투표권 상실':
                return <></>;
            case '자격정지':
                return (
                    <Button width="w-[120px]" variant="red" fontWeight="bold" onClick={onExpulsionName}>
                        제명 처리
                    </Button>
                );
            case '제명':
                return <></>;
        }
    };
    const buttonRight = (searchState) => {
        switch (searchState.range) {
            case '유효회원':
                return (
                    <>
                        <Button width="w-[120px]" variant="red" fontWeight="bold" onClick={onDeleteVote}>
                            투표권 상실 처리
                        </Button>

                        <Button width="w-[120px]" variant="blue" fontWeight="bold" onClick={onDefermentPay}>
                            납입유예 처리
                        </Button>

                        <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onSendMail}>
                            메일 발송
                        </Button>
                    </>
                );
            case '납입유예':
                return (
                    <>
                        <Button width="w-[120px]" variant="red" fontWeight="bold" onClick={onDeleteVote}>
                            투표권 상실 처리
                        </Button>
                        <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onSendMail}>
                            메일 발송
                        </Button>
                    </>
                );
            case '투표권 상실':
                return (
                    <>
                        <Button width="w-[120px]" variant="red" fontWeight="bold" onClick={onSuspensionQualifications}>
                            자격정지 처리
                        </Button>
                        <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onSendMail}>
                            메일 발송
                        </Button>
                    </>
                );
            case '자격정지':
                return (
                    <>
                        <Button width="w-[120px]" variant="red" fontWeight="bold" onClick={onExpulsionName}>
                            제명 처리
                        </Button>
                        <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onSendMail}>
                            메일 발송
                        </Button>
                    </>
                );
            case '제명':
                return <></>;
        }
    };

    return (
        <>
            <section className="relative mt-[34px] flex items-center justify-center self-stretch">
                <div className="absolute left-0 flex gap-3">{buttonLeft(searchState)}</div>
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                <div className="absolute right-0 flex gap-3">{buttonRight(searchState)}</div>
            </section>
            {isEmailModalOepn && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setIsEmailModalOpen(false);
                    }}
                    title={'메일발송'}
                >
                    <EmailModal
                        onGoBack={() => {
                            setIsEmailModalOpen(false);
                        }}
                    />
                </Modal>
            )}
        </>
    );
};

export default BottomSection;
