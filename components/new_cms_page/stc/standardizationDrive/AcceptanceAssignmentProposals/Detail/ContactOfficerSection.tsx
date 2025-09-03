'use client';
import { useEffect, useState } from 'react';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import RowContainer from '@/components/new_cms/stc/table/content/RowContainer';
import GrayLabelContent from '@/components/new_cms/stc/table/content/GrayLabelContent';
import Button from '@/components/ui/new-cms/Button';
import SearchMemberModal from '@/components/new_cms/stc/modal/SearchMemberModal';

const TITLE = ` 연락책임자`;

export default function ContactOfficerSection() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [data, setData] = useState(`성명 (표출)`);
    const handleReset = () => {
        //TODO: 클릭 시 PIN 번호 111111 지정
    };
    const handleSearch = () => {
        setIsModalOpen(true);
    };

    useEffect(() => {
        setIsModalOpen(false);
    }, [data]);

    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `성명` },
            content: <DataContent>{data}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `소속명` },
            content: <DataContent>PG201 (표출)</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `부서` },
            content: <DataContent>부서명 (표출) </DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `직위` },
            content: <DataContent>직위명 (표출)</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `연락처` },
            content: <DataContent>010-0000-0000</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `이메일` },
            content: <DataContent>email@email.com</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `주소` },
            content: <DataContent>경기도 성남시 분당구 분당로 47 한국정보통신기술협회</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `비고` },
            content: <DataContent>비고 내용</DataContent>,
        },
        {
            title: {
                width: 'w-[210px]',
                title: `PIN 번호`,
                children: (
                    <Button width="w-[100px]" fontWeight="bold" variant="default" onClick={handleReset}>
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
                    <Button width="w-[80px]" fontWeight="bold" variant="navy" onClick={handleSearch}>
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
