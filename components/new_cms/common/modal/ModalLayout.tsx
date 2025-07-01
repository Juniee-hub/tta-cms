import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: React.ReactNode;
    children?: React.ReactNode;
    bottom?: React.ReactNode;
    width?: string;
}

const ModalLayout: React.FC<ModalProps> = ({ isOpen, onClose, title, children, bottom, width }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className={`${width} relative overflow-hidden rounded-2xl bg-white pb-3 pt-5 shadow-lg`}>
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4">
                    <h2 className="text-[19px] font-bold">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="px-6 py-4">{children}</div>

                {/* Bottom */}
                {bottom && <div>{bottom}</div>}
            </div>
        </div>
    );
};

export default ModalLayout;
