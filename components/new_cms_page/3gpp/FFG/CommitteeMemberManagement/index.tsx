'use client';

import { useMemo, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { message } from 'antd';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '@/lib/axios';
import dayjs from 'dayjs';
import LoadingDialog from '@/components/common/form/Loading';
import ReasonInputModalFor3GPP from '@/components/new_cms/common/modal/ReasonInputModalFor3GPP';

export type SearchCondition = {
    status: string; // 신청 상태
    keyword: string; // 검색어
};

const CommitteeMemberManagement = () => {
    const [selectedRows, setSelectedRows] = useState<number[]>([]);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [reason, setReason] = useState<string>('');
    const handleReasonChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setReason(e.target.value);
    };
    const [isReasonMissing, setIsReasonMissing] = useState<boolean>(false);
    const handleReasonMissingChange = (flag: boolean) => {
        setIsReasonMissing(flag);
    };

    const path = usePathname();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();

    const pageSize = 10;
    const blockSize = 10;

    const router = useRouter();
    // Search Condition
    const submittedCondition = useRef<Partial<SearchCondition>>({});

    // Data Fetching
    const {
        data: ffgApplyApiResponse,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['ffg-applys', currentPage, submittedCondition.current],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/member-applys`;
            const response = await axios.get(apiUrl, {
                params: {
                    page: currentPage - 1,
                    size: pageSize,
                    applyType: 1,
                    ...(submittedCondition.current.status && { status: submittedCondition.current.status }),
                    ...(submittedCondition.current.keyword && { keyword: submittedCondition.current.keyword }),
                },
            });

            return response.data;
        },
        select: (data) => data.data.applyList,
    });

    const statusMapper = (status: string) => {
        let statusNm = '';
        switch (status) {
            case 'F1':
                statusNm = '대기';
                break;
            case 'F2':
                statusNm = '승인';
                break;
            case 'F3':
                statusNm = '반려';
                break;
            case 'F4':
                statusNm = '사용 중지';
                break;
            default:
        }
        return statusNm;
    };

    const memberApplyList = useMemo(() => {
        return ffgApplyApiResponse?.content.map((item: any) => ({
            id: item.rowNum,
            applySeq: item.applySeq,
            applyType: item.applyType,
            memberId: item.memberId,
            adminId: item.userId,
            name: item.korName,
            email: item.email,
            affiliation: item.comKorName,
            department: item.dept,
            position: item.position,
            applyDate: dayjs(item.applyDate).format('YYYY-MM-DD HH:mm:ss'),
            stateCd: item.status,
            state: statusMapper(item.status),
        }));
    }, [ffgApplyApiResponse]);

    const handleRowSelect = (applySeq: number) => {
        setSelectedRows((prev) => (prev.includes(applySeq) ? prev.filter((seq) => seq !== applySeq) : [...prev, applySeq]));
    };

    const onSubmit = async (data: SearchCondition) => {
        submittedCondition.current = { ...data };
        const keywordQuery = submittedCondition.current.keyword ? `&keyword=${encodeURIComponent(submittedCondition.current.keyword)}` : "";
        const statusQuery = submittedCondition.current.status ? `&status=${encodeURIComponent(submittedCondition.current.status)}` : "";
        const newUrl = `${path}?page=1${keywordQuery}${statusQuery}`;
        router.push(newUrl);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${path}?page=${pageNumber}`);
    };

    const handleReject = () => {
        if (selectedRows.length <= 0) {
            messageApi.open({
                type: 'error',
                content: '신청서를 선택해주세요.',
                key: 'msg',
                duration: 1,
            });
            return;
        }

        return setIsRejectModalOpen(true);
    };

    const onReject = async () => {
        if (!reason) {
            setIsReasonMissing(true);
            return;
        }
        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                key: 'msg',
                duration: 0,
            });

            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/member-applys/update-list`;
            const response = await axios.post(apiUrl, {
                applySeqList: selectedRows,
                applyType: '1',
                applyState: 'F3',
                rejectMemo: reason,
            });

            messageApi.open({
                type: 'success',
                content: '반려 처리 완료',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    queryClient.invalidateQueries({ queryKey: ['ffg-applys'] });
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '반려 처리 중 오류가 발생했습니다.',
                key: 'msg',
                duration: 1,
            });
        }

        setSelectedRows([]);
        setReason('');
        setIsRejectModalOpen(false);
        return;
    };

    const handleApprove = async () => {
        const isSelected = selectedRows.length > 0;
        if (!isSelected) {
            messageApi.open({
                type: 'error',
                content: '신청서를 선택해주세요.',
                key: 'msg',
                duration: 1,
            });
            return;
        }

        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                key: 'msg',
                duration: 0,
            });

            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/member-applys/update-list`;
            const response = await axios.post(apiUrl, {
                applySeqList: selectedRows,
                applyType: '1',
                applyState: 'F2',
            });

            messageApi.open({
                type: 'success',
                content: '승인 처리 완료',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    queryClient.invalidateQueries({ queryKey: ['ffg-applys'] });
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '승인 처리 중 오류가 발생했습니다.',
                key: 'msg',
                duration: 1,
            });
        }
        setSelectedRows([]);
        return;
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            {contextHolder}
            <Title>TTA FFG</Title>
            <SearchSection onSubmit={onSubmit} {...submittedCondition.current} />
            <TableSection selectedRows={selectedRows} handleRowSelect={handleRowSelect} totalCount={ffgApplyApiResponse?.totalElements} listData={memberApplyList} messageApi={messageApi} />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={blockSize}
                totalCount={ffgApplyApiResponse?.totalPages}
                onReject={handleReject}
                onApprove={handleApprove}
            />
            {isRejectModalOpen && (
                <ReasonInputModalFor3GPP
                    isOpen={isRejectModalOpen}
                    onClose={() => {
                        setIsRejectModalOpen(false);
                        setIsReasonMissing(false);
                    }}
                    onSave={onReject}
                    reason={reason}
                    handleReasonChange={handleReasonChange}
                    isError={isReasonMissing}
                    setIsError={handleReasonMissingChange}
                />
            )}
        </>
    );
};

export default CommitteeMemberManagement;
