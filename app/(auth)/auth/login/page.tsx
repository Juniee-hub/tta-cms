import ComponentsAuthLoginForm from '@/components/auth/components-auth-login-form';
import LanguageDropdown from '@/components/language-dropdown';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TTA 컨텐츠 관리 시스템',
};

const BoxedSignIn = async () => {
    return (
        <div>
            <div className="absolute inset-0">
                <img src="/cms/assets/images/auth/bg-login2.png" alt="image" className="h-full w-full object-cover" />
            </div>

            <div className="relative flex min-h-screen items-center justify-center bg-cover bg-center bg-no-repeat px-6 py-10 dark:bg-[#060818] sm:px-16">
                <div className="relative w-full max-w-[870px] rounded-md bg-white/70">
                    <div className="relative flex flex-col justify-center rounded-md px-6 py-20 lg:min-h-[400px] backdrop-blur-[12px]">
                        <div className="mx-auto w-full max-w-[640px]">
                            <div className="mb-8">
                                <h1 className="text-3xl font-extrabold uppercase !leading-snug text-[#036398] md:text-4xl flex justify-center">
                                    표준화 포털 서비스 통합 관리자 로그인
                                </h1>
                            </div>
                            <ComponentsAuthLoginForm />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BoxedSignIn;
