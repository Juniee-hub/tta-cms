import React, { SetStateAction } from 'react';
import ModalTitle from './ModalTitle';
import ModalContent from './ModalContent';
import ModalBottom from './ModalBottom';

interface Props {
    width: string;
    title: string;
    content: React.ReactNode;
    bottom?: React.ReactNode;
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

const Modal = ({ title, onClose, content, bottom, width }: Props) => {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/50">
            <div className={`${width} relative flex max-h-[90vh] flex-col overflow-hidden rounded-xl bg-white shadow-lg`}>
                <ModalTitle title={title} onClose={onClose} />
                <ModalContent isScroll>{content}</ModalContent>
                {bottom && <ModalBottom>{bottom}</ModalBottom>}
            </div>
        </div>
    );
};

export default Modal;
