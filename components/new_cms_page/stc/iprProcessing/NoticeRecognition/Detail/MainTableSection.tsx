'use client';
import Link from 'next/link';
import { TitleLeftTable, DataContent, RowContainer, GrayLabelContent } from '@/components/new_cms/stc/table';
import { SectionTitle } from '@/components/new_cms/stc/text';

export default function MainTableSection() {
    const TableTop = () => {
        const TABLE_DATA_TOP = [
            {
                title: { width: 'w-[210px]', title: `지식재산권자`, className: `font-semibold` },
                content: <DataContent>세종대학교산학협력단</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `연락처`, className: `font-semibold` },
                content: (
                    <>
                        <RowContainer className="gap-[12px]">
                            <GrayLabelContent label="성명(또는 부서)" className="w-[140px]">
                                <DataContent>홍길동</DataContent>
                            </GrayLabelContent>
                        </RowContainer>
                        <RowContainer className="gap-[12px]">
                            <GrayLabelContent label="주소" className="w-[140px]">
                                <DataContent>0000 서울특별시</DataContent>
                            </GrayLabelContent>
                        </RowContainer>
                        <RowContainer className="gap-[12px]">
                            <GrayLabelContent label="전화번호" className="w-[140px]">
                                <DataContent>010-0000-0000</DataContent>
                            </GrayLabelContent>
                        </RowContainer>
                        <RowContainer className="gap-[12px]" noBorder={true}>
                            <GrayLabelContent label="이메일" className="w-[140px]">
                                <DataContent>email@email.com</DataContent>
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
                            0000-A0000
                        </Link>
                    ),
                },
                {
                    title: { width: 'w-[210px]', title: `표준화과제등의 제목`, className: `font-semibold` },
                    content: <DataContent>HEVC/H.265 코덱 기반 영상 관심 영역 암·복호화 방법</DataContent>,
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
