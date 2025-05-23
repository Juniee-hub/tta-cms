import ModalTitle from './ModalTitle';
import ModalContent from './ModalContent';
import React from 'react';

interface Props {
    onClose: () => void;
    children: React.ReactNode;
}

const Modal = ({ onClose, children }: Props) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="relative w-[1268px] overflow-hidden rounded-xl bg-white shadow-lg">
                <ModalTitle title="메일발송" onClose={onClose} />

                <ModalContent>{children}</ModalContent>
            </div>
        </div>
    );
};

export default Modal;
