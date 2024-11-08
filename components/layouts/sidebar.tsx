'use client';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import { toggleSidebar } from '@/store/themeConfigSlice';
import Link from 'next/link';
import { useState } from 'react';
import AnimateHeight from 'react-animate-height';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { useDispatch, useSelector } from 'react-redux';
import IconCaretsDown from '../icon/icon-carets-down';

const Sidebar = () => {
    const dispatch = useDispatch();
    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const semidark = themeConfig.semidark;
    const [submenuOpen, setSubmenuOpen] = useState<{ [key: string]: boolean }>({});
    const [subSubmenuOpen, setSubSubmenuOpen] = useState<{ [key: string]: boolean }>({});
    const [activeItem, setActiveItem] = useState<string | null>(null);

    const handleItemClick = (item: string) => {
        setActiveItem(item);
    };

    const toggleMenu = (menu: string) => {
        setSubmenuOpen((prev) => ({
            ...prev,
            [menu]: !prev[menu],
        }));
    };

    const toggleSubMenu = (menu: string) => {
        setSubSubmenuOpen((prev) => ({
            ...prev,
            [menu]: !prev[menu],
        }));
    };

    return (
        <div className={semidark ? 'dark' : ''}>
            <nav className="sidebar fixed bottom-0 top-0 z-50 w-[260px] bg-white shadow-lg transition-all duration-300 dark:bg-black">
                <div className="flex items-center justify-between p-4">
                    <Link href="/" className="main-logo flex items-center">
                        <img src="/assets/logo.svg" alt="logo" className="w-full" />
                    </Link>
                    <button
                        type="button"
                        onClick={() => dispatch(toggleSidebar())}
                        className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-gray-200 dark:hover:bg-gray-800"
                    >
                        <IconCaretsDown className="m-auto rotate-90" />
                    </button>
                </div>

                <PerfectScrollbar className="h-[calc(100vh-80px)]">
                    <ul className="space-y-1 p-4">
                        <li className={`menu nav-item ${activeItem === '홈' ? 'border-l-4 border-blue-500' : ''}`} onClick={() => handleItemClick('홈')}>
                            <Link href="/" className="nav-link flex items-center space-x-3">
                                <span>홈 (대시보드)</span>
                            </Link>
                        </li>

                        <li className="menu nav-item">
                            <button type="button" className="nav-link flex w-full items-center justify-between" onClick={() => toggleMenu('표준화포털')}>
                                <span>표준화포털</span>
                                <IconCaretDown className={`${submenuOpen['표준화포털'] ? 'rotate-0' : '-rotate-90'}`} />
                            </button>
                            <AnimateHeight duration={300} height={submenuOpen['표준화포털'] ? 'auto' : 0}>
                                <ul className="sub-menu text-gray-700 dark:text-gray-300">
                                    <li>
                                        <button type="button" className="flex w-full items-center" onClick={() => toggleSubMenu('시스템 관리')}>
                                            <span className="pr-10">시스템 관리</span>
                                            <IconCaretDown className={`${subSubmenuOpen['시스템 관리'] ? 'rotate-0' : '-rotate-90'}`} />
                                        </button>
                                        <AnimateHeight duration={300} height={subSubmenuOpen['시스템 관리'] ? 'auto' : 0}>
                                            <ul className="pl-4">
                                                <li>
                                                    <Link href="/#">메인배너 관리</Link>
                                                </li>
                                                <li>
                                                    <Link href="/apps/popups/list">팝업 관리</Link>
                                                </li>
                                                <li>
                                                    <Link href="/apps/majorEvent/list">주요행사 관리</Link>
                                                </li>
                                                <li>
                                                    <Link href="/apps/siteManager/list">사이트 관리</Link>
                                                </li>
                                                <li>
                                                    <Link href="/#">메뉴 관리</Link>
                                                </li>
                                                <li>
                                                    <Link href="/apps/termsManager/list">약관 관리</Link>
                                                </li>
                                                <li>
                                                    <Link href="/#">코드 관리</Link>
                                                </li>
                                                <li>
                                                    <Link href="/apps/IPblockManager/list">IP 차단 관리</Link>
                                                </li>
                                            </ul>
                                        </AnimateHeight>
                                    </li>

                                    <li>
                                        <Link href="/main-banner-management">사용자 관리</Link>
                                    </li>
                                    <li>
                                        <Link href="/menu-management">권한관리</Link>
                                    </li>
                                    <li>
                                        <Link href="/menu-management">발간물 관리</Link>
                                    </li>
                                    <li>
                                        <Link href="/menu-management">게시판 관리</Link>
                                    </li>
                                </ul>
                            </AnimateHeight>
                        </li>
                        <li className={`menu nav-item `}>
                            <Link href="/" className="nav-link flex items-center space-x-3">
                                <span>ICT표준화전략</span>
                            </Link>
                        </li>
                        <li className={`menu nav-item `}>
                            <Link href="/" className="nav-link flex items-center space-x-3">
                                <span>표준화위원회</span>
                            </Link>
                        </li>
                        <li className={`menu nav-item `}>
                            <Link href="/" className="nav-link flex items-center space-x-3">
                                <span>사업참가자</span>
                            </Link>
                        </li>
                        <li className={`menu nav-item `}>
                            <Link href="/" className="nav-link flex items-center space-x-3">
                                <span>ICT 표준화 포럼</span>
                            </Link>
                        </li>
                        <li className={`menu nav-item `}>
                            <Link href="/" className="nav-link flex items-center space-x-3">
                                <span>ICT 자문시스템</span>
                            </Link>
                        </li>
                        <li className={`menu nav-item `}>
                            <Link href="/" className="nav-link flex items-center space-x-3">
                                <span>국제표준전문가</span>
                            </Link>
                        </li>
                        <li className={`menu nav-item `}>
                            <Link href="/" className="nav-link flex items-center space-x-3">
                                <span>ISO/IEC/JTC1</span>
                            </Link>
                        </li>
                        <li className={`menu nav-item `}>
                            <Link href="/" className="nav-link flex items-center space-x-3">
                                <span>3GPP</span>
                            </Link>
                        </li>
                        <li className={`menu nav-item `}>
                            <Link href="/" className="nav-link flex items-center space-x-3">
                                <span>용어사전</span>
                            </Link>
                        </li>
                    </ul>
                </PerfectScrollbar>
            </nav>
        </div>
    );
};

export default Sidebar;
