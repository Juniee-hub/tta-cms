'use client';
import { useState } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { useMutation, useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    name: string;
    businessParticipantName: string;
    orgCodeCate: string;
    orgCodeSearchValue: string;
    team: string;
    orgPosition: string;
    userClassification: string;
    career: string;
    memberType: string;
    variationClassification: string;
    extension: string;
    phone: string;
    email: string;
    activityPeriodStart?: Date;
    activityPeriodEnd?: Date;
}


interface TableDataType {
    totalCount: number
}

const TITLE = `개인이력관리`;

const ManagePersonalHistory = () => {
    let pageSize = 10;
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const initialSearchState = {
        name: ``,
        businessParticipantName: ``,
        orgCodeCate: ``,
        orgCodeSearchValue: ``,
        team: ``,
        orgPosition: ``,
        userClassification: ``,
        career: ``,
        memberType: ``,
        variationClassification: ``,
        extension: ``,
        phone: ``,
        email: ``,
        activityPeriodStart: undefined,
        activityPeriodEnd: undefined,
    };
    const [searchState, setSearchState] = useState<SearchType>(initialSearchState);
    const [appliedSearchState, setAppliedSearchState] = useState<SearchType>(initialSearchState);
    const [tableData, setTableData] = useState<TableDataType>({
        totalCount: 10,
    })

    const onSearchChange = (key: keyof SearchType, value: any) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const currentPage = Number(searchParams?.get('page')) || 1;

    function onResetSearchState() {
        setSearchState(initialSearchState);
        setAppliedSearchState(initialSearchState);
        router.push(`${pathname}?page=1`);
    }

    const onSubmit = () => {
        setAppliedSearchState(searchState);
        router.push(`${pathname}?page=1`);
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${pathname}?page=${pageNumber}`);
    };

    const {
        data: peronalHistoryList,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['committee', 'personal-history', 'list', currentPage, appliedSearchState],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/committee/personal-history/list`;

            // API Request body 구조에 맞게 매핑 (빈 값은 포함하지 않음)
            const requestBody: any = {
                pageSize,
                currentPage,
                scount: 0,
            };

            // 검색 조건이 실제로 입력된 경우에만 추가
            if (appliedSearchState.name && appliedSearchState.name.trim()) {
                requestBody.korName = appliedSearchState.name;
            }
            if (appliedSearchState.businessParticipantName && appliedSearchState.businessParticipantName.trim()) {
                requestBody.comName = appliedSearchState.businessParticipantName;
            }
            if (appliedSearchState.team && appliedSearchState.team.trim()) {
                requestBody.comDept = appliedSearchState.team;
            }
            if (appliedSearchState.career && appliedSearchState.career.trim()) {
                requestBody.career = appliedSearchState.career;
            }
            if (appliedSearchState.orgPosition && appliedSearchState.orgPosition.trim()) {
                requestBody.positionCode = appliedSearchState.orgPosition;
            }
            if (appliedSearchState.variationClassification && appliedSearchState.variationClassification.trim()) {
                requestBody.changeSection = appliedSearchState.variationClassification;
            }
            if (appliedSearchState.orgCodeSearchValue && appliedSearchState.orgCodeSearchValue.trim()) {
                requestBody.commitCode = appliedSearchState.orgCodeSearchValue;
            }
            if (appliedSearchState.userClassification && appliedSearchState.userClassification.trim()) {
                requestBody.userSection = appliedSearchState.userClassification;
            }
            if (appliedSearchState.extension && appliedSearchState.extension.trim()) {
                requestBody.tel = appliedSearchState.extension;
            }
            if (appliedSearchState.phone && appliedSearchState.phone.trim()) {
                requestBody.handphone = appliedSearchState.phone;
            }
            if (appliedSearchState.email && appliedSearchState.email.trim()) {
                requestBody.email = appliedSearchState.email;
            }

            // 날짜 파라미터 추가
            if (appliedSearchState.activityPeriodStart) {
                requestBody.recommendDate1 = appliedSearchState.activityPeriodStart.toISOString().split('T')[0];
            }
            if (appliedSearchState.activityPeriodEnd) {
                requestBody.recommendDate2 = appliedSearchState.activityPeriodEnd.toISOString().split('T')[0];
            }

            const response = await axios.post(apiUrl, requestBody);


            setTableData({
                totalCount: response.data.body.totalCnt
            })
            return response.data;
        },
        select: (data) => data.body.list.map((item, idx) => ({
            ...item,
            linkText: {
                link:
                    `/stc/managePersonalHistory/detail`,
                data: item.name,
                param: { peCode: item.peCode }
            },
            id: item.pk ?? `item-${idx}`
        })),
    });


    const { mutateAsync: onDownloadExcel } = useMutation({
        mutationFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/committee/personal-history/list/excel`;

            // 검색 파라미터 포함 (빈 값은 포함하지 않음)
            const requestBody: any = {
                pageSize,
                currentPage,
                scount: 0,
            };

            // 검색 조건이 실제로 입력된 경우에만 추가
            if (appliedSearchState.name && appliedSearchState.name.trim()) {
                requestBody.korName = appliedSearchState.name;
            }
            if (appliedSearchState.businessParticipantName && appliedSearchState.businessParticipantName.trim()) {
                requestBody.comName = appliedSearchState.businessParticipantName;
            }
            if (appliedSearchState.team && appliedSearchState.team.trim()) {
                requestBody.comDept = appliedSearchState.team;
            }
            if (appliedSearchState.career && appliedSearchState.career.trim()) {
                requestBody.career = appliedSearchState.career;
            }
            if (appliedSearchState.orgPosition && appliedSearchState.orgPosition.trim()) {
                requestBody.positionCode = appliedSearchState.orgPosition;
            }
            if (appliedSearchState.variationClassification && appliedSearchState.variationClassification.trim()) {
                requestBody.changeSection = appliedSearchState.variationClassification;
            }
            if (appliedSearchState.orgCodeSearchValue && appliedSearchState.orgCodeSearchValue.trim()) {
                requestBody.commitCode = appliedSearchState.orgCodeSearchValue;
            }
            if (appliedSearchState.userClassification && appliedSearchState.userClassification.trim()) {
                requestBody.userSection = appliedSearchState.userClassification;
            }
            if (appliedSearchState.extension && appliedSearchState.extension.trim()) {
                requestBody.tel = appliedSearchState.extension;
            }
            if (appliedSearchState.phone && appliedSearchState.phone.trim()) {
                requestBody.handphone = appliedSearchState.phone;
            }
            if (appliedSearchState.email && appliedSearchState.email.trim()) {
                requestBody.email = appliedSearchState.email;
            }

            if (appliedSearchState.activityPeriodStart) {
                requestBody.recommendDate1 = appliedSearchState.activityPeriodStart.toISOString().split('T')[0];
            }
            if (appliedSearchState.activityPeriodEnd) {
                requestBody.recommendDate2 = appliedSearchState.activityPeriodEnd.toISOString().split('T')[0];
            }

            const response = await axios.post(apiUrl, requestBody);

            return response.data;
        }
    })

    if (isLoading) return <LoadingDialog isLoading={true} />;


    return (
        <>
            <Title>{TITLE}</Title>
            <SearchSection searchState={searchState} onSearchChange={onSearchChange} onSubmit={onSubmit} onReset={onResetSearchState} />
            <TableSection mockData={peronalHistoryList ?? []} totalCount={tableData?.totalCount} onDownloadExcel={onDownloadExcel} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={pageSize} totalCount={Math.ceil(tableData.totalCount / pageSize)} />
        </>
    );
};

export default ManagePersonalHistory;
