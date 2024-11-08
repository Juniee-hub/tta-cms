import { Metadata } from 'next';
import React from 'react';
import { getServerSession } from 'next-auth/next';
import { redirect } from 'next/navigation';
import ComponentsDashboardSales from '@/components/dashboard/components-dashboard-sales';
import { authOptions } from '../api/auth/[...nextauth]/route';
import { useSession } from 'next-auth/react';

export const metadata: Metadata = {
    title: 'Sales Admin',
};

const Sales = async () => {
    const session = await getServerSession(authOptions);
    console.log({ session });

    if (!session) {
        redirect('/auth/login');
    }
    return <ComponentsDashboardSales />;
};

export default Sales;
