'use client';
import App from '@/App';
// import { appWithI18Next } from 'ni18n';
// import { ni18nConfig } from 'ni18n.config.ts';
import Loading from '@/components/layouts/loading';
import store from '@/store';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React, { ReactNode, Suspense } from 'react';
import { Provider } from 'react-redux';

interface IProps {
    children?: ReactNode;
}

const queryClient = new QueryClient();
const ProviderComponent = ({ children }: IProps) => {
    return (
        <QueryClientProvider client={queryClient}>
            <Provider store={store}>
                <Suspense fallback={<Loading />}>
                    <App>{children} </App>
                </Suspense>
            </Provider>
        </QueryClientProvider>
    );
};

export default ProviderComponent;
// todo
// export default appWithI18Next(ProviderComponent, ni18nConfig);
