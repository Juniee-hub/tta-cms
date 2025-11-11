'use client';
import Link from 'next/link';
import { TitleLeftTable, DataContent, RowContainer, GrayLabelContent } from '@/components/new_cms/stc/table';
import { SectionTitle } from '@/components/new_cms/stc/text';

interface Props {
    iprNotifyDetail: any
}

export default function MainTableSection({ iprNotifyDetail }: Props) {
    const TableTop = () => {
        const TABLE_DATA_TOP = [
            {
                title: { width: 'w-[210px]', title: `지식재산권자`, className: `font-semibold` },
                content: <DataContent>{iprNotifyDetail?.capName}</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `연락처`, className: `font-semibold` },
                content: (
                    <>
                        <RowContainer className="gap-[12px]">
                            <GrayLabelContent label="성명(또는 부서)" className="w-[140px]">
                                <DataContent>{iprNotifyDetail?.submitName}</DataContent>
                            </GrayLabelContent>
                        </RowContainer>
                        <RowContainer className="gap-[12px]">
                            <GrayLabelContent label="주소" className="w-[140px]">
                                <DataContent>{iprNotifyDetail?.address}</DataContent>
                            </GrayLabelContent>
                        </RowContainer>
                        <RowContainer className="gap-[12px]">
                            <GrayLabelContent label="전화번호" className="w-[140px]">
                                <DataContent>{iprNotifyDetail?.tel}</DataContent>
                            </GrayLabelContent>
                        </RowContainer>
                        <RowContainer className="gap-[12px]" noBorder={true}>
                            <GrayLabelContent label="이메일" className="w-[140px]">
                                <DataContent>{iprNotifyDetail?.submitEmail}</DataContent>
                            </GrayLabelContent>
                        </RowContainer>
                    </>
                ),
                contentClassName: `px-2.5`,
            },
            [
                {
                    title: { width: 'w-[210px]', title: `표준번호/표준화과제번호`, className: `font-semibold` },
                    content: (
                        <Link href={'/stc/iprProcessing/noticeRecognition/draftDetail'} className="transition duration-75 hover:text-[#4361EE]">
                            {iprNotifyDetail?.stdNo}
                        </Link>
                    ),
                },
                {
                    title: { width: 'w-[210px]', title: `표준화과제등의 제목`, className: `font-semibold` },
                    content: <DataContent>{iprNotifyDetail?.stdName}</DataContent>,
                },
            ],
        ];

        return <TitleLeftTable data={TABLE_DATA_TOP} variant="blue" />;
    };

    return (
        <div>
            <SectionTitle>지식재산권 취급 확약서</SectionTitle>
            <TableTop />
        </div>
    );
}
