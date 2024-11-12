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
import { menuData } from '../data';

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

        // Check if any menu item is active, and open corresponding submenus
        menuData.forEach((item) => {
            if (item.href && pathName === item.href) {
                setSubmenuOpen((prev) => ({
                    ...prev,
                    [item.label]: true,
                }));
            }

            item.submenu?.forEach((subitem) => {
                if (subitem.subSubmenu) {
                    subitem.subSubmenu.forEach((subsubitem) => {
                        if (subsubitem.href && pathName === subsubitem.href) {
                            setSubmenuOpen((prev) => ({
                                ...prev,
                                [item.label]: true,
                            }));
                            setSubSubmenuOpen((prev) => ({
                                ...prev,
                                [subitem.label]: true,
                            }));
                        }
                    });
                }
            });
        });
    }, [pathName]);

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
                        {menuData.map((item, index) => (
                            <li key={index} className="menu nav-item">
                                {item.href ? (
                                    <Link href={item.href} className={`nav-link flex items-center space-x-3 ${isActive(item.activeCondition as string) ? 'font-semibold text-blue-500' : ''}`}>
                                        <span>{item.label}</span>
                                    </Link>
                                ) : (
                                    <>
                                        <button type="button" className={`nav-link group w-full ${submenuOpen[item.label] ? 'active' : ''}`} onClick={() => toggleMenu(item.label)}>
                                            <span>{item.label}</span>
                                            <IconCaretDown className={`${submenuOpen[item.label] ? 'rotate-0' : '-rotate-90'}`} />
                                        </button>
                                        <AnimateHeight duration={300} height={submenuOpen[item.label] ? 'auto' : 0}>
                                            <ul className="sub-menu border-l border-gray-300 pl-4 text-gray-700 dark:border-gray-700 dark:text-gray-300">
                                                {item.submenu?.map((subitem, subIndex) => (
                                                    <li key={subIndex}>
                                                        <button
                                                            type="button"
                                                            className={`nav-link group w-full ${subSubmenuOpen[subitem.label] ? 'active' : ''}`}
                                                            onClick={() => toggleSubMenu(subitem.label)}
                                                        >
                                                            <span>{subitem.label}</span>
                                                            <IconCaretDown className={`${subSubmenuOpen[subitem.label] ? 'rotate-0' : '-rotate-90'}`} />
                                                        </button>
                                                        <AnimateHeight duration={300} height={subSubmenuOpen[subitem.label] ? 'auto' : 0}>
                                                            <ul className="border-l border-gray-300 pl-4 dark:border-gray-700">
                                                                {subitem.subSubmenu?.map((subsubitem, subsubIndex) => (
                                                                    <li key={subsubIndex}>
                                                                        {subsubitem.href ? (
                                                                            <Link href={subsubitem.href} className={`nav-link ${pathName === subsubitem.href ? 'font-semibold text-blue-500' : ''}`}>
                                                                                {subsubitem.label}
                                                                            </Link>
                                                                        ) : (
                                                                            <>
                                                                                <button
                                                                                    type="button"
                                                                                    className={`nav-link group w-full ${sub2SubmenuOpen[subsubitem.label] ? 'active' : ''}`}
                                                                                    onClick={() => toggleSub2Menu(subsubitem.label)}
                                                                                >
                                                                                    {subsubitem.label}
                                                                                    <IconCaretDown className={`${sub2SubmenuOpen[subsubitem.label] ? 'rotate-0' : '-rotate-90'}`} />
                                                                                </button>
                                                                                <AnimateHeight duration={300} height={sub2SubmenuOpen[subsubitem.label] ? 'auto' : 0}>
                                                                                    <ul className="border-l border-gray-300 pl-4 dark:border-gray-700">
                                                                                        {subsubitem.sub2Submenu?.map((sub2item, sub2Index) => (
                                                                                            <li key={sub2Index}>
                                                                                                <Link
                                                                                                    href={sub2item.href}
                                                                                                    className={`nav-link ${pathName === sub2item.href ? 'font-semibold text-blue-500' : ''}`}
                                                                                                >
                                                                                                    {sub2item.label}
                                                                                                </Link>
                                                                                            </li>
                                                                                        ))}
                                                                                    </ul>
                                                                                </AnimateHeight>
                                                                            </>
                                                                        )}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </AnimateHeight>
                                                    </li>
                                                ))}
                                            </ul>
                                        </AnimateHeight>
                                    </>
                                )}
                            </li>
                        ))}
                    </ul>
                </PerfectScrollbar>
            </nav>
        </div>
    );
};

export default Sidebar;
