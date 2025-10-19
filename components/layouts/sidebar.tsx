'use client';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { setUpdateStatus } from '@/store/menuSlice';
import { toggleSidebar } from '@/store/themeConfigSlice';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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

// localStorage 관련 상수 추가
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

            console.log('response', response);

            // 임시 menuId가 122인 항목 제거
            const filteredData = response.filter((menu) => menu.menuId !== 122);
            const menuData = filteredData;
            const hierarchicalMenu = buildTree(menuData);

            console.log('response', hierarchicalMenu);

            // 메뉴 데이터를 사이드바 형식으로 변환
            const formattedMenu = hierarchicalMenu.map((menu) => formatMenuForSidebar(menu));
            setFilteredMenuData(formattedMenu);
        } catch (error) {
            console.log('Error fetching menu data:', error);
        }
    };

    const buildTree = (data) => {
        const menuDict = {};
        const tree = {};

        // 첫 번째 패스: 모든 메뉴 항목을 사전에 추가
        data.forEach((menu) => {
            menuDict[menu.menuId] = {
                ...menu,
                children: [],
                label: menu.menuName || menu.label,
                href: menu.menuUrl,
            };
        });

        // 두 번째 패스: 부모-자식 관계 구성
        data.forEach((menu) => {
            if (menu.upMenuId in menuDict) {
                menuDict[menu.upMenuId].children.push(menuDict[menu.menuId]);
            } else {
                tree[menu.upMenuId] = tree[menu.upMenuId] || [];
                tree[menu.upMenuId].push(menuDict[menu.menuId]);
            }
        });
        // console.log('tree', tree);

        // displayOrder로 정렬된 122 키의 메뉴 반환
        return (tree[122] || []).sort((a, b) => a.displayOrder - b.displayOrder);
    };

    const formatMenuForSidebar = (menu): MenuItem => {
        const formattedMenu: MenuItem = {
            label: menu.label,
            href: menu.href,
        };

        if (menu.children && menu.children.length > 0) {
            const sortedChildren = menu.children.sort((a, b) => a.displayOrder - b.displayOrder);

            // 모든 자식이 href를 가지고 있는지 확인
            const allChildrenHaveUrls = sortedChildren.every((child) => child.href);

            if (allChildrenHaveUrls) {
                // 모든 자식이 href를 가지고 있으면 subSubmenu로 처리
                formattedMenu.subSubmenu = sortedChildren.map((child) => ({
                    label: child.label,
                    href: child.href,
                }));
            } else {
                // 일반적인 submenu 처리
                formattedMenu.submenu = sortedChildren.map((child) => {
                    const subMenu: MenuItem = {
                        label: child.label,
                        href: child.href,
                    };

                    if (child.children && child.children.length > 0) {
                        const sortedSubChildren = child.children.sort((a, b) => a.displayOrder - b.displayOrder);

                        subMenu.subSubmenu = sortedSubChildren.map((subChild) => {
                            const subSubMenu: MenuItem = {
                                label: subChild.label,
                                href: subChild.href,
                            };

                            // 3뎁스 메뉴의 자식들(4뎁스) 처리
                            if (subChild.children && subChild.children.length > 0) {
                                const sortedSub2Children = subChild.children.sort((a, b) => a.displayOrder - b.displayOrder);

                                subSubMenu.sub2Submenu = sortedSub2Children.map((sub2Child) => {
                                    const sub2Menu: MenuItem = {
                                        label: sub2Child.label,
                                        href: sub2Child.href,
                                    };

                                    // 4뎁스 메뉴의 자식들(5뎁스) 처리
                                    if (sub2Child.children && sub2Child.children.length > 0) {
                                        const sortedSub3Children = sub2Child.children.sort((a, b) => a.displayOrder - b.displayOrder);

                                        sub2Menu.sub3Submenu = sortedSub3Children.map((sub3Child) => ({
                                            label: sub3Child.label,
                                            href: sub3Child.href,
                                        }));
                                    }

                                    return sub2Menu;
                                });
                            }

                            return subSubMenu;
                        });
                    }

                    return subMenu;
                });
            }
        }

        // href가 있고 하위 메뉴가 없는 경우 submenu 속성 제거
        if (formattedMenu.href && (!formattedMenu.submenu || formattedMenu.submenu.length === 0)) {
            delete formattedMenu.submenu;
        }

        return formattedMenu;
    };

    useEffect(() => {
        fetchMenuData();
    }, []);

    useEffect(() => {
        //reload when menu manager update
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
        // 활용맵 특수 처리: /apps/utilization-map/로 시작하는 URL이면 /apps/utilization-map 메뉴를 활성화
        if (activePaths.has(item.href) && pathName.startsWith(item.href + '/')) {
            return true;
        }

        if (item.href === pathName) return true;
        if (item.subSubmenu) {
            return item.subSubmenu.some((subitem: any) => {
                // 서브메뉴 항목도 동일하게 경로 시작 부분으로 비교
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
                        // 하위 메뉴도 경로 시작 부분으로 비교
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
                // 경로 시작 부분으로 비교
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

    // 상태 변경 함수 수정 - localStorage에 저장 추가
    const toggleMenu = (menu: string, parentPath: string = '') => {
        const menuKey = parentPath ? `${parentPath}/${menu}` : menu;
        setSubmenuOpen((prev) => {
            const newState = {
                ...prev,
                [menuKey]: !prev[menuKey],
            };
            localStorage.setItem(SUBMENU_STORAGE_KEY, JSON.stringify(newState));
            return newState;
        });
    };

    const toggleSubMenu = (menu: string, parentPath: string = '') => {
        const menuKey = parentPath ? `${parentPath}/${menu}` : menu;
        setSubSubmenuOpen((prev) => {
            const newState = {
                ...prev,
                [menuKey]: !prev[menuKey],
            };
            localStorage.setItem(SUBSUBMENU_STORAGE_KEY, JSON.stringify(newState));
            return newState;
        });
    };

    const toggleSub2Menu = (menu: string, parentPath: string = '') => {
        const menuKey = parentPath ? `${parentPath}/${menu}` : menu;
        setSub2SubmenuOpen((prev) => {
            const newState = {
                ...prev,
                [menuKey]: !prev[menuKey],
            };
            localStorage.setItem(SUB2MENU_STORAGE_KEY, JSON.stringify(newState));
            return newState;
        });
    };

    const toggleSub3Menu = (menu: string, parentPath: string = '') => {
        const menuKey = parentPath ? `${parentPath}/${menu}` : menu;
        setSub3SubmenuOpen((prev) => {
            const newState = {
                ...prev,
                [menuKey]: !prev[menuKey],
            };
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
        // 로그인 이벤트를 감지하여 상태 초기화
        const handleLogin = () => {
            resetSidebarState();
        };

        // 예시: 로그인 이벤트 리스너 추가
        window.addEventListener('login', handleLogin);

        // 컴포넌트 언마운트 시 이벤트 리스너 제거
        return () => {
            window.removeEventListener('login', handleLogin);
        };
    }, []);

    return (
        <div className={`semidark ? 'dark' : '', z-10000`}>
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
                                    <Link
                                        href={item.href}
                                        target={item.label === 'ICT 자문시스템' ? '_blank' : '_self'}
                                        rel={item.label === 'ICT 자문시스템' ? 'noopener noreferrer' : ''}
                                        onClick={() => updateBreadcrumbs(item.label)}
                                        className={`nav-link flex items-center space-x-3 hover:!bg-gray-50/50 ${
                                            pathName === item.href ? '!bg-blue-light font-semibold text-blue-300 dark:!bg-gray-800' : ''
                                        }`}
                                    >
                                        <span className={`${submenuOpen[item.label] && isMenuActive(item) ? '!bg-blue-light font-semibold text-blue-300 dark:!bg-gray-800' : ''}text-white`}>
                                            {item.label}
                                        </span>
                                    </Link>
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
                                                    ? item.subSubmenu.map((subitem, subIndex) => (
                                                          <li key={subIndex}>
                                                              <Link
                                                                  href={subitem.href || '/'}
                                                                  onClick={() => updateBreadcrumbs(subitem.label, [item.label])}
                                                                  className={`nav-link rounded-md
                                                                    ${
                                                                        pathName === subitem.href || isMenuActive(subitem)
                                                                            ? '!bg-blue-light font-semibold text-blue-300 dark:!bg-gray-900'
                                                                            : 'hover:!bg-gray-50/50 hover:!text-white'
                                                                    }
                                                                `}
                                                              >
                                                                  {subitem.label}
                                                              </Link>
                                                          </li>
                                                      ))
                                                    : item.submenu?.map((subitem, subIndex) => (
                                                          <li key={subIndex}>
                                                              {subitem.href ? (
                                                                  <Link
                                                                      href={subitem.href || '/'}
                                                                      onClick={() => updateBreadcrumbs(subitem.label, [item.label])}
                                                                      className={`nav-link rounded-md
                  ${pathName === subitem.href || isMenuActive(subitem) ? '!bg-blue-light font-semibold text-blue-300 dark:!bg-gray-900' : 'hover:!bg-gray-50/50 hover:!text-white'}
              `}
                                                                  >
                                                                      {subitem.label}
                                                                  </Link>
                                                              ) : (
                                                                  <>
                                                                      <button
                                                                          type="button"
                                                                          onClick={() => {
                                                                              toggleSubMenu(subitem.label, item.label);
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
                                                                              {subitem.subSubmenu?.map((subsubitem, subsubIndex) => (
                                                                                  <li key={subsubIndex}>
                                                                                      {subsubitem.href ? (
                                                                                          <Link
                                                                                              href={subsubitem.href}
                                                                                              onClick={() => updateBreadcrumbs(subsubitem.label, [item.label, subitem.label])}
                                                                                              className={`nav-link rounded-md ${
                                                                                                  pathName === subsubitem.href || isSubSubmenuActive(subsubitem)
                                                                                                      ? '!bg-blue-light font-semibold text-blue-300'
                                                                                                      : 'hover:!bg-gray-50/50 hover:!text-white'
                                                                                              }`}
                                                                                          >
                                                                                              {subsubitem.label}
                                                                                          </Link>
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
                                                                                              <AnimateHeight duration={300} height={sub2SubmenuOpen[`${item.label}/${subsubitem.label}`] ? 'auto' : 0}>
                                                                                                  <ul className="mt-1 flex flex-col gap-1 border-l border-gray-300 !bg-[#ffffff]/10 pl-4 dark:border-gray-700">
                                                                                                      {subsubitem.sub2Submenu?.map((sub2item, sub2Index) => (
                                                                                                          <li key={sub2Index}>
                                                                                                              {sub2item.sub3Submenu ? (
                                                                                                                  <>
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
                                                                                                                          className={`nav-link group flex w-full items-center justify-between ${
                                                                                                                              sub3SubmenuOpen[`${item.label}/${sub2item.label}`] &&
                                                                                                                              isSub2MenuActive(sub2item)
                                                                                                                                  ? '!bg-blue-light font-semibold text-blue-300'
                                                                                                                                  : 'text-white hover:!bg-gray-50/50'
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
                                                                                                                              className={`h-3.5 w-3.5 transition-transform duration-300 ${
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
                                                                                                                              {sub2item.sub3Submenu?.map((sub3item, sub3Index) => (
                                                                                                                                  <li key={sub3Index}>
                                                                                                                                      {sub3item.href ? (
                                                                                                                                          <Link
                                                                                                                                              href={sub3item.href}
                                                                                                                                              onClick={() =>
                                                                                                                                                  updateBreadcrumbs(sub3item.label, [
                                                                                                                                                      item.label,
                                                                                                                                                      subitem.label,
                                                                                                                                                      subsubitem.label,
                                                                                                                                                      sub2item.label,
                                                                                                                                                  ])
                                                                                                                                              }
                                                                                                                                              className={`nav-link${
                                                                                                                                                  pathName === sub3item.href
                                                                                                                                                      ? '!bg-blue-light font-semibold text-blue-300 '
                                                                                                                                                      : 'text-white hover:!bg-gray-50/50'
                                                                                                                                              }`}
                                                                                                                                          >
                                                                                                                                              {sub3item.label}
                                                                                                                                          </Link>
                                                                                                                                      ) : (
                                                                                                                                          <button
                                                                                                                                              type="button"
                                                                                                                                              onClick={() =>
                                                                                                                                                  updateBreadcrumbs(sub3item.label, [
                                                                                                                                                      item.label,
                                                                                                                                                      subitem.label,
                                                                                                                                                      subsubitem.label,
                                                                                                                                                      sub2item.label,
                                                                                                                                                  ])
                                                                                                                                              }
                                                                                                                                              className="nav-link text-white hover:!bg-gray-50/50"
                                                                                                                                          >
                                                                                                                                              {sub3item.label}
                                                                                                                                          </button>
                                                                                                                                      )}
                                                                                                                                  </li>
                                                                                                                              ))}
                                                                                                                          </ul>
                                                                                                                      </AnimateHeight>
                                                                                                                  </>
                                                                                                              ) : (
                                                                                                                  <>
                                                                                                                      {sub2item.href ? (
                                                                                                                          <Link
                                                                                                                              href={sub2item.href}
                                                                                                                              onClick={() =>
                                                                                                                                  updateBreadcrumbs(sub2item.label, [
                                                                                                                                      item.label,
                                                                                                                                      subitem.label,
                                                                                                                                      subsubitem.label,
                                                                                                                                  ])
                                                                                                                              }
                                                                                                                              className={`nav-link rounded-md ${
                                                                                                                                  pathName === sub2item.href
                                                                                                                                      ? '!bg-blue-light font-semibold text-blue-300'
                                                                                                                                      : 'text-white hover:!bg-gray-50/50'
                                                                                                                              }`}
                                                                                                                          >
                                                                                                                              {sub2item.label}
                                                                                                                          </Link>
                                                                                                                      ) : (
                                                                                                                          <button
                                                                                                                              type="button"
                                                                                                                              onClick={() =>
                                                                                                                                  updateBreadcrumbs(sub2item.label, [
                                                                                                                                      item.label,
                                                                                                                                      subitem.label,
                                                                                                                                      subsubitem.label,
                                                                                                                                  ])
                                                                                                                              }
                                                                                                                              className="nav-link rounded-md text-white hover:!bg-gray-50/50"
                                                                                                                          >
                                                                                                                              {sub2item.label}
                                                                                                                          </button>
                                                                                                                      )}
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
