'use client';

import IconCaretDown from '@/components/icon/icon-caret-down';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { setUpdateStatus } from '@/store/menuSlice';
import { toggleSidebar } from '@/store/themeConfigSlice';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type React from 'react';
import { useEffect, useState } from 'react';
import AnimateHeight from 'react-animate-height';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { useDispatch, useSelector } from 'react-redux';
import IconCaretsDown from '../icon/icon-carets-down';

const except_Menu = ['표준화포탈', 'ICT 표준화 전략', 'ICT 자문시스템'];

type BreadProp = {
    setBreadcrumbs: (newBreadcrumbs: string[]) => void;
    setActiveMenuName: (currentLabel: string) => void;
};

interface MenuItem {
    label: string;
    href?: string;
    submenu?: MenuItem[];
    subSubmenu?: MenuItem[];
    sub2Submenu?: MenuItem[];
    sub3Submenu?: MenuItem[];
}

// href 존재 여부 체크
const hasUrl = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;

// Link 또는 span(또는 button)으로 안전하게 렌더
const SafeLink: React.FC<{
    href?: string | null;
    className?: string;
    onClick?: () => void;
    children: React.ReactNode;
    target?: '_blank' | '_self';
    rel?: string;
}> = ({ href, className, onClick, children, target, rel }) => {
    if (hasUrl(href)) {
        return (
            <Link href={href} className={className} onClick={onClick} target={target} rel={rel}>
                {children}
            </Link>
        );
    }
    return (
        <span className={(className ?? '') + ' cursor-default opacity-70'} onClick={onClick}>
            {children}
        </span>
    );
};

// localStorage 관련 상수
const SUBMENU_STORAGE_KEY = 'sidebarSubmenuOpen';
const SUBSUBMENU_STORAGE_KEY = 'sidebarSubSubmenuOpen';
const SUB2MENU_STORAGE_KEY = 'sidebarSub2SubmenuOpen';
const SUB3MENU_STORAGE_KEY = 'sidebarSub3SubmenuOpen';

const Sidebar = ({ setBreadcrumbs, setActiveMenuName }: BreadProp) => {
    const updateStatus = useSelector((state: IRootState) => state.menu.updateStatus);
    const { postGetCmsMenus } = useApiPortals();
    const dispatch = useDispatch();
    const pathName = usePathname();
    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const semidark = themeConfig.semidark;

    const [submenuOpen, setSubmenuOpen] = useState<{ [key: string]: boolean }>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(SUBMENU_STORAGE_KEY);
            return saved ? JSON.parse(saved) : {};
        }
        return {};
    });
    const [subSubmenuOpen, setSubSubmenuOpen] = useState<{ [key: string]: boolean }>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(SUBSUBMENU_STORAGE_KEY);
            return saved ? JSON.parse(saved) : {};
        }
        return {};
    });
    const [sub2SubmenuOpen, setSub2SubmenuOpen] = useState<{ [key: string]: boolean }>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(SUB2MENU_STORAGE_KEY);
            return saved ? JSON.parse(saved) : {};
        }
        return {};
    });
    const [sub3SubmenuOpen, setSub3SubmenuOpen] = useState<{ [key: string]: boolean }>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(SUB3MENU_STORAGE_KEY);
            return saved ? JSON.parse(saved) : {};
        }
        return {};
    });

    let isRedirected = false;

    useEffect(() => {
        isRedirected = true;
    }, [pathName]);

    const updateBreadcrumbs = (currentLabel: string, parentLabels: string[] = []) => {
        if (isRedirected && !except_Menu.includes(currentLabel)) {
            setBreadcrumbs([...parentLabels, currentLabel]);
            setActiveMenuName(currentLabel);
            isRedirected = false;
        }
    };

    const [filteredMenuData, setFilteredMenuData] = useState<any[]>([]);

    const fetchMenuData = async () => {
        try {
            const response = await postGetCmsMenus({});
            // 임시 menuId가 122인 항목 제거
            const filteredData = response.filter((menu: any) => menu.menuId !== 122);
            const hierarchicalMenu = buildTree(filteredData);
            // 메뉴 데이터를 사이드바 형식으로 변환
            const formattedMenu = hierarchicalMenu.map((menu: any) => formatMenuForSidebar(menu));
            setFilteredMenuData(formattedMenu);
        } catch (error) {
            console.log('Error fetching menu data:', error);
        }
    };

    const buildTree = (data: any[]) => {
        const menuDict: Record<string, any> = {};
        const tree: Record<string, any[]> = {};

        // 1패스: 사전 구성
        data.forEach((menu) => {
            menuDict[menu.menuId] = {
                ...menu,
                children: [],
                label: menu.menuName || menu.label,
                href: menu.menuUrl ?? undefined, // null → undefined 정규화
            };
        });

        // 2패스: 부모-자식 연결
        data.forEach((menu) => {
            if (menu.upMenuId in menuDict) {
                menuDict[menu.upMenuId].children.push(menuDict[menu.menuId]);
            } else {
                tree[menu.upMenuId] = tree[menu.upMenuId] || [];
                tree[menu.upMenuId].push(menuDict[menu.menuId]);
            }
        });

        // 루트(122) 하위 정렬 후 반환
        return (tree[122] || []).sort((a, b) => a.displayOrder - b.displayOrder);
    };

    const formatMenuForSidebar = (menu: any): MenuItem => {
        const formattedMenu: MenuItem = {
            label: menu.label,
            href: menu.href,
        };

        if (menu.children && menu.children.length > 0) {
            const sortedChildren = menu.children.sort((a: any, b: any) => a.displayOrder - b.displayOrder);

            // ✅ 자식이 모두 "리프 링크(하위 children 없음 + href 존재)"일 때만 subSubmenu로
            const allChildrenAreLeafLinks = sortedChildren.every((child: any) => !!child.href && (!child.children || child.children.length === 0));

            if (allChildrenAreLeafLinks) {
                // 전부 리프 링크 → 단순 링크 목록
                formattedMenu.subSubmenu = sortedChildren.map((child: any) => ({ label: child.label, href: child.href })).filter((n: MenuItem) => hasUrl(n.href));
            } else {
                // 섞여있거나 하위가 있는 경우 → submenu로 구성(깊이 생성)
                formattedMenu.submenu = sortedChildren.map((child: any) => {
                    const subMenu: MenuItem = {
                        label: child.label,
                        href: child.href, // 링크도 유지 (리프일 수 있음)
                    };

                    // 3뎁스(=subSubmenu) 생성
                    if (child.children && child.children.length > 0) {
                        const sortedSubChildren = child.children.sort((a: any, b: any) => a.displayOrder - b.displayOrder);

                        // 여기도 같은 규칙 적용: 리프링크만 모이면 subSubmenu로, 아니면 submenu의 하위로
                        const allSubChildrenAreLeafLinks = sortedSubChildren.every((subChild: any) => !!subChild.href && (!subChild.children || subChild.children.length === 0));

                        if (allSubChildrenAreLeafLinks) {
                            subMenu.subSubmenu = sortedSubChildren.map((subChild: any) => ({ label: subChild.label, href: subChild.href })).filter((n: MenuItem) => hasUrl(n.href));
                        } else {
                            subMenu.subSubmenu = sortedSubChildren
                                .map((subChild: any) => {
                                    const subSubMenu: MenuItem = {
                                        label: subChild.label,
                                        href: subChild.href,
                                    };

                                    // 4뎁스(=sub2Submenu)
                                    if (subChild.children && subChild.children.length > 0) {
                                        const sortedSub2Children = subChild.children.sort((a: any, b: any) => a.displayOrder - b.displayOrder);

                                        const allSub2ChildrenAreLeafLinks = sortedSub2Children.every((sub2Child: any) => !!sub2Child.href && (!sub2Child.children || sub2Child.children.length === 0));

                                        subSubMenu.sub2Submenu = sortedSub2Children
                                            .map((sub2Child: any) => {
                                                const sub2Menu: MenuItem = {
                                                    label: sub2Child.label,
                                                    href: sub2Child.href,
                                                };

                                                // 5뎁스(=sub3Submenu)
                                                if (sub2Child.children && sub2Child.children.length > 0) {
                                                    const sortedSub3Children = sub2Child.children.sort((a: any, b: any) => a.displayOrder - b.displayOrder);
                                                    sub2Menu.sub3Submenu = sortedSub3Children
                                                        .map((sub3Child: any) => ({ label: sub3Child.label, href: sub3Child.href }))
                                                        .filter((n: MenuItem) => hasUrl(n.href));
                                                }

                                                return sub2Menu;
                                            })
                                            // 4뎁스는 링크거나 5뎁스가 있으면 유지
                                            .filter((n: MenuItem) => hasUrl(n.href) || (n.sub3Submenu && n.sub3Submenu.length > 0));
                                    }

                                    return subSubMenu;
                                })
                                // 3뎁스는 링크거나 4뎁스가 있으면 유지
                                .filter((n: MenuItem) => hasUrl(n.href) || (n.sub2Submenu && n.sub2Submenu.length > 0));
                        }
                    }

                    return subMenu;
                });
            }
        }

        // href 있고 하위가 없으면 submenu 제거
        if (formattedMenu.href && (!formattedMenu.submenu || formattedMenu.submenu.length === 0)) {
            delete formattedMenu.submenu;
        }

        return formattedMenu;
    };

    useEffect(() => {
        fetchMenuData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        // reload when menu manager update
        if (updateStatus === 'Update Success') {
            fetchMenuData();
            dispatch(setUpdateStatus(''));
        }
    }, [updateStatus, dispatch]);

    useEffect(() => {
        if (!filteredMenuData.length) return;

        const findActiveMenu = (menus: any[], parentLabels: string[] = []) => {
            for (const item of menus) {
                const isUrlMatch = item.href === pathName || (item.href && pathName.startsWith(item.href + '/'));

                if (isUrlMatch) {
                    setSubmenuOpen((prev) => {
                        const newState = { ...prev, [item.label]: true };
                        localStorage.setItem(SUBMENU_STORAGE_KEY, JSON.stringify(newState));
                        return newState;
                    });
                    updateBreadcrumbs(item.label, parentLabels);
                    return true;
                }

                if (item.submenu) {
                    const found = findActiveMenu(item.submenu, [...parentLabels, item.label]);
                    if (found) {
                        setSubmenuOpen((prev) => {
                            const newState = { ...prev, [item.label]: true };
                            localStorage.setItem(SUBMENU_STORAGE_KEY, JSON.stringify(newState));
                            return newState;
                        });
                        return true;
                    }
                }

                if (item.subSubmenu) {
                    const found = findActiveMenu(item.subSubmenu, [...parentLabels, item.label]);
                    if (found) {
                        setSubSubmenuOpen((prev) => {
                            const newState = { ...prev, [item.label]: true };
                            localStorage.setItem(SUBSUBMENU_STORAGE_KEY, JSON.stringify(newState));
                            return newState;
                        });
                        return true;
                    }
                }

                if (item.sub2Submenu) {
                    const found = findActiveMenu(item.sub2Submenu, [...parentLabels, item.label]);
                    if (found) {
                        setSub2SubmenuOpen((prev) => {
                            const newState = { ...prev, [item.label]: true };
                            localStorage.setItem(SUB2MENU_STORAGE_KEY, JSON.stringify(newState));
                            return newState;
                        });
                        return true;
                    }
                }

                if (item.sub3Submenu) {
                    const found = findActiveMenu(item.sub3Submenu, [...parentLabels, item.label]);
                    if (found) {
                        setSub3SubmenuOpen((prev) => {
                            const newState = { ...prev, [item.label]: true };
                            localStorage.setItem(SUB3MENU_STORAGE_KEY, JSON.stringify(newState));
                            return newState;
                        });
                        return true;
                    }
                }
            }
            return false;
        };

        findActiveMenu(filteredMenuData);
    }, [pathName, filteredMenuData]);

    const activePaths = new Set(['/apps/utilization-map', '/apps/roadmap-strategymap', '/apps/bulletin-board-management/announcements']);

    const isMenuActive = (item: any): boolean => {
        if (activePaths.has(item.href) && pathName.startsWith(item.href + '/')) {
            return true;
        }

        if (item.href === pathName) return true;
        if (item.subSubmenu) {
            return item.subSubmenu.some((subitem: any) => {
                if (subitem.href && pathName.startsWith(subitem.href + '/')) {
                    return true;
                }
                return subitem.href === pathName;
            });
        }
        if (item.submenu) {
            return item.submenu.some((subitem: any) => {
                if (subitem.subSubmenu) {
                    return subitem.subSubmenu.some((subsubitem: any) => {
                        if (subsubitem.href && pathName.startsWith(subsubitem.href + '/')) {
                            return true;
                        }
                        if (subsubitem.href === pathName) return true;
                        if (subsubitem.sub2Submenu) {
                            return subsubitem.sub2Submenu.some((sub2item: any) => {
                                if (sub2item.href && pathName.startsWith(sub2item.href + '/')) {
                                    return true;
                                }
                                return sub2item.href === pathName;
                            });
                        }
                        return false;
                    });
                }
                return false;
            });
        }
        return false;
    };

    const isSubMenuActive = (subitem: any): boolean => {
        if (subitem.subSubmenu) {
            return subitem.subSubmenu.some((subsubitem: any) => {
                if (subsubitem.href && pathName.startsWith(subsubitem.href + '/')) {
                    return true;
                }
                if (subsubitem.href === pathName) return true;
                if (subsubitem.sub2Submenu) {
                    return subsubitem.sub2Submenu.some((sub2item: any) => {
                        if (sub2item.href && pathName.startsWith(sub2item.href + '/')) {
                            return true;
                        }
                        return sub2item.href === pathName;
                    });
                }
                return false;
            });
        }
        return false;
    };

    const isSubSubmenuActive = (subsubitem: any): boolean => {
        if (subsubitem.href && pathName.startsWith(subsubitem.href + '/')) {
            return true;
        }
        if (subsubitem.href === pathName) return true;
        if (subsubitem.sub2Submenu) {
            return subsubitem.sub2Submenu.some((sub2item: any) => {
                if (sub2item.href && pathName.startsWith(sub2item.href + '/')) {
                    return true;
                }
                return sub2item.href === pathName;
            });
        }
        return false;
    };

    const isSub2MenuActive = (sub2item: any): boolean => {
        if (sub2item.href && pathName.startsWith(sub2item.href + '/')) {
            return true;
        }
        if (sub2item.href === pathName) return true;
        if (sub2item.sub3Submenu) {
            return sub2item.sub3Submenu.some((sub3item: any) => {
                if (sub3item.href && pathName.startsWith(sub3item.href + '/')) {
                    return true;
                }
                return sub3item.href === pathName;
            });
        }
        return false;
    };

    // 상태 변경 함수 - localStorage 저장
    const toggleMenu = (menu: string, parentPath: string = '') => {
        const menuKey = parentPath ? `${parentPath}/${menu}` : menu;
        setSubmenuOpen((prev) => {
            const newState = { ...prev, [menuKey]: !prev[menuKey] };
            localStorage.setItem(SUBMENU_STORAGE_KEY, JSON.stringify(newState));
            return newState;
        });
    };

    // 오타를 방지하기 위해 전체 함수 다시 작성
    const toggleSubMenuFixed = (menu: string, parentPath: string = '') => {
        const menuKey = parentPath ? `${parentPath}/${menu}` : menu;
        setSubSubmenuOpen((prev) => {
            const newState = { ...prev, [menuKey]: !prev[menuKey] };
            localStorage.setItem(SUBSUBMENU_STORAGE_KEY, JSON.stringify(newState));
            return newState;
        });
    };

    const toggleSub2Menu = (menu: string, parentPath: string = '') => {
        const menuKey = parentPath ? `${parentPath}/${menu}` : menu;
        setSub2SubmenuOpen((prev) => {
            const newState = { ...prev, [menuKey]: !prev[menuKey] };
            localStorage.setItem(SUB2MENU_STORAGE_KEY, JSON.stringify(newState));
            return newState;
        });
    };

    const toggleSub3Menu = (menu: string, parentPath: string = '') => {
        const menuKey = parentPath ? `${parentPath}/${menu}` : menu;
        setSub3SubmenuOpen((prev) => {
            const newState = { ...prev, [menuKey]: !prev[menuKey] };
            localStorage.setItem(SUB3MENU_STORAGE_KEY, JSON.stringify(newState));
            return newState;
        });
    };

    const resetSidebarState = () => {
        localStorage.removeItem(SUBMENU_STORAGE_KEY);
        localStorage.removeItem(SUBSUBMENU_STORAGE_KEY);
        localStorage.removeItem(SUB2MENU_STORAGE_KEY);
        localStorage.removeItem(SUB3MENU_STORAGE_KEY);
        setSubmenuOpen({});
        setSubSubmenuOpen({});
        setSub2SubmenuOpen({});
        setSub3SubmenuOpen({});
    };

    const handleHomeClick = () => {
        isRedirected = true;
        updateBreadcrumbs('홈 (대시보드)');
        resetSidebarState();
        isRedirected = false;
    };

    // 로그인 시 상태 초기화 (예시)
    useEffect(() => {
        const handleLogin = () => {
            resetSidebarState();
        };
        window.addEventListener('login', handleLogin);
        return () => {
            window.removeEventListener('login', handleLogin);
        };
    }, []);

    console.log('filteredMenuData', filteredMenuData);

    return (
        <div className={`${semidark ? 'dark' : ''} z-10000`}>
            <nav className="sidebar fixed bottom-0 top-0 z-50 w-[260px] bg-blue-900 shadow-lg transition-all duration-300 dark:bg-black">
                <div className="flex items-center justify-between p-4">
                    <Link href="/" className="main-logo flex items-center" onClick={handleHomeClick}>
                        <img src="/cms/assets/logo.svg.svg" alt="logo" className="w-full" />
                    </Link>
                    <button
                        type="button"
                        onClick={() => dispatch(toggleSidebar())}
                        className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-gray-200 dark:hover:bg-gray-800"
                    >
                        <IconCaretsDown className="m-auto rotate-90 " />
                    </button>
                </div>

                <PerfectScrollbar className="h-[calc(100vh-80px)]">
                    <ul className="space-y-1 p-4">
                        {filteredMenuData.map((item, index) => (
                            <li key={index} className="menu nav-item">
                                {item.href ? (
                                    <SafeLink
                                        href={item.href}
                                        target={item.label === 'ICT 자문시스템' ? '_blank' : '_self'}
                                        rel={item.label === 'ICT 자문시스템' ? 'noopener noreferrer' : ''}
                                        onClick={() => updateBreadcrumbs(item.label)}
                                        className={`nav-link flex items-center space-x-3 hover:!bg-gray-50/50 ${
                                            pathName === item.href ? '!bg-blue-light font-semibold text-blue-300 dark:!bg-gray-800' : ''
                                        }`}
                                    >
                                        <span className={`${submenuOpen[item.label] && isMenuActive(item) ? '!bg-blue-light font-semibold text-blue-300 dark:!bg-gray-800' : ''} text-white`}>
                                            {item.label}
                                        </span>
                                    </SafeLink>
                                ) : (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                toggleMenu(item.label, item.label);
                                                updateBreadcrumbs(item.label);
                                            }}
                                            className={`nav-link group flex w-full items-center justify-between ${
                                                submenuOpen[`${item.label}/${item.label}`] && isMenuActive(item) ? '!bg-blue-light font-semibold text-blue-300' : 'text-white hover:!bg-[#1C589C]'
                                            }`}
                                        >
                                            <span className={`${submenuOpen[`${item.label}/${item.label}`] && isMenuActive(item) ? 'text-blue-300' : 'text-white'}`}>{item.label}</span>
                                            <IconCaretDown className={`h-4 w-4 transition-transform duration-300 ${submenuOpen[`${item.label}/${item.label}`] ? 'rotate-180' : '-rotate-90'}`} />
                                        </button>

                                        <AnimateHeight duration={300} height={submenuOpen[`${item.label}/${item.label}`] ? 'auto' : 0}>
                                            <ul className="sub-menu border-l border-white/20 pl-4 text-white/80 dark:border-gray-700 dark:text-gray-300 ">
                                                {item.subSubmenu
                                                    ? item.subSubmenu.map((subitem: any, subIndex: number) => (
                                                          <li key={subIndex}>
                                                              <SafeLink
                                                                  href={subitem.href}
                                                                  onClick={() => updateBreadcrumbs(subitem.label, [item.label])}
                                                                  className={`nav-link rounded-md ${
                                                                      hasUrl(subitem.href)
                                                                          ? pathName === subitem.href || isMenuActive(subitem)
                                                                              ? '!bg-blue-light font-semibold text-blue-300 dark:!bg-gray-900'
                                                                              : 'hover:!bg-gray-50/50 hover:!text-white'
                                                                          : 'text-white'
                                                                  }`}
                                                              >
                                                                  {subitem.label}
                                                              </SafeLink>
                                                          </li>
                                                      ))
                                                    : item.submenu?.map((subitem: any, subIndex: number) => (
                                                          <li key={subIndex}>
                                                              {hasUrl(subitem.href) ? (
                                                                  <SafeLink
                                                                      href={subitem.href}
                                                                      onClick={() => updateBreadcrumbs(subitem.label, [item.label])}
                                                                      className={`nav-link rounded-md ${
                                                                          pathName === subitem.href || isMenuActive(subitem)
                                                                              ? '!bg-blue-light font-semibold text-blue-300 dark:!bg-gray-900'
                                                                              : 'hover:!bg-gray-50/50 hover:!text-white'
                                                                      }`}
                                                                  >
                                                                      {subitem.label}
                                                                  </SafeLink>
                                                              ) : (
                                                                  <>
                                                                      <button
                                                                          type="button"
                                                                          onClick={() => {
                                                                              // 수정: 오타 없는 토글 함수 사용
                                                                              toggleSubMenuFixed(subitem.label, item.label);
                                                                              updateBreadcrumbs(subitem.label, [item.label]);
                                                                          }}
                                                                          className={`nav-link rounded-md ${
                                                                              subSubmenuOpen[`${item.label}/${subitem.label}`] && isSubMenuActive(subitem)
                                                                                  ? '!bg-blue-light font-semibold text-blue-300'
                                                                                  : 'hover:!bg-gray-50/50 hover:!text-white'
                                                                          }`}
                                                                      >
                                                                          <span
                                                                              className={`${
                                                                                  subSubmenuOpen[`${item.label}/${subitem.label}`] && isSubMenuActive(subitem) ? 'text-blue-300' : 'text-white'
                                                                              }`}
                                                                          >
                                                                              {subitem.label}
                                                                          </span>
                                                                          <IconCaretDown
                                                                              className={`ml-2 h-3.5 w-3.5 transition-transform duration-300 ${
                                                                                  subSubmenuOpen[`${item.label}/${subitem.label}`] ? 'rotate-180' : '-rotate-90'
                                                                              }`}
                                                                          />
                                                                      </button>

                                                                      <AnimateHeight duration={300} height={subSubmenuOpen[`${item.label}/${subitem.label}`] ? 'auto' : 0}>
                                                                          <ul className="mt-1 flex flex-col gap-1 border-l border-gray-300 pl-4 dark:border-gray-700">
                                                                              {subitem.subSubmenu?.map((subsubitem: any, subsubIndex: number) => (
                                                                                  <li key={subsubIndex}>
                                                                                      {hasUrl(subsubitem.href) ? (
                                                                                          <SafeLink
                                                                                              href={subsubitem.href}
                                                                                              onClick={() => updateBreadcrumbs(subsubitem.label, [item.label, subitem.label])}
                                                                                              className={`nav-link rounded-md ${
                                                                                                  pathName === subsubitem.href || isSubSubmenuActive(subsubitem)
                                                                                                      ? '!bg-blue-light font-semibold text-blue-300'
                                                                                                      : 'hover:!bg-gray-50/50 hover:!text-white'
                                                                                              }`}
                                                                                          >
                                                                                              {subsubitem.label}
                                                                                          </SafeLink>
                                                                                      ) : (
                                                                                          <>
                                                                                              <button
                                                                                                  type="button"
                                                                                                  onClick={() => {
                                                                                                      toggleSub2Menu(subsubitem.label, item.label);
                                                                                                      updateBreadcrumbs(subsubitem.label, [item.label, subitem.label]);
                                                                                                  }}
                                                                                                  className={`nav-link group flex w-full items-center rounded-md ${
                                                                                                      sub2SubmenuOpen[`${item.label}/${subsubitem.label}`] && isSubSubmenuActive(subsubitem)
                                                                                                          ? '!bg-blue-light font-semibold text-blue-300'
                                                                                                          : 'text-white hover:!bg-gray-50/50'
                                                                                                  }`}
                                                                                              >
                                                                                                  <span
                                                                                                      className={`${
                                                                                                          sub2SubmenuOpen[`${item.label}/${subsubitem.label}`] && isSubSubmenuActive(subsubitem)
                                                                                                              ? 'text-blue-300'
                                                                                                              : 'text-white'
                                                                                                      }`}
                                                                                                  >
                                                                                                      {subsubitem.label}
                                                                                                  </span>
                                                                                                  <IconCaretDown
                                                                                                      className={`ml-2 h-3.5 w-3.5 transition-transform duration-300 ${
                                                                                                          sub2SubmenuOpen[`${item.label}/${subsubitem.label}`] ? 'rotate-180' : '-rotate-90'
                                                                                                      }`}
                                                                                                  />
                                                                                              </button>

                                                                                              {/* depth4 컨테이너 */}
                                                                                              <AnimateHeight duration={300} height={sub2SubmenuOpen[`${item.label}/${subsubitem.label}`] ? 'auto' : 0}>
                                                                                                  <ul className="mt-1 flex flex-col gap-1 border-l border-gray-300 pl-4 dark:border-gray-700">
                                                                                                      {subsubitem.sub2Submenu?.map((sub2item: any, sub2Index: number) => (
                                                                                                          <li key={sub2Index}>
                                                                                                              {sub2item.sub3Submenu ? (
                                                                                                                  <>
                                                                                                                      {/* depth4 토글 */}
                                                                                                                      <button
                                                                                                                          type="button"
                                                                                                                          onClick={() => {
                                                                                                                              toggleSub3Menu(sub2item.label, item.label);
                                                                                                                              updateBreadcrumbs(sub2item.label, [
                                                                                                                                  item.label,
                                                                                                                                  subitem.label,
                                                                                                                                  subsubitem.label,
                                                                                                                              ]);
                                                                                                                          }}
                                                                                                                          className={`nav-link rounded-md ${
                                                                                                                              sub3SubmenuOpen[`${item.label}/${sub2item.label}`] &&
                                                                                                                              isSub2MenuActive(sub2item)
                                                                                                                                  ? '!bg-blue-light font-semibold text-blue-300'
                                                                                                                                  : 'hover:!bg-gray-50/50 hover:!text-white'
                                                                                                                          }`}
                                                                                                                      >
                                                                                                                          <span
                                                                                                                              className={`${
                                                                                                                                  sub3SubmenuOpen[`${item.label}/${sub2item.label}`] &&
                                                                                                                                  isSub2MenuActive(sub2item)
                                                                                                                                      ? 'text-blue-300'
                                                                                                                                      : 'text-white'
                                                                                                                              }`}
                                                                                                                          >
                                                                                                                              {sub2item.label}
                                                                                                                          </span>
                                                                                                                          <IconCaretDown
                                                                                                                              className={`ml-2 h-3.5 w-3.5 transition-transform duration-300 ${
                                                                                                                                  sub3SubmenuOpen[`${item.label}/${sub2item.label}`]
                                                                                                                                      ? 'rotate-180'
                                                                                                                                      : '-rotate-90'
                                                                                                                              }`}
                                                                                                                          />
                                                                                                                      </button>

                                                                                                                      <AnimateHeight
                                                                                                                          duration={300}
                                                                                                                          height={sub3SubmenuOpen[`${item.label}/${sub2item.label}`] ? 'auto' : 0}
                                                                                                                      >
                                                                                                                          <ul className="border-l border-white/20 pl-4 ">
                                                                                                                              {sub2item.sub3Submenu?.map((sub3item: any, sub3Index: number) => (
                                                                                                                                  <li key={sub3Index}>
                                                                                                                                      <SafeLink
                                                                                                                                          href={sub3item.href}
                                                                                                                                          onClick={() =>
                                                                                                                                              updateBreadcrumbs(sub3item.label, [
                                                                                                                                                  item.label,
                                                                                                                                                  subitem.label,
                                                                                                                                                  subsubitem.label,
                                                                                                                                                  sub2item.label,
                                                                                                                                              ])
                                                                                                                                          }
                                                                                                                                          className={`nav-link ${
                                                                                                                                              hasUrl(sub3item.href)
                                                                                                                                                  ? pathName === sub3item.href
                                                                                                                                                      ? '!bg-blue-light font-semibold text-blue-300 dark:!bg-gray-900'
                                                                                                                                                      : 'text-white hover:!bg-gray-50/50'
                                                                                                                                                  : 'text-white'
                                                                                                                                          }`}
                                                                                                                                      >
                                                                                                                                          {sub3item.label}
                                                                                                                                      </SafeLink>
                                                                                                                                  </li>
                                                                                                                              ))}
                                                                                                                          </ul>
                                                                                                                      </AnimateHeight>
                                                                                                                  </>
                                                                                                              ) : (
                                                                                                                  <SafeLink
                                                                                                                      href={sub2item.href}
                                                                                                                      onClick={() =>
                                                                                                                          updateBreadcrumbs(sub2item.label, [
                                                                                                                              item.label,
                                                                                                                              subitem.label,
                                                                                                                              subsubitem.label,
                                                                                                                          ])
                                                                                                                      }
                                                                                                                      className={`nav-link rounded-md ${
                                                                                                                          hasUrl(sub2item.href)
                                                                                                                              ? pathName === sub2item.href
                                                                                                                                  ? '!bg-blue-light font-semibold text-blue-300 dark:!bg-gray-900'
                                                                                                                                  : 'text-white hover:!bg-gray-50/50 hover:!text-white'
                                                                                                                              : 'text-white'
                                                                                                                      }`}
                                                                                                                  >
                                                                                                                      {sub2item.label}
                                                                                                                  </SafeLink>
                                                                                                              )}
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
                                                                  </>
                                                              )}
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
