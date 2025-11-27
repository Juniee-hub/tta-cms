import React, { useEffect } from 'react';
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
    // 모달이 열릴 때 body 스크롤 방지
    useEffect(() => {
        if (isOpen) {
            // 현재 스크롤 위치 저장
            const scrollY = window.scrollY;
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollY}px`;
            document.body.style.width = '100%';
            document.body.style.overflow = 'hidden';

            return () => {
                // 모달이 닫힐 때 스크롤 위치 복원
                document.body.style.position = '';
                document.body.style.top = '';
                document.body.style.width = '';
                document.body.style.overflow = '';
                window.scrollTo(0, scrollY);
            };
        }
    }, [isOpen]);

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
                className={`${width || 'w-[1400px]'} relative flex max-h-[90vh] flex-col overflow-hidden rounded-2xl bg-white pb-3 pt-5 shadow-lg`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex shrink-0 items-center justify-between px-6 py-4">
                    <h2 className="text-[19px] font-bold">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="min-h-0 flex-1 overflow-y-auto px-6 py-4">{children}</div>

                {/* Bottom */}
                {bottom && <div>{bottom}</div>}
            </div>
        </div>
    );
};

export default ModalLayout;
