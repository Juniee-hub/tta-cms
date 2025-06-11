import IconX from '@/components/icon/icon-x';
import IconFullscreen from '@/components/icon/icon-fullscreen';
import { useState, useRef, useEffect } from 'react';

interface ModalTitleProps {
    title: string;
    className?: string;
}

export const ModalTitle = ({ title, className = 'text-heading-md font-bold mb-4 md:mb-6' }: ModalTitleProps) => {
    return <h2 className={className}>{title}</h2>;
};

interface ModalCloseButtonProps {
    className?: string;
    handleCloseModal: () => void;
}

export const ModalCloseButton = ({ className = 'flex w-full justify-end mb-4', handleCloseModal }: ModalCloseButtonProps) => {
    const [isFullscreen, setIsFullscreen] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);

    const handleFullscreen = () => {
        if (!buttonRef.current) return;
        
        // Find the parent element with data-open attribute
        let parent = buttonRef.current.parentElement;
        while (parent) {
            if (parent.hasAttribute('data-open')) {
                break;
            }
            parent = parent.parentElement;
        }
        
        if (!parent) {
            console.error('No parent element with data-open attribute found');
            return;
        }

        if (!document.fullscreenElement) {
            // Apply fullscreen styles before entering fullscreen
            parent.classList.add('fullscreen-modal');
            parent.style.width = '100vw';
            parent.style.height = '100vh';
            parent.style.overflow = 'auto';
            
            parent.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
                // Remove styles if fullscreen fails
                parent.classList.remove('fullscreen-modal');
                parent.style.width = '';
                parent.style.height = '';
                parent.style.overflow = '';
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
        setIsFullscreen(!isFullscreen);
    };
    
    // Handle fullscreen change event
    useEffect(() => {
        const handleFullscreenChange = () => {
            if (!document.fullscreenElement) {
                // Find the previously fullscreened element and remove styles
                const fullscreenElement = document.querySelector('.fullscreen-modal');
                if (fullscreenElement) {
                    fullscreenElement.classList.remove('fullscreen-modal');
                    (fullscreenElement as HTMLElement).style.width = '';
                    (fullscreenElement as HTMLElement).style.height = '';
                    (fullscreenElement as HTMLElement).style.overflow = '';
                }
                setIsFullscreen(false);
            }
        };
        
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        
        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, []);

    return (
        <div className={className}>
            <div className="flex gap-2">
                <button 
                    type="button" 
                    onClick={handleFullscreen}
                    ref={buttonRef}
                    className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600"
                >
                    <IconFullscreen />
                </button>
                <button 
                    type="button" 
                    onClick={handleCloseModal} 
                    className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                >
                    <IconX />
                </button>
            </div>
        </div>
    );
};
