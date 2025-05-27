import ModalTitle from './ModalTitle';
import ModalContent from './ModalContent';
import React from 'react';

interface Props {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
    width: string;
}

const Modal = ({ title, onClose, children, width }: Props) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className={`${width} relative  overflow-hidden rounded-xl bg-white shadow-lg`}>
                <ModalTitle title={title} onClose={onClose} />
                <ModalContent>{children}</ModalContent>
            </div>
        </div>
    );
};

export default Modal;
