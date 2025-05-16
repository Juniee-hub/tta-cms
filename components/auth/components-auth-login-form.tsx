'use client';
import IconLockDots from '@/components/icon/icon-lock-dots';
import IconMail from '@/components/icon/icon-mail';
import { useToast } from '@/hooks/use-toast';
import { useApiAuth } from '@/services/auth';
import { encryptWithRSA } from '@/utils/encryption';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { setCookie } from 'nookies';
import { useState, useEffect } from 'react';

const ComponentsAuthLoginForm = () => {
    const router = useRouter();
    const { toast } = useToast();
    const { postLogin } = useApiAuth();
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [loginError, setLoginError] = useState<string>('');
    const [isCapsLockOn, setIsCapsLockOn] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCredentials((prevState) => ({ ...prevState, [name]: value }));
    };

    const resetSidebarState = () => {
        localStorage.removeItem('sidebarSubmenuOpen');
        localStorage.removeItem('sidebarSubSubmenuOpen');
        localStorage.removeItem('sidebarSub2SubmenuOpen');
        localStorage.removeItem('sidebarSub3SubmenuOpen');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const response = await postLogin({ loginId: await encryptWithRSA(credentials.username), password: await encryptWithRSA(credentials.password) });
        resetSidebarState();
        if (response.isSuccess === 'Y') {
            setLoginError('');
            setCookie(null, 'cms_token', response.token, {
                maxAge: 60 * 60 * 24, // 1 day in seconds
                path: '/', // Available throughout the app
            });
            setCookie(null, 'loginTime', new Date().toISOString(), {
                maxAge: 60 * 60 * 24, // 1 day in seconds
                path: '/', // Available throughout the app
            });
            localStorage.setItem('user', JSON.stringify({ username: credentials.username }));
            router.push('/');
            toast({
                title: 'Login Success',
            });
            // window.location.reload();
        } else {
            setLoginError(response.message);
            toast({
                title: 'Login failed.',
                variant: 'destructive',
            });
        }
    };

    const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.nativeEvent instanceof KeyboardEvent) {
            setIsCapsLockOn(e.nativeEvent.getModifierState('CapsLock'));
        }
    };

    useEffect(() => {
        const handleCapsLockWarning = (e: KeyboardEvent) => {
            if (e instanceof KeyboardEvent) {
                setIsCapsLockOn(e.getModifierState('CapsLock'));
            }
        };

        window.addEventListener('keyup', handleCapsLockWarning);
        return () => {
            window.removeEventListener('keyup', handleCapsLockWarning);
        };
    }, []);

    return (
        <form className="space-y-5 dark:text-white" onSubmit={handleSubmit}>
            <div className="grid gap-1">
                <label htmlFor="username">아이디</label>
                <div className="relative text-white-dark">
                    <input
                        id="username"
                        name="username"
                        type="text"
                        placeholder="아이디를 입력해주세요."
                        value={credentials.username}
                        onChange={handleChange}
                        onKeyUp={handleKeyUp}
                        className="form-input ps-10 placeholder:text-white-dark"
                    />
                    <span className="absolute start-4 top-1/2 -translate-y-1/2">
                        <IconMail fill={true} />
                    </span>
                </div>
            </div>
            <div className="grid gap-1">
                <label htmlFor="Password">비밀번호</label>
                <div className="relative text-white-dark">
                    <input
                        id="Password"
                        name="password"
                        value={credentials.password}
                        onChange={handleChange}
                        onKeyUp={handleKeyUp}
                        type="password"
                        placeholder="비밀번호를 입력해주세요."
                        className="form-input ps-10 placeholder:text-white-dark"
                    />
                    <span className="absolute start-4 top-1/2 -translate-y-1/2">
                        <IconLockDots fill={true} />
                    </span>
                </div>
            </div>
            {isCapsLockOn && <p className="text-red-600 text-center">Caps Lock이 켜져 있습니다.</p>}
            {loginError && <p className="mb-0 mt-0 text-center text-red-600">{loginError}</p>}
            <button type="submit" className="btn btn-gradient !mt-6 w-full border-0 text-body-sm uppercase shadow-[0_10px_20px_-10px_rgba(67,97,238,0.44)] md:text-body-md">
                로그인
            </button>
            {/* <div className="text-center">
                <p className="inline-flex gap-2">
                    비밀번호를 잊으셨나요?
                    <Link href="/auth/reset-password" className="text-red-600 hover:underline">
                        비밀번호 초기화
                    </Link>
                </p>
            </div> */}
        </form>
    );
};

export default ComponentsAuthLoginForm;
