import { Metadata } from 'next';
import React from 'react';
import { getServerSession } from 'next-auth/next';
import { redirect } from 'next/navigation';
import ComponentsDashboardSales from '@/components/dashboard/components-dashboard-sales';
import { authOptions } from '../api/auth/[...nextauth]/route';

export const metadata: Metadata = {
    title: 'Sales Admin',
};

const SalesPage = async () => {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect('/auth/login'); // Redirect to login if no session
    }

    return <ComponentsDashboardSales />;
};

export default SalesPage;
