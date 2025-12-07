'use client';

import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import MainTableSection from './MainTableSection';
import SideTableSection from './SideTableSection';
import FileSection from './FileSection';
import BottomSection from './BottomSection';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { useSearchParams } from 'next/navigation';
import LoadingDialog from '@/components/common/form/Loading';
import { useEffect, useState } from 'react';

const TITLE = `IPR 확약서`;

export default function WrittenCommitmentDetail() {
    const searchParams = useSearchParams();
    const promiseNo = searchParams.get('promiseNo');
    const [listData, setListData] = useState<any>(null);

    // 목록에서 전달된 데이터 가져오기
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedData = sessionStorage.getItem('iprPromiseListData');
            if (storedData) {
                try {
                    const parsed = JSON.parse(storedData);
                    setListData(parsed);
                } catch (e) {
                    console.error('Failed to parse stored data', e);
                }
            }
        }
    }, []);

    // 상세 API 호출
    const {
        data: iprPromiseDetail,
        isLoading,
    } = useQuery({
        queryKey: ['standard', 'ipr', 'promise', 'detail', promiseNo],
        queryFn: async () => {
            const apiUrl = `/api/v1/stc/cms/standard/ipr/promise/detail`;
            const response = await axios.post(apiUrl, {
                promiseNo
            });

            return response.data.body;
        },
        enabled: !!promiseNo,
    });

    // API 응답이 null이면 목록 데이터를 fallback으로 사용
    const mergedData = iprPromiseDetail
        ? {
            ...iprPromiseDetail,
            // API 응답이 null인 필드만 목록 데이터로 채움
            capName: iprPromiseDetail.capName || listData?.capName || null,
            stdNo: iprPromiseDetail.stdNo || listData?.stdNo || null,
            stdName: iprPromiseDetail.stdName || listData?.stdName || null,
            submitDate: iprPromiseDetail.submitDate || listData?.submitDate || null,
        }
        : listData
            ? {
                // API 응답이 아예 없으면 목록 데이터를 기본 구조로 사용
                capName: listData.capName || null,
                stdNo: listData.stdNo || null,
                stdName: listData.stdName || null,
                submitDate: listData.submitDate || null,
                submitName: null,
                tel: null,
                fax: null,
                submitEmail: null,
                zipcode: null,
                address: null,
                stdItem: null,
                process: null,
                rightName: null,
                primarykeyField: null,
                entryName: null,
                permitCondition: null,
                rnFlg: null,
                attatch1: null,
                remark: null,
                contentList: iprPromiseDetail?.contentList || [],
            }
            : null;

    if (isLoading && !listData) return <LoadingDialog isLoading={true} />;

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <MainTableSection iprPromiseDetail={mergedData} />
            <SideTableSection iprPromiseDetail={mergedData} />
            <FileSection iprPromiseDetail={mergedData} />
            <BottomSection iprPromiseDetail={mergedData} />
        </PageContentInnerContainer>
    );
}
