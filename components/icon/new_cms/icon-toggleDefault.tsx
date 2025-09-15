import React from 'react';

interface Props {
    className?: string;
}

const NewCmsIconToggleDefault: React.FC<Props> = ({ className }) => {
    return (
        <svg width="34" height="19" viewBox="0 0 34 19" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <rect width="34" height="19" rx="9.5" fill="#CDD1D5" />
            <rect x="2" y="2" width="15" height="15" rx="7.5" fill="white" />
        </svg>
    );
};

export default NewCmsIconToggleDefault;
