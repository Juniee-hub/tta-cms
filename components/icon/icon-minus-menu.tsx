import { FC } from 'react';

interface IconMinusMenu {
    className?: string;
    fill?: boolean;
}

const IconMinusMenu: FC<IconMinusMenu> = () => {
    return (
        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="16" height="16" rx="2" fill="#888EA8" />
            <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M12.5005 8.6001C12.5005 8.87624 12.3413 9.1001 12.1449 9.1001H4.85604C4.65968 9.1001 4.50049 8.87624 4.50049 8.6001C4.50049 8.32396 4.65968 8.1001 4.85604 8.1001H12.1449C12.3413 8.1001 12.5005 8.32396 12.5005 8.6001Z"
                fill="white"
            />
        </svg>
    );
};

export default IconMinusMenu;
