import Pagination from '@/components/new_cms/common/Pagination';
import { PlusIcon } from '@radix-ui/react-icons';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { Empty } from 'antd';
import { useState } from 'react';
import Modal from '@/components/new_cms_page/3gpp/Email/modal';
import EmailModal from '@/components/new_cms_page/3gpp/Email/modal/EmailModal';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const onOpenModal = () => {
        setIsModalOpen(true);
    };

    const onCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-60" />
            {totalCount > 0 && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}
            {totalCount <= 0 && <Empty />}
            <div className="flex gap-3">
                <div className="w-[120px]" />
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} onClick={onOpenModal} href={''}>
                    메일발송
                </LinkButton>
            </div>
            {isModalOpen && (
                <Modal width="w-[1268px]" onClose={onCloseModal} title={'메일발송'}>
                    <EmailModal onGoBack={onCloseModal} />
                </Modal>
            )}
        </section>
    );
};

export default BottomSection;
