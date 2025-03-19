import { FC } from 'react';

interface IconDownMenu {
    className?: string;
    fill?: boolean;
}

const IconDownMenu: FC<IconDownMenu> = () => {
    return (
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="12" height="12" rx="2" fill="#E6E6E6" />
            <path
                d="M6.31036 9.27962L2.55508 4.91301C2.41568 4.75092 2.53084 4.5 2.74462 4.5H10.2559C10.4697 4.5 10.5848 4.75095 10.4454 4.91303L6.68944 9.27963C6.58968 9.39561 6.4101 9.3956 6.31036 9.27962Z"
                fill="#414558"
            />
        </svg>
    );
};

export default IconDownMenu;
