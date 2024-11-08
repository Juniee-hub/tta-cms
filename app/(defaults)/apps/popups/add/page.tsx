import ComponentsAppsInvoiceAdd from '@/components/apps/popups/components-apps-popups-add';
import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
    title: 'Invoice Add',
};

const InvoiceAdd = () => {
    return <ComponentsAppsInvoiceAdd />;
};

export default InvoiceAdd;
