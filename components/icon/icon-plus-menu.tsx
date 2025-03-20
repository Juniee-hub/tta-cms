import { FC } from 'react';

interface IconPlusMenu {
    className?: string;
    fill?: boolean;
}

const IconPlusMenu: FC<IconPlusMenu> = () => {
    return (
        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="16" height="16" rx="2" fill="#888EA8" />
            <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.09961 4.40012C9.09961 4.17921 8.87575 4.00012 8.59961 4.00012C8.32347 4.00012 8.09961 4.17921 8.09961 4.40012V8.1001H4.4C4.17909 8.1001 4 8.32396 4 8.6001C4 8.87624 4.17909 9.1001 4.4 9.1001H8.09961V12.6001C8.09961 12.821 8.32347 13.0001 8.59961 13.0001C8.87575 13.0001 9.09961 12.821 9.09961 12.6001V9.1001H12.6C12.8209 9.1001 13 8.87624 13 8.6001C13 8.32396 12.8209 8.1001 12.6 8.1001H9.09961V4.40012Z"
                fill="white"
            />
        </svg>
    );
};

export default IconPlusMenu;
