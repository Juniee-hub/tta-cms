import { FC } from 'react';

interface IconFullscreenProps {
    className?: string;
}

const IconFullscreen: FC<IconFullscreenProps> = ({ className }) => {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <path d="M3 8V5C3 3.89543 3.89543 3 5 3H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M21 8V5C21 3.89543 20.1046 3 19 3H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M3 16V19C3 20.1046 3.89543 21 5 21H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M21 16V19C21 20.1046 20.1046 21 19 21H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
    );
};

export default IconFullscreen; 