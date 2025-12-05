'use client';
import { useEffect, useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { SectionTitle } from '@/components/new_cms/stc/text';
import { TitleLeftTable, DataContent, RowContainer, GrayLabelContent } from '@/components/new_cms/stc/table';
import { SearchMemberModal } from '@/components/new_cms/stc/modal';

const TITLE = ` 연락책임자`;

interface Props {
    adoptTaskDetail: any
}
export default function ContactOfficerSection({
    adoptTaskDetail
}: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [data, setData] = useState(`성명 (표출)`);
    const onClickResetButton = () => {
        //TODO: 클릭 시 PIN 번호 111111 지정
    };
    const onClickSearchButton = () => {
        setIsModalOpen(true);
    };

    useEffect(() => {
        setIsModalOpen(false);
    }, [data]);

    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `성명` },
            content: <DataContent>{adoptTaskDetail.proposeMan}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `소속명` },
            content: <DataContent>{adoptTaskDetail.comName}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `부서` },
            content: <DataContent>{adoptTaskDetail.proposeDept}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `직위` },
            content: <DataContent>{adoptTaskDetail.proposePosition}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `연락처` },
            content: <DataContent>{adoptTaskDetail.proposeTel}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `이메일` },
            content: <DataContent>{adoptTaskDetail.proposeEmail}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `주소` },
            content: <DataContent>{adoptTaskDetail.proposeAddress}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `비고` },
            content: <DataContent>-</DataContent>,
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
            content: <DataContent>{adoptTaskDetail.proposeNo}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `제안표준명` },
            content: (
                <DataContent>
                    국문: {adoptTaskDetail.proposeKorName}{'\n'}
                    영문: {adoptTaskDetail.proposeEngName}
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
