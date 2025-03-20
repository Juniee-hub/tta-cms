import { FC } from 'react';

interface IconUpMenu {
    className?: string;
    fill?: boolean;
    onClick?: () => void; // 클릭 이벤트 추가
}

const IconUpMenu: FC<IconUpMenu> = ({ onClick }) => {
    return (
        <svg
            width="13"
            height="13"
            viewBox="0 0 13 13"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            onClick={onClick} // SVG에 클릭 이벤트 추가
            className="cursor-pointer" // 마우스 커서를 클릭 가능한 상태로 변경
        >
            {' '}
            <rect x="0.5" y="0.5" width="12" height="12" rx="2" fill="#E6E6E6" />
            <path
                d="M6.68965 3.72035L10.4449 8.08696C10.5843 8.24905 10.4692 8.49997 10.2554 8.49997L2.74414 8.49997C2.53034 8.49997 2.41519 8.24902 2.5546 8.08694L6.31057 3.72033C6.41032 3.60436 6.5899 3.60437 6.68965 3.72035Z"
                fill="#414558"
            />
        </svg>
    );
};

export default IconUpMenu;
