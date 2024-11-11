'use client';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { IRootState } from '@/store';
import { toggleSidebar } from '@/store/themeConfigSlice';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import AnimateHeight from 'react-animate-height';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { useDispatch, useSelector } from 'react-redux';
import IconCaretsDown from '../icon/icon-carets-down';
import { usePathname } from 'next/navigation';

const Sidebar = () => {
    const dispatch = useDispatch();
    const pathName = usePathname();
    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const semidark = themeConfig.semidark;
    const [submenuOpen, setSubmenuOpen] = useState<{ [key: string]: boolean }>({});
    const [subSubmenuOpen, setSubSubmenuOpen] = useState<{ [key: string]: boolean }>({});
    const [sub2SubmenuOpen, setSub2SubmenuOpen] = useState<{ [key: string]: boolean }>({});
    const [activePath, setActivePath] = useState<string | null>(null);

    useEffect(() => {
        // Set the current active path when the component mounts
        setActivePath(window.location.pathname);
    }, []);

    const handleItemClick = (path: string) => {
        setActivePath(path);
    };

    const toggleMenu = (menu: string) => {
        setSubmenuOpen((prev) => ({
            ...prev,
            [menu]: !prev[menu],
        }));
    };

    const toggleSubMenu = (menu: string) => {
        setSubSubmenuOpen((prev) => ({
            [menu]: !prev[menu],
        }));
    };

    const toggleSub2Menu = (menu: string) => {
        setSub2SubmenuOpen((prev) => ({
            [menu]: !prev[menu],
        }));
    };

    const isActive = (path: string) => activePath === path;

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
                        <li className={`menu nav-item ${isActive('/') ? 'border-l-4 border-blue-500 bg-blue-100 dark:bg-blue-900' : ''}`} onClick={() => handleItemClick('/')}>
                            <Link href="/" className="nav-link flex items-center space-x-3">
                                <span>홈 (대시보드)</span>
                            </Link>
                        </li>

                        <li className="menu nav-item">
                            <button type="button" className={`${submenuOpen['표준화포털'] ? 'active' : ''} nav-link group w-full`} onClick={() => toggleMenu('표준화포털')}>
                                <span>표준화포털</span>
                                <IconCaretDown className={`${submenuOpen['표준화포털'] ? 'rotate-0' : '-rotate-90'}`} />
                            </button>
                            <AnimateHeight duration={300} height={submenuOpen['표준화포털'] ? 'auto' : 0}>
                                <ul className="sub-menu border-l border-gray-300 pl-4 text-gray-700 dark:border-gray-700 dark:text-gray-300">
                                    <li>
                                        <button type="button" className={`${subSubmenuOpen['시스템 관리'] ? 'active' : ''} nav-link group w-full`} onClick={() => toggleSubMenu('시스템 관리')}>
                                            <span className="pr-8">시스템 관리</span>
                                            <IconCaretDown className={`${subSubmenuOpen['시스템 관리'] ? 'rotate-0' : '-rotate-90'}`} />
                                        </button>
                                        <AnimateHeight duration={300} height={subSubmenuOpen['시스템 관리'] ? 'auto' : 0}>
                                            <ul className="border-l border-gray-300 pl-4 dark:border-gray-700">
                                                <li className={isActive('/apps/mainbannerManager/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/mainbannerManager/list" onClick={() => handleItemClick('/apps/mainbannerManager/list')}>
                                                        메인배너 관리
                                                    </Link>
                                                </li>
                                                <li className={isActive('/apps/popups/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/popups/list" onClick={() => handleItemClick('/apps/popups/list')}>
                                                        팝업 관리
                                                    </Link>
                                                </li>
                                                <li className={isActive('/apps/majorEvent/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/majorEvent/list" onClick={() => handleItemClick('/apps/majorEvent/list')}>
                                                        주요행사 관리
                                                    </Link>
                                                </li>
                                                <li className={isActive('/apps/siteManager/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/siteManager/list" onClick={() => handleItemClick('/apps/siteManager/list')}>
                                                        사이트 관리
                                                    </Link>
                                                </li>
                                                <li className={isActive('/apps/menuManager/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/menuManager/list" onClick={() => handleItemClick('/apps/menuManager/list')}>
                                                        메뉴 관리
                                                    </Link>
                                                </li>
                                                <li className={isActive('/apps/termsManager/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/termsManager/list" onClick={() => handleItemClick('/apps/termsManager/list')}>
                                                        약관 관리
                                                    </Link>
                                                </li>
                                                <li className={isActive('/apps/codeManager/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/codeManager/list" onClick={() => handleItemClick('/apps/codeManager/list')}>
                                                        코드 관리
                                                    </Link>
                                                </li>
                                                <li className={isActive('/apps/IPblockManager/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/IPblockManager/list" onClick={() => handleItemClick('/apps/IPblockManager/list')}>
                                                        IP 차단 관리
                                                    </Link>
                                                </li>
                                            </ul>
                                        </AnimateHeight>
                                    </li>
                                    <li>
                                        <button type="button" className={`${subSubmenuOpen['사용자 관리'] ? 'active' : ''} nav-link group w-full`} onClick={() => toggleSubMenu('사용자 관리')}>
                                            <span className="pr-4">사용자 관리</span>
                                            <IconCaretDown className={`${subSubmenuOpen['사용자 관리'] ? 'rotate-0' : '-rotate-90'}`} />
                                        </button>
                                        <AnimateHeight duration={300} height={subSubmenuOpen['사용자 관리'] ? 'auto' : 0}>
                                            <ul className="border-l border-gray-300 pl-4 dark:border-gray-700">
                                                <li className={isActive('/apps/memberManager/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/memberManager/list" onClick={() => handleItemClick('/apps/memberManager/list')}>
                                                        회원관리
                                                    </Link>
                                                </li>
                                                <li className={isActive('/apps/TTAStaffManager/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/TTAStaffManager/list" onClick={() => handleItemClick('/apps/TTAStaffManager/list')}>
                                                        TTA직원관리
                                                    </Link>
                                                </li>
                                                <li className={isActive('/apps/infoProcessingLog/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/infoProcessingLog/list" onClick={() => handleItemClick('/apps/infoProcessingLog/list')}>
                                                        개인정보처리이력
                                                    </Link>
                                                </li>
                                            </ul>
                                        </AnimateHeight>
                                    </li>
                                    <li>
                                        <button type="button" className={`${subSubmenuOpen['권한관리'] ? 'active' : ''} nav-link group w-full`} onClick={() => toggleSubMenu('권한관리')}>
                                            <span className="pr-8">권한관리</span>
                                            <IconCaretDown className={`${subSubmenuOpen['권한관리'] ? 'rotate-0' : '-rotate-90'}`} />
                                        </button>
                                        <AnimateHeight duration={300} height={subSubmenuOpen['권한관리'] ? 'auto' : 0}>
                                            <ul className="border-l border-gray-300 pl-4 dark:border-gray-700">
                                                <li className={isActive('/apps/memberManager/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/topManager/list" onClick={() => handleItemClick('/apps/memberManager/list')}>
                                                        최고관리자 관리
                                                    </Link>
                                                </li>
                                                <li className={isActive('/apps/TTAStaffManager/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/permissionsManager/list" onClick={() => handleItemClick('/apps/TTAStaffManager/list')}>
                                                        권한 관리
                                                    </Link>
                                                </li>
                                                <li className={isActive('/apps/employeeAccess/list') ? 'font-semibold text-blue-500' : ''}>
                                                    <Link href="/apps/employeeAccess/list" onClick={() => handleItemClick('/apps/employeeAccess/list')}>
                                                        직원권한 관리
                                                    </Link>
                                                </li>
                                            </ul>
                                        </AnimateHeight>
                                    </li>

                                    <li>
                                        <button type="button" className={`${subSubmenuOpen['발간물 관리'] ? 'active' : ''} nav-link group w-full`} onClick={() => toggleSubMenu('발간물 관리')}>
                                            <span className="pr-8">발간물 관리</span>
                                            <IconCaretDown className={`${subSubmenuOpen['발간물 관리'] ? 'rotate-0' : '-rotate-90'}`} />
                                        </button>
                                        <AnimateHeight duration={300} height={subSubmenuOpen['발간물 관리'] ? 'auto' : 0}>
                                            <ul className="pl-4">
                                                <li>
                                                    <button
                                                        type="button"
                                                        className={`${sub2SubmenuOpen['정기간행물 관리'] ? 'active' : ''} nav-link group w-full`}
                                                        onClick={() => toggleSub2Menu('정기간행물 관리')}
                                                    >
                                                        <span className="pr-8">정기간행물 관리</span>
                                                        <IconCaretDown className={`${sub2SubmenuOpen['정기간행물 관리'] ? 'rotate-0' : '-rotate-90'}`} />
                                                    </button>
                                                    <AnimateHeight duration={300} height={sub2SubmenuOpen['정기간행물 관리'] ? 'auto' : 0}>
                                                        <ul className="pl-4">
                                                            <li>
                                                                <Link
                                                                    href="/apps/periodicals-management/tta-journal"
                                                                    className={`${pathName === `/apps/periodicals-management/tta-journal` ? 'font-semibold text-blue-500' : ''}`}
                                                                >
                                                                    TTA 저널
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link
                                                                    href="/apps/periodicals-management/ict-standard-weekly"
                                                                    className={`${pathName === `/apps/periodicals-management/ict-standard-weekly` ? 'font-semibold text-blue-500' : ''}`}
                                                                >
                                                                    ICT Standard Weekly
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link
                                                                    href="/apps/periodicals-management/ict-standard-trend-information"
                                                                    className={`${pathName === `/apps/periodicals-management/ict-standard-trend-information` ? 'font-semibold text-blue-500' : ''}`}
                                                                >
                                                                    해외 ICT표준화 동향정보
                                                                </Link>
                                                            </li>
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                                <li>
                                                    <button
                                                        type="button"
                                                        className={`${sub2SubmenuOpen['단행본 관리'] ? 'active' : ''} nav-link group w-full`}
                                                        onClick={() => toggleSub2Menu('단행본 관리')}
                                                    >
                                                        <span className="pr-8">단행본 관리</span>
                                                        <IconCaretDown className={`${sub2SubmenuOpen['단행본 관리'] ? 'rotate-0' : '-rotate-90'}`} />
                                                    </button>
                                                    <AnimateHeight duration={300} height={sub2SubmenuOpen['단행본 관리'] ? 'auto' : 0}>
                                                        <ul className="pl-4">
                                                            <li>
                                                                <Link
                                                                    href="/apps/single-volume-management/advisory-casebook"
                                                                    className={`${pathName === `/apps/single-volume-management/advisory-casebook` ? 'font-semibold text-blue-500' : ''}`}
                                                                >
                                                                    표준해설서/자문사례집
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link
                                                                    href="/apps/single-volume-management/promotion-system-analysis-report"
                                                                    className={`${pathName === `/apps/single-volume-management/promotion-system-analysis-report` ? 'font-semibold text-blue-500' : ''}`}
                                                                >
                                                                    ICT 표준화 추진체계 분석서
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link
                                                                    href="/apps/single-volume-management/issue-report"
                                                                    className={`${pathName === `/apps/single-volume-management/issue-report` ? 'font-semibold text-blue-500' : ''}`}
                                                                >
                                                                    이슈리포트
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link
                                                                    href="/apps/single-volume-management/convergence-standard-framework"
                                                                    className={`${pathName === `/apps/single-volume-management/convergence-standard-framework` ? 'font-semibold text-blue-500' : ''}`}
                                                                >
                                                                    ICT 융합 표준 프레임워크
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link
                                                                    href="/apps/single-volume-management/hot-issues"
                                                                    className={`${pathName === `/apps/single-volume-management/hot-issues` ? 'font-semibold text-blue-500' : ''}`}
                                                                >
                                                                    ICT 우수표준/핫이슈
                                                                </Link>
                                                            </li>
                                                            <li>
                                                                <Link
                                                                    href="/apps/single-volume-management/standard-video-management"
                                                                    className={`${pathName === `/apps/single-volume-management/standard-video-management` ? 'font-semibold text-blue-500' : ''}`}
                                                                >
                                                                    표준동영상 관리
                                                                </Link>
                                                            </li>
                                                        </ul>
                                                    </AnimateHeight>
                                                </li>
                                            </ul>
                                        </AnimateHeight>
                                    </li>

                                    <li>
                                        <button type="button" className={`${sub2SubmenuOpen['게시판 관리'] ? 'active' : ''} nav-link group w-full`} onClick={() => toggleSub2Menu('게시판 관리')}>
                                            <span className="pr-8">게시판 관리</span>
                                            <IconCaretDown className={`${sub2SubmenuOpen['게시판 관리'] ? 'rotate-0' : '-rotate-90'}`} />
                                        </button>
                                        <AnimateHeight duration={300} height={sub2SubmenuOpen['게시판 관리'] ? 'auto' : 0}>
                                            <ul className="pl-4">
                                                <li>
                                                    <Link
                                                        href="/apps/bulletin-board-management/announcements"
                                                        className={`${pathName === `/apps/bulletin-board-management/announcements` ? 'font-semibold text-blue-500' : ''}`}
                                                    >
                                                        공지사항 관리
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="/apps/bulletin-board-management/faq"
                                                        className={`${pathName === `/apps/bulletin-board-management/faq` ? 'font-semibold text-blue-500' : ''}`}
                                                    >
                                                        FAQ 관리
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="/apps/bulletin-board-management/q&a"
                                                        className={`${pathName === `/apps/bulletin-board-management/q&a` ? 'font-semibold text-blue-500' : ''}`}
                                                    >
                                                        Q&A 관리
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        href="/apps/bulletin-board-management/data-room"
                                                        className={`${pathName === `/apps/bulletin-board-management/data-room` ? 'font-semibold text-blue-500' : ''}`}
                                                    >
                                                        자료실 관리
                                                    </Link>
                                                </li>
                                            </ul>
                                        </AnimateHeight>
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
