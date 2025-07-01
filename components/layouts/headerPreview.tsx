'use client';

import { usePathname } from 'next/navigation';

interface MenuItem {
    label: string;
}

interface HeaderProps {
    menuItems: MenuItem[];
    className?: string;
    bgColor: string;
}

const HeaderPreview = ({ menuItems, bgColor, className }: HeaderProps) => {
    const path = usePathname();
    const pathName = path.split('/').pop();
    console.log(pathName);
    return (
        <header>
            <div className="w-full border-b border-[#CDD1D5] bg-white py-[14px] text-black">
                <div className="flex h-full items-center justify-between">
                    <img src="/cms/assets/images/header-logo.svg" alt="header logo" className="h-[48px] w-[99px]" />
                    <ul className="flex gap-5">
                        <li className="flex items-center gap-1">
                            <svg className="text-gray-600" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g>
                                    <path
                                        d="M11.1111 3.07143C11.4167 3.07143 11.6667 3.3125 11.6667 3.60714V5.75C11.6667 6.04464 11.4167 6.28571 11.1111 6.28571H10.5556H9.44444H8.88889C8.58333 6.28571 8.33333 6.04464 8.33333 5.75V3.60714C8.33333 3.3125 8.58333 3.07143 8.88889 3.07143H11.1111ZM8.88889 7.35714H9.44444V8.96429H3.88889C2.96875 8.96429 2.22222 9.68415 2.22222 10.5714V11.6429H1.66667C0.746528 11.6429 0 12.3627 0 13.25V15.3929C0 16.2801 0.746528 17 1.66667 17H3.88889C4.80903 17 5.55556 16.2801 5.55556 15.3929V13.25C5.55556 12.3627 4.80903 11.6429 3.88889 11.6429H3.33333V10.5714C3.33333 10.2768 3.58333 10.0357 3.88889 10.0357H9.44444V11.6429H8.88889C7.96875 11.6429 7.22222 12.3627 7.22222 13.25V15.3929C7.22222 16.2801 7.96875 17 8.88889 17H11.1111C12.0313 17 12.7778 16.2801 12.7778 15.3929V13.25C12.7778 12.3627 12.0313 11.6429 11.1111 11.6429H10.5556V10.0357H16.1111C16.4167 10.0357 16.6667 10.2768 16.6667 10.5714V11.6429H16.1111C15.191 11.6429 14.4444 12.3627 14.4444 13.25V15.3929C14.4444 16.2801 15.191 17 16.1111 17H18.3333C19.2535 17 20 16.2801 20 15.3929V13.25C20 12.3627 19.2535 11.6429 18.3333 11.6429H17.7778V10.5714C17.7778 9.68415 17.0312 8.96429 16.1111 8.96429H10.5556V7.35714H11.1111C12.0313 7.35714 12.7778 6.63728 12.7778 5.75V3.60714C12.7778 2.71987 12.0313 2 11.1111 2H8.88889C7.96875 2 7.22222 2.71987 7.22222 3.60714V5.75C7.22222 6.63728 7.96875 7.35714 8.88889 7.35714ZM1.66667 12.7143H3.88889C4.19444 12.7143 4.44444 12.9554 4.44444 13.25V15.3929C4.44444 15.6875 4.19444 15.9286 3.88889 15.9286H1.66667C1.36111 15.9286 1.11111 15.6875 1.11111 15.3929V13.25C1.11111 12.9554 1.36111 12.7143 1.66667 12.7143ZM8.88889 12.7143H11.1111C11.4167 12.7143 11.6667 12.9554 11.6667 13.25V15.3929C11.6667 15.6875 11.4167 15.9286 11.1111 15.9286H8.88889C8.58333 15.9286 8.33333 15.6875 8.33333 15.3929V13.25C8.33333 12.9554 8.58333 12.7143 8.88889 12.7143ZM16.1111 12.7143H18.3333C18.6389 12.7143 18.8889 12.9554 18.8889 13.25V15.3929C18.8889 15.6875 18.6389 15.9286 18.3333 15.9286H16.1111C15.8056 15.9286 15.5556 15.6875 15.5556 15.3929V13.25C15.5556 12.9554 15.8056 12.7143 16.1111 12.7143Z"
                                        fill="black"
                                    ></path>
                                    ;
                                </g>
                            </svg>
                            <span>사이트맵</span>
                        </li>
                        <li className="flex items-center gap-1">
                            <svg className="text-gray-600" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g>
                                    <rect x="2.7" y="2.7" width="12.6" height="12.6" rx="6.3" stroke="#2D2D2D" stroke-width="1.4"></rect>
                                    <rect x="2.7" y="2.7" width="12.6" height="12.6" rx="6.3" stroke="black" stroke-opacity="0.2" stroke-width="1.4"></rect>
                                    <rect x="2.7" y="2.7" width="12.6" height="12.6" rx="6.3" stroke="black" stroke-opacity="0.2" stroke-width="1.4"></rect>
                                    <path d="M13.4609 13.458L16.9965 16.9935" stroke="#2D2D2D" stroke-width="1.4" stroke-linecap="square"></path>
                                    <path d="M13.4609 13.458L16.9965 16.9935" stroke="black" stroke-opacity="0.2" stroke-width="1.4" stroke-linecap="square"></path>
                                    <path d="M13.4609 13.458L16.9965 16.9935" stroke="black" stroke-opacity="0.2" stroke-width="1.4" stroke-linecap="square"></path>
                                </g>
                            </svg>
                            <span>통합검색</span>
                        </li>
                        <li className="flex items-center gap-1">
                            <svg className="text-gray-600" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g>
                                    <path fill-rule="evenodd" d="M14 4H19C19.5523 4 20 4.44772 20 5V19C20 19.5523 19.5523 20 19 20H14V18H18V6H14V4Z" fill="currentColor"></path>
                                    <path d="M4 12H14M14 12L11 9M14 12L11 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                                </g>
                            </svg>
                            <span>로그인</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className={`${bgColor} text-white`}>
                <div className="mx-auto">
                    <div>
                        <ul className="flex items-center gap-2">
                            {menuItems.map((item, i) => (
                                <li key={i} className={`${item.label === 'ICT 표준자문' ? 'border-b-[4px] border-white' : ''}`}>
                                    <div className="relative inline-block w-full px-4 py-[14px] font-semibold">
                                        <span className="flex items-center gap-1.5 text-[19px]">
                                            {item.label}
                                            <svg
                                                className={`${pathName === 'advisory-standard' ? 'hidden' : 'block'} h-[8.75px] w-[8.75px]`}
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <g>
                                                    <path d="M18.5 9L12 15.5L5.5 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                                                </g>
                                            </svg>
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default HeaderPreview;
