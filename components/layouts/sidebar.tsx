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
import { useApiPortals } from '@/services/portals';
import { setUpdateStatus } from '@/store/menuSlice';

type BreadProp = {
    setBreadcrumbs: (newBreadcrumbs: string[]) => void;
    setActiveMenuName: (currentLabel: string) => void;
};
interface Menu {
    cmsMenuId: number;
    cmsMenuNmKr: string;
    activeFlag: string;
    displayOrder: number;
    upMenuId: number | null;
    subMenus: Menu[];
}

const Sidebar = ({ setBreadcrumbs, setActiveMenuName }: BreadProp) => {
    const updateStatus = useSelector((state: IRootState) => state.menu.updateStatus);
    const { postGetMenuAuths } = useApiPortals();
    const dispatch = useDispatch();
    const pathName = usePathname();
    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const semidark = themeConfig.semidark;
    const [submenuOpen, setSubmenuOpen] = useState<{ [key: string]: boolean }>({});
    const [subSubmenuOpen, setSubSubmenuOpen] = useState<{ [key: string]: boolean }>({});
    const [sub2SubmenuOpen, setSub2SubmenuOpen] = useState<{ [key: string]: boolean }>({});
    const [sub3SubmenuOpen, setSub3SubmenuOpen] = useState<{ [key: string]: boolean }>({});
    const [activePath, setActivePath] = useState<string | null>(null);
    const updateBreadcrumbs = (currentLabel: string, parentLabels: string[] = []) => {
        setBreadcrumbs([...parentLabels, currentLabel]);
        setActiveMenuName(currentLabel);
    };
    const [filteredMenuData, setFilteredMenuData] = useState<any[]>([]);
    console.log(filteredMenuData);

    const fetchMenuData = async () => {
        try {
            const response = await postGetMenuAuths({});
            const activeMenus = (Array.isArray(response) ? response : [])?.filter((menu: Menu) => menu.activeFlag === 'Y') || [];

            const filterByResponse = (menuArray: any[], activeMenuList: Menu[]) => {
                return menuArray.reduce((acc: any[], current: any) => {
                    const foundMenu = activeMenuList.find((menu: Menu) => menu.cmsMenuNmKr === current.label);

                    if (foundMenu) {
                        const newMenu = { ...current };

                        if (current.submenu) {
                            newMenu.submenu = filterByResponse(current.submenu, foundMenu.subMenus);
                        }
                        if (current.subSubmenu) {
                            newMenu.subSubmenu = filterByResponse(current.subSubmenu, foundMenu.subMenus);
                        }
                        if (current.sub2Submenu) {
                            newMenu.sub2Submenu = filterByResponse(current.sub2Submenu, foundMenu.subMenus);
                        }
                        acc.push(newMenu);
                    }
                    return acc;
                }, []);
            };

            const filteredData = filterByResponse(menuData, activeMenus);
            setFilteredMenuData(filteredData);
        } catch (error) {
            console.error('Error fetching menu data:', error);
        }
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
                if (item.href === pathName) {
                    setSubmenuOpen((prev) => ({ ...prev, [item.label]: true }));
                    updateBreadcrumbs(item.label, parentLabels);
                    return true;
                }

                if (item.submenu) {
                    const found = findActiveMenu(item.submenu, [...parentLabels, item.label]);
                    if (found) {
                        setSubmenuOpen((prev) => ({ ...prev, [item.label]: true }));
                        return true;
                    }
                }

                if (item.subSubmenu) {
                    const found = findActiveMenu(item.subSubmenu, [...parentLabels, item.label]);
                    if (found) {
                        setSubSubmenuOpen((prev) => ({ ...prev, [item.label]: true }));
                        return true;
                    }
                }

                if (item.sub2Submenu) {
                    const found = findActiveMenu(item.sub2Submenu, [...parentLabels, item.label]);
                    if (found) {
                        setSub2SubmenuOpen((prev) => ({ ...prev, [item.label]: true }));
                        return true;
                    }
                }

                if (item.sub3Submenu) {
                    const found = findActiveMenu(item.sub3Submenu, [...parentLabels, item.label]);
                    if (found) {
                        setSub3SubmenuOpen((prev) => ({ ...prev, [item.label]: true }));
                        return true;
                    }
                }
            }
            return false;
        };

        findActiveMenu(filteredMenuData);
    }, [pathName, filteredMenuData]);

    const isMenuActive = (item: any): boolean => {
        if (item.href === pathName) return true;
        if (item.subSubmenu) {
            return item.subSubmenu.some((subitem: any) => subitem.href === pathName);
        }
        if (item.submenu) {
            return item.submenu.some((subitem: any) => {
                if (subitem.subSubmenu) {
                    return subitem.subSubmenu.some((subsubitem: any) => {
                        if (subsubitem.href === pathName) return true;
                        if (subsubitem.sub2Submenu) {
                            return subsubitem.sub2Submenu.some((sub2item: any) => sub2item.href === pathName);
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
                if (subsubitem.href === pathName) return true;
                if (subsubitem.sub2Submenu) {
                    return subsubitem.sub2Submenu.some((sub2item: any) => sub2item.href === pathName);
                }
                return false;
            });
        }
        return false;
    };

    const isSubSubmenuActive = (subsubitem: any): boolean => {
        if (subsubitem.href === pathName) return true;
        if (subsubitem.sub2Submenu) {
            return subsubitem.sub2Submenu.some((sub2item: any) => sub2item.href === pathName);
        }
        return false;
    };

    const isSub2MenuActive = (sub2item: any): boolean => {
        if (sub2item.href === pathName) return true;
        if (sub2item.sub3Submenu) {
            return sub2item.sub3Submenu.some((sub3item: any) => sub3item.href === pathName);
        }
        return false;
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

    const toggleSub2Menu = (menu: string) => {
        setSub2SubmenuOpen((prev) => ({
            ...prev,
            [menu]: !prev[menu],
        }));
    };

    const toggleSub3Menu = (menu: string) => {
        setSub3SubmenuOpen((prev) => ({
            ...prev,
            [menu]: !prev[menu],
        }));
    };

    return (
        <div className={semidark ? 'dark' : ''}>
            <nav className="sidebar fixed bottom-0 top-0 z-50 w-[260px] bg-blue-900 shadow-lg transition-all duration-300 dark:bg-black">
                <div className="flex items-center justify-between p-4">
                    <Link href="/" className="main-logo flex items-center">
                        <img src="/assets/logo.svg.svg" alt="logo" className="w-full" />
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
                                                toggleMenu(item.label);
                                                updateBreadcrumbs(item.label);
                                            }}
                                            className={`nav-link group flex w-full items-center justify-between ${
                                                submenuOpen[item.label] && isMenuActive(item) ? '!bg-blue-light font-semibold text-blue-300' : 'text-white hover:!bg-[#1C589C]'
                                            }`}
                                        >
                                            <span className={`${submenuOpen[item.label] && isMenuActive(item) ? 'text-blue-300' : 'text-white'}`}>{item.label}</span>
                                            <IconCaretDown className={`h-4 w-4 transition-transform duration-300 ${submenuOpen[item.label] ? 'rotate-180' : '-rotate-90'}`} />
                                        </button>
                                        <AnimateHeight duration={300} height={submenuOpen[item.label] ? 'auto' : 0}>
                                            <ul className="sub-menu border-l border-white/20 pl-4 text-white/80 dark:border-gray-700 dark:text-gray-300 ">
                                                {item.subSubmenu
                                                    ? item.subSubmenu.map((subitem, subIndex) => (
                                                          <li key={subIndex}>
                                                              <Link
                                                                  href={subitem.href || '/'}
                                                                  onClick={() => updateBreadcrumbs(subitem.label, [item.label])}
                                                                  className={`nav-link rounded-md 
                                                                    ${
                                                                        pathName === subitem.href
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
                                                              <button
                                                                  type="button"
                                                                  onClick={() => {
                                                                      toggleSubMenu(subitem.label);
                                                                      updateBreadcrumbs(subitem.label, [item.label]);
                                                                  }}
                                                                  //   className={`nav-link group flex w-full items-center justify-between rounded-md ${
                                                                  //       subSubmenuOpen[subitem.label] && isSubMenuActive(subitem)
                                                                  //           ? '!bg-blue-light font-semibold text-blue-300'
                                                                  //           : 'text-white hover:!bg-gray-50/50'
                                                                  //   }`}
                                                                  className={`nav-link rounded-md ${
                                                                      subSubmenuOpen[subitem.label] && isSubMenuActive(subitem)
                                                                          ? '!bg-blue-light font-semibold text-blue-300'
                                                                          : 'hover:!bg-gray-50/50 hover:!text-white'
                                                                  }`}
                                                              >
                                                                  <span className={`${subSubmenuOpen[subitem.label] && isSubMenuActive(subitem) ? 'text-blue-300' : 'text-white'}`}>
                                                                      {subitem.label}
                                                                  </span>
                                                                  <IconCaretDown
                                                                      className={`ml-2 h-3.5 w-3.5 transition-transform duration-300 ${subSubmenuOpen[subitem.label] ? 'rotate-180' : '-rotate-90'}`}
                                                                  />
                                                              </button>

                                                              <AnimateHeight duration={300} height={subSubmenuOpen[subitem.label] ? 'auto' : 0}>
                                                                  <ul className="mt-1 flex flex-col gap-1 border-l border-gray-300 pl-4 dark:border-gray-700">
                                                                      {subitem.subSubmenu?.map((subsubitem, subsubIndex) => (
                                                                          <li key={subsubIndex}>
                                                                              {subsubitem.href ? (
                                                                                  <Link
                                                                                      href={subsubitem.href}
                                                                                      onClick={() => updateBreadcrumbs(subsubitem.label, [item.label, subitem.label])}
                                                                                      className={`nav-link rounded-md ${
                                                                                          pathName === subsubitem.href && isSubSubmenuActive(subsubitem)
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
                                                                                              toggleSub2Menu(subsubitem.label);
                                                                                              updateBreadcrumbs(subsubitem.label, [item.label, subitem.label]);
                                                                                          }}
                                                                                          className={`nav-link group flex w-full items-center rounded-md ${
                                                                                              sub2SubmenuOpen[subsubitem.label] && isSubSubmenuActive(subsubitem)
                                                                                                  ? '!bg-blue-light font-semibold text-blue-300'
                                                                                                  : 'text-white hover:!bg-gray-50/50'
                                                                                          }`}
                                                                                      >
                                                                                          <span
                                                                                              className={`${
                                                                                                  sub2SubmenuOpen[subsubitem.label] && isSubSubmenuActive(subsubitem) ? 'text-blue-300' : 'text-white'
                                                                                              }`}
                                                                                          >
                                                                                              {subsubitem.label}
                                                                                          </span>
                                                                                          <IconCaretDown
                                                                                              className={`ml-2 h-3.5 w-3.5 transition-transform duration-300 ${
                                                                                                  sub2SubmenuOpen[subsubitem.label] ? 'rotate-180' : '-rotate-90'
                                                                                              }`}
                                                                                          />
                                                                                      </button>
                                                                                      <AnimateHeight duration={300} height={sub2SubmenuOpen[subsubitem.label] ? 'auto' : 0}>
                                                                                          <ul className="mt-1 flex flex-col gap-1 border-l border-gray-300 pl-4 dark:border-gray-700 !bg-[#ffffff]/10">
                                                                                              {subsubitem.sub2Submenu?.map((sub2item, sub2Index) => (
                                                                                                  <li key={sub2Index}>
                                                                                                      {sub2item.sub3Submenu ? (
                                                                                                          <>
                                                                                                              <button
                                                                                                                  type="button"
                                                                                                                  onClick={() => {
                                                                                                                      toggleSub3Menu(sub2item.label);
                                                                                                                      updateBreadcrumbs(sub2item.label, [item.label, subitem.label, subsubitem.label]);
                                                                                                                  }}
                                                                                                                  className={`nav-link group flex w-full items-center justify-between ${
                                                                                                                      sub3SubmenuOpen[sub2item.label] && isSub2MenuActive(sub2item)
                                                                                                                          ? '!bg-blue-light font-semibold text-blue-300'
                                                                                                                          : 'text-white hover:!bg-gray-50/50'
                                                                                                                  }`}
                                                                                                              >
                                                                                                                  <span
                                                                                                                      className={`${
                                                                                                                          sub3SubmenuOpen[sub2item.label] && isSub2MenuActive(sub2item)
                                                                                                                              ? 'text-blue-300'
                                                                                                                              : 'text-white'
                                                                                                                      }`}
                                                                                                                  >
                                                                                                                      {sub2item.label}
                                                                                                                  </span>
                                                                                                                  <IconCaretDown
                                                                                                                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                                                                                                                          sub3SubmenuOpen[sub2item.label] ? 'rotate-180' : '-rotate-90'
                                                                                                                      }`}
                                                                                                                  />
                                                                                                              </button>
                                                                                                              <AnimateHeight duration={300} height={sub3SubmenuOpen[sub2item.label] ? 'auto' : 0}>
                                                                                                                  <ul className="border-l border-white/20 pl-4 ">
                                                                                                                      {sub2item.sub3Submenu?.map((sub3item, sub3Index) => (
                                                                                                                          <li key={sub3Index}>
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
                                                                                                                          </li>
                                                                                                                      ))}
                                                                                                                  </ul>
                                                                                                              </AnimateHeight>
                                                                                                          </>
                                                                                                      ) : (
                                                                                                          <Link
                                                                                                              href={sub2item.href}
                                                                                                              onClick={() =>
                                                                                                                  updateBreadcrumbs(sub2item.label, [item.label, subitem.label, subsubitem.label])
                                                                                                              }
                                                                                                              className={`nav-link rounded-md ${
                                                                                                                  pathName === sub2item.href
                                                                                                                      ? '!bg-blue-light font-semibold text-blue-300'
                                                                                                                      : 'text-white hover:!bg-gray-50/50'
                                                                                                              }`}
                                                                                                          >
                                                                                                              123{sub2item.label}
                                                                                                          </Link>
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
