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

    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        // 오버레이 클릭 시에만 닫기 (모달 내용 클릭 시 닫지 않기)
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" 
            onClick={handleOverlayClick}
        >
            <div 
                className={`${width} relative overflow-hidden rounded-2xl bg-white pb-3 pt-5 shadow-lg`}
                onClick={(e) => e.stopPropagation()}
            >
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
