'use client';

import { useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import dayjs from 'dayjs';
import LoadingDialog from '@/components/common/form/Loading';
import { ceil } from 'lodash';

export interface SearchType {
    searchValue: string;
}

const SendEmail = () => {
    const path = usePathname();

    const pageSize = 10;
    const blockSize = 10;
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    // Data Fetching
    const { data: mailApiResponse, isLoading } = useQuery({
        queryKey: ['mails', currentPage],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/mail/send-history`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    limit: pageSize,
                    siteCode: 1000000322,
                },
            });

            return response.data;
        },
        select: (data) => data.result,
    });

    const mailList = useMemo(() => {
        const totalCount = mailApiResponse?.totalCount || 0;
        if (!mailApiResponse?.histories || mailApiResponse?.histories.length === 0) return [];

        return mailApiResponse?.histories.map((item, index) => {
            const baseOffset = (currentPage - 1) * pageSize;
            const rowNum = totalCount - baseOffset - index;

            return {
                id: rowNum,
                mailId: item.id,
                sender: item.sessionSeq,
                recipient: item.recipient,
                subject: item.subject,
                body: item.body,
                result: item.result,
                sendAt: dayjs(item.sendAt).format('YYYY-MM-DD HH:mm:ss'),
                attachmentNames: item.attachmentNames,
            };
        });
    }, [currentPage, mailApiResponse]);

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <Title>TTA FFG</Title>
            {/*<SearchSection searchState={searchState} onSearchChange={handleSearchChange} onStartDateChange={setStartDate} onEndDateChange={setEndDate} onSubmit={onSubmit} />*/}
            <TableSection totalCount={mailApiResponse?.totalCount} listData={mailList} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={blockSize} totalCount={ceil(mailApiResponse?.totalCount / pageSize)} />
        </>
    );
};

export default SendEmail;
