'use client';
import { useEffect, useState } from 'react';
import { SectionTitle } from '@/components/new_cms/stc/text';
import { TitleLeftTable, DataContent, RowContainer, GrayLabelContent } from '@/components/new_cms/stc/table';
import Button from '@/components/ui/new-cms/Button';
import { SearchMemberModal } from '@/components/new_cms/stc/modal';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const TITLE = ` 연락책임자`;

export default function ContactOfficerSection() {
    const searchParams = useSearchParams();
    const pk = searchParams.get('pk');
    const proposeNo = searchParams.get('proposeNo');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [data, setData] = useState(`성명 (표출)`);
    const onClickResetButton = () => {
        //TODO: 클릭 시 PIN 번호 111111 지정
    };
    const onClickSearchButton = () => {
        setIsModalOpen(true);
    };

    const {
        data: proposalDetail,
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard-submit-proposal-detail', pk, proposeNo],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/dtl`;
            const response = await axios.post(apiUrl, {
                pk,
                proposeNo,
                // 상세조회
                printSel: 'propose'
            });

            return response.data.body;
        },
        // select: (data) => data.body.list.map((item) => ({
        //     ...item,
        //     id: item.pk
        // })),
    });

    useEffect(() => {
        setIsModalOpen(false);
    }, [data]);

    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `성명` },
            content: <DataContent>{proposalDetail?.proposeMan} (표출)</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `소속명` },
            content: <DataContent>{proposalDetail?.commitCodeSub} (표출)</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `부서` },
            content: <DataContent>{proposalDetail?.proposeDept} (표출) </DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `직위` },
            content: <DataContent>{proposalDetail?.proposePosition} (표출)</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `연락처` },
            content: <DataContent>{proposalDetail?.proposeTel}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `이메일` },
            content: <DataContent>{proposalDetail?.proposeEmail}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `주소` },
            content: <DataContent>{proposalDetail?.proposeAddress}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `비고` },
            content: <DataContent>..</DataContent>,
        },
        {
            title: {
                width: 'w-[210px]',
                title: `PIN 번호`,
                children: (
                    <Button width="w-[100px]" fontWeight="bold" variant="default" onClick={onClickResetButton}>
                        초기화
                    </Button>
                ),
            },
            content: <DataContent>*****</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `관련 표준화 위원회`, isSub: true },
            content: <DataContent>광전송 프로젝트그룹 (PG201)</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `제안자 정보` },
            content: (
                <>
                    <RowContainer>
                        <GrayLabelContent label="소속">
                            <DataContent>소속명</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="성명">
                            <DataContent>홍길동 (연락책임자)</DataContent>
                        </GrayLabelContent>
                    </RowContainer>
                    <RowContainer>
                        <GrayLabelContent label="소속">
                            <DataContent>홍길동</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="성명">
                            <DataContent>홍길동</DataContent>
                        </GrayLabelContent>
                    </RowContainer>
                    <RowContainer noBorder={true}>
                        <GrayLabelContent label="소속">
                            <DataContent>홍길동</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="성명">
                            <DataContent>홍길동</DataContent>
                        </GrayLabelContent>
                    </RowContainer>
                </>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `제안번호` },
            content: <DataContent>0000-A0000</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `제안표준명` },
            content: (
                <DataContent>
                    국문: USD 포맷 기반의 야외 문화유산{'\n'}
                    영문: Metadata for recording
                </DataContent>
            ),
        },
    ];
    return (
        <div>
            <SectionTitle
                isSub={true}
                button={
                    <Button width="w-[80px]" fontWeight="bold" variant="navy" onClick={onClickSearchButton}>
                        검색
                    </Button>
                }
            >
                {TITLE}
            </SectionTitle>
            <TitleLeftTable data={TABLE_DATA} />
            {isModalOpen && <SearchMemberModal onClose={setIsModalOpen} setData={setData} />}
        </div>
    );
}
