'use client';
import Dropdown from '@/components/dropdown';
import IconArrowLeft from '@/components/icon/icon-arrow-left';
import IconBellBing from '@/components/icon/icon-bell-bing';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconInfoCircle from '@/components/icon/icon-info-circle';
import IconLaptop from '@/components/icon/icon-laptop';
import IconLogout from '@/components/icon/icon-logout';
import IconMailDot from '@/components/icon/icon-mail-dot';
import IconMenu from '@/components/icon/icon-menu';
import IconMoon from '@/components/icon/icon-moon';
import IconSun from '@/components/icon/icon-sun';
import IconXCircle from '@/components/icon/icon-x-circle';
import IconMenuApps from '@/components/icon/menu/icon-menu-apps';
import IconMenuComponents from '@/components/icon/menu/icon-menu-components';
import IconMenuDashboard from '@/components/icon/menu/icon-menu-dashboard';
import IconMenuDatatables from '@/components/icon/menu/icon-menu-datatables';
import IconMenuElements from '@/components/icon/menu/icon-menu-elements';
import IconMenuForms from '@/components/icon/menu/icon-menu-forms';
import IconMenuMore from '@/components/icon/menu/icon-menu-more';
import IconMenuPages from '@/components/icon/menu/icon-menu-pages';
import { getTranslation } from '@/i18n';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { toggleRTL, toggleSidebar, toggleTheme } from '@/store/themeConfigSlice';
import { UserInfoDetail } from '@/types/portals/types';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { setCookie } from 'nookies';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import IconHome from '../icon/icon-home';

type BreadProp = {
    breadcrumbs: string[];
    activeMenuName: string;
};

const Header = ({ breadcrumbs, activeMenuName }: BreadProp) => {
    const pathname = usePathname();
    const dispatch = useDispatch();
    const router = useRouter();
    const { t, i18n } = getTranslation();
    const [timeSpent, setTimeSpent] = useState(0);
    const loginIdUser = JSON.parse(localStorage.getItem('user') || '{}').username;
    const [user, setUser] = useState<UserInfoDetail>();
    const [loginTime, setLoginTime] = useState<string>('');

    const { postUserInfoDetail,postRefreshToken } = useApiPortals();

    const fetchUserInfo = async () => {
        const response = await postUserInfoDetail({ loginId: loginIdUser });
        setUser(response);
        const loginTimeCookie = document.cookie.split('; ').find(row => row.startsWith('loginTime='));
        if (loginTimeCookie) {
            const loginTimeValue = decodeURIComponent(loginTimeCookie.split('=')[1]);
            const date = new Date(loginTimeValue);
            // const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`;
            const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
            setLoginTime(formattedDate);
        }
    };

    useEffect(() => {
        fetchUserInfo();
    }, [loginIdUser]);

    useEffect(() => {
        if (breadcrumbs.length === 3) {
            setTimeSpent(0);
            localStorage.setItem('timeSpent', '0');
        }
    }, [activeMenuName, breadcrumbs]);

    const refreshToken = async () => {
        try{
            // 토큰이 존재하는 경우에만 refresh token 요청
            const cookies = document.cookie.split('; ').find(row => row.startsWith('cms_token='));
            if (cookies) {
                await postRefreshToken();
            }
        }catch(error){
            console.log('error', error);
        }
    }

    useEffect(() => {
        // 초기 마운트 시 토큰이 있을 때만 refresh
        const cookies = document.cookie.split('; ').find(row => row.startsWith('cms_token='));
        if (cookies) {
            refreshToken();
        }

        let count = 0;
        const interval = setInterval(() => {
            count++;
            setTimeSpent((prevTime) => prevTime + 1);
            if (count % 100 === 0) {
                console.log('refresh token');
                refreshToken();
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;

        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    };

    useEffect(() => {
        const selector = document.querySelector('ul.horizontal-menu a[href="' + window.location.pathname + '"]');
        if (selector) {
            const all: any = document.querySelectorAll('ul.horizontal-menu .nav-link.active');
            for (let i = 0; i < all.length; i++) {
                all[0]?.classList.remove('active');
            }

            let allLinks = document.querySelectorAll('ul.horizontal-menu a.active');
            for (let i = 0; i < allLinks.length; i++) {
                const element = allLinks[i];
                element?.classList.remove('active');
            }
            selector?.classList.add('active');

            const ul: any = selector.closest('ul.sub-menu');
            if (ul) {
                let ele: any = ul.closest('li.menu').querySelectorAll('.nav-link');
                if (ele) {
                    ele = ele[0];
                    setTimeout(() => {
                        ele?.classList.add('active');
                    });
                }
            }
        }
    }, [pathname]);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const themeConfig = useSelector((state: IRootState) => state.themeConfig);
    const setLocale = (flag: string) => {
        if (flag.toLowerCase() === 'ae') {
            dispatch(toggleRTL('rtl'));
        } else {
            dispatch(toggleRTL('ltr'));
        }
        router.refresh();
    };

    function createMarkup(messages: any) {
        return { __html: messages };
    }
    const [messages, setMessages] = useState([
        {
            id: 1,
            image: '<span class="grid place-content-center w-9 h-9 rounded-full bg-success-light dark:bg-success text-success dark:text-success-light"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></span>',
            title: 'Congratulations!',
            message: 'Your OS has been updated.',
            time: '1hr',
        },
        {
            id: 2,
            image: '<span class="grid place-content-center w-9 h-9 rounded-full bg-info-light dark:bg-info text-info dark:text-info-light"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg></span>',
            title: 'Did you know?',
            message: 'You can switch between artboards.',
            time: '2hr',
        },
        {
            id: 3,
            image: '<span class="grid place-content-center w-9 h-9 rounded-full bg-danger-light dark:bg-danger text-danger dark:text-danger-light"> <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></span>',
            title: 'Something went wrong!',
            message: 'Send Reposrt',
            time: '2days',
        },
        {
            id: 4,
            image: '<span class="grid place-content-center w-9 h-9 rounded-full bg-warning-light dark:bg-warning text-warning dark:text-warning-light"><svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">    <circle cx="12" cy="12" r="10"></circle>    <line x1="12" y1="8" x2="12" y2="12"></line>    <line x1="12" y1="16" x2="12.01" y2="16"></line></svg></span>',
            title: 'Warning',
            message: 'Your password strength is low.',
            time: '5days',
        },
    ]);

    const removeMessage = (value: number) => {
        setMessages(messages.filter((user) => user.id !== value));
    };

    const [notifications, setNotifications] = useState([
        {
            id: 1,
            profile: 'user-profile.jpeg',
            message: '<strong class="text-sm mr-1">John Doe</strong>invite you to <strong>Prototyping</strong>',
            time: '45 min ago',
        },
        {
            id: 2,
            profile: 'profile-34.jpeg',
            message: '<strong class="text-sm mr-1">Adam Nolan</strong>mentioned you to <strong>UX Basics</strong>',
            time: '9h Ago',
        },
        {
            id: 3,
            profile: 'profile-16.jpeg',
            message: '<strong class="text-sm mr-1">Anna Morgan</strong>Upload a file',
            time: '9h Ago',
        },
    ]);

    const removeNotification = (value: number) => {
        setNotifications(notifications.filter((user) => user.id !== value));
    };

    const handleSignOut = async () => {
        setCookie(null, 'cms_token', '', {
            maxAge: 0, // Immediately expires the cookie
            path: '/', // Make sure the cookie is deleted across the entire app
        });
        router.push('/auth/login'); // Manually redirect to login after sign-out
    };

    return (
        <header className={`z-40 ${themeConfig.semidark && themeConfig.menu === 'horizontal' ? 'dark' : ''}`}>
            <div className="shadow-sm">
                <div className="relative flex w-full items-center bg-white px-5 py-2.5 dark:bg-black">
                    <div className="horizontal-logo flex items-center justify-between lg:hidden ltr:mr-2 rtl:ml-2">
                        <Link href="/" className="main-logo flex shrink-0 items-center">
                            <img className="inline ltr:-ml-1 rtl:-mr-1" src="/cms/assets/images/logo.svg" alt="logo" />
                        </Link>
                        <button
                            type="button"
                            className="collapse-icon flex flex-none rounded-full bg-white-light/40 p-2 hover:bg-white-light/90 hover:text-primary dark:bg-dark/40 dark:text-[#d0d2d6] dark:hover:bg-dark/60 dark:hover:text-primary lg:hidden ltr:ml-2 rtl:mr-2"
                            onClick={() => dispatch(toggleSidebar())}
                        >
                            <IconMenu className="h-5 w-5" />
                        </button>
                    </div>

                    <div className="flex items-center space-x-1.5 dark:text-[#d0d2d6] sm:flex-1 lg:space-x-2 ltr:ml-auto ltr:sm:ml-0 rtl:mr-auto rtl:space-x-reverse sm:rtl:mr-0">
                        <div className="ml-auto flex items-center gap-2 md:mr-4 md:gap-4">
                            <div className="flex flex-col items-center gap-2 md:flex-row">
                                <p className="text-body-xs md:mr-4 md:text-body-md">
                                    <strong>사용자:</strong> {user?.username}
                                </p>
                                <p className="text-body-xs md:mr-4 md:text-body-md">
                                    <strong>로그인 시간:</strong> {loginTime}
                                </p>
                            </div>
                            <button className="cursor-pointer rounded-full border p-2 text-body-xs md:text-body-md" onClick={handleSignOut}>
                                로그아웃
                            </button>
                        </div>
                    </div>
                </div>
                <div className="flex border bg-white">
                    <div className="flex items-center border-r px-6 py-3 text-body-xs font-medium md:text-body-md">{activeMenuName}</div>
                    <div className="ml-auto flex gap-2 border-l p-2">
                        {/* <Link href="/" className="main-logo flex shrink-0 items-center gap-2">
                            <IconHome /> {' > '}
                        </Link>
                        <div className="breadcrumbs text-sm text-gray-600 dark:text-gray-300">{breadcrumbs.join(' > ')}</div> */}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
