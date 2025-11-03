interface IconDragHandleProps {
    className?: string;
    width?: number;
    height?: number;
}

const IconDragHandle = ({ className = '', width = 20, height = 20 }: IconDragHandleProps) => {
    return (
        <svg 
            width={width} 
            height={height} 
            viewBox="0 0 20 20" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {/* 2x3 그리드의 6개 점 */}
            {/* 왼쪽 컬럼 */}
            <circle cx="7" cy="5" r="1.5" fill="#0B50D0" />
            <circle cx="7" cy="10" r="1.5" fill="#0B50D0" />
            <circle cx="7" cy="15" r="1.5" fill="#0B50D0" />
            
            {/* 오른쪽 컬럼 */}
            <circle cx="13" cy="5" r="1.5" fill="#0B50D0" />
            <circle cx="13" cy="10" r="1.5" fill="#0B50D0" />
            <circle cx="13" cy="15" r="1.5" fill="#0B50D0" />
        </svg>
    );
};

export default IconDragHandle;

