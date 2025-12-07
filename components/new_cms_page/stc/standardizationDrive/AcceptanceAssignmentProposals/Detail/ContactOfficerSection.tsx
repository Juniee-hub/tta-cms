'use client';
import { useEffect, useState } from 'react';
import { SectionTitle } from '@/components/new_cms/stc/text';
import { TitleLeftTable, DataContent, RowContainer, GrayLabelContent } from '@/components/new_cms/stc/table';
import Button from '@/components/ui/new-cms/Button';
import SearchMemberModal from './modals/SearchMemberModal';
import axios from '@/lib/axios';
import { useMutation } from '@tanstack/react-query';

const TITLE = ` 연락책임자`;

interface MemberData {
    rn?: number;
    totalCnt?: number;
    peCode: string;
    perKorName: string;
    comKorName: string;
    dept: string;
    position: string;
    tel: string | null;
    address: string;
    email: string;
    note: string | null;
}

interface Props {
    pk: string;
    proposeNo: string;
    proposalDetail: any;
}
export default function ContactOfficerSection({ pk, proposeNo, proposalDetail }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState<MemberData | null>(null);

    const { mutateAsync: resetPinMutation } = useMutation({
        mutationFn: async (data: any) => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/pin/reset`;
            const response = await axios.post(apiUrl, data);
            return response.data.body;
        },
    })


    const onClickResetButton = async () => {
        //TODO: 클릭 시 PIN 번호 111111 지정
        try {
            await resetPinMutation({
                pk: pk,
                proposeNo: proposeNo,
            })

            alert('PIN 번호가 초기화되었습니다.');
        } catch (error) {
            console.error(error);
        }
    };
    const onClickSearchButton = () => {
        setIsModalOpen(true);
    };


    useEffect(() => {
        if (selectedMember) {
            setIsModalOpen(false);
        }
    }, [selectedMember]);



    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `성명` },
            content: <DataContent>{selectedMember ? selectedMember.perKorName : `${proposalDetail?.proposeMan || ''} (표출)`}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `소속명` },
            content: <DataContent>{selectedMember ? selectedMember.comKorName : `${proposalDetail?.commitCodeSub || ''} (표출)`}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `부서` },
            content: <DataContent>{selectedMember ? selectedMember.dept : `${proposalDetail?.proposeDept || ''} (표출)`}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `직위` },
            content: <DataContent>{selectedMember ? selectedMember.position : `${proposalDetail?.proposePosition || ''} (표출)`}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `연락처` },
            content: <DataContent>{selectedMember ? (selectedMember.tel || '') : (proposalDetail?.proposeTel || '')}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `이메일` },
            content: <DataContent>{selectedMember ? (selectedMember.email || '') : (proposalDetail?.proposeEmail || '')}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `주소` },
            content: <DataContent>{selectedMember ? (selectedMember.address || '') : (proposalDetail?.proposeAddress || '')}</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `비고` },
            content: <DataContent>{selectedMember ? (selectedMember.note || '') : '..'}</DataContent>,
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
            {isModalOpen && <SearchMemberModal onClose={setIsModalOpen} setData={setSelectedMember} />}
        </div>
    );
}
