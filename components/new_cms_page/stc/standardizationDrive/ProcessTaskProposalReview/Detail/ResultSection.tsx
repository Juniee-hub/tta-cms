'use client';
import { useState } from 'react';

import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import ContentContainer from '@/components/new_cms/stc/table/content/ContentContainer';
import BlueLabelContent from '@/components/new_cms/stc/table/content/BlueLabelContent';
import { RadioInput } from '@/components/new_cms/stc/input/RadioInput';
import TableTitleRow from '@/components/new_cms/stc/table/tableTitle/TableTitleRow';

const TITLE = `검토결과`;

interface Props {
    propel: string | null;
}

export default function ResultSection({ propel }: Props) {
    const RADIO_DATA = [
        { value: '추진필요', label: '추진필요' },
        { value: '추진불필요', label: '추진불필요' },
    ];
    const [how, setHow] = useState(propel !== null ? propel.split('_')[1] : '추진필요');

    const handleChangeValue = (value: string) => {
        setHow(value);
    };
    const TABLE_TITLE_ROW = [
        {
            width: 'w-[210px] min-w-[210px]',
            title: '검토항목',
            className: `text-left`,
        },
        {
            width: 'w-full',
            title: '검토결과',
            className: `justify-center`,
        },
    ];
    const TABLE_DATA_DEFAULT = [
        {
            title: { width: 'w-[210px]', title: `표준화 과제추진 필요성` },
            content: <RadioInput options={RADIO_DATA} defaultValue={how} name="신청방법" onChange={(value) => handleChangeValue(value)} />,
        },
    ];
    const TABLE_DATA_PROPEL = {
        title: { width: 'w-[210px]', title: `추진 불필요 사유` },
        content: <DataContent>추진 불필요 사유 텍스트</DataContent>,
    };
    const TABLE_DATA_ATTACH = [
        {
            title: { width: 'w-[210px]', title: `표준화 과제 분류` },
            content: <DataContent>제정 / 국문 / 기술보고서 / 일반과제</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `적용범위` },
            content: (
                <>
                    <ContentContainer>
                        <BlueLabelContent label="주">
                            <DataContent>텍스트 예시</DataContent>
                        </BlueLabelContent>
                    </ContentContainer>
                    <ContentContainer isBorder={false}>
                        <BlueLabelContent label="부">
                            <DataContent>-</DataContent>
                        </BlueLabelContent>
                    </ContentContainer>
                </>
            ),
            contentClassName: `p-0`,
        },
        {
            title: { width: 'w-[210px]', title: `표준구현 제품/서비스명` },
            content: <DataContent>제품/서비스명 텍스트</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `표준화 추진 일정` },
            content: (
                <div className="flex items-center gap-[10px]">
                    <BlueLabelContent label="착수일">
                        <DataContent>YYYY.MM.DD</DataContent>
                    </BlueLabelContent>
                    <DataContent>~</DataContent>
                    <BlueLabelContent label="완료일">
                        <DataContent>YYYY.MM.DD</DataContent>
                        <DataContent variant="gray">(YYYY.MM.DD~YYYY.MM.DD)</DataContent>
                    </BlueLabelContent>
                </div>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `표준도입시기` },
            content: <DataContent>1년 이내</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `표준활동 예상성과` },
            content: <></>,
        },
        {
            title: { width: 'w-[210px]', title: `국가표준 제안목적` },
            content: <></>,
        },
        {
            title: { width: 'w-[210px]', title: `표준의 중요도` },
            content: <DataContent>보통</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `담당 프로젝트 그룹` },
            content: <DataContent>사물인터넷/스마트시티 플랫폼 프로젝트 그룹</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `준용표준` },
            content: (
                <>
                    <ContentContainer>
                        <div className="flex w-full items-center gap-[24px]">
                            <BlueLabelContent label="국제" className="flex-grow"></BlueLabelContent>
                            <BlueLabelContent label="주 준용표준" width="w-[69px]" className="flex-grow">
                                <DataContent>기구명, 표준명, 표준번호</DataContent>
                            </BlueLabelContent>
                            <BlueLabelContent label="제정연월" className="flex-grow">
                                <DataContent>YYYY-MM-DD</DataContent>
                            </BlueLabelContent>
                        </div>
                    </ContentContainer>
                    <ContentContainer>
                        <div className="flex w-full items-center gap-[24px]">
                            <BlueLabelContent label="" className="flex-grow"></BlueLabelContent>
                            <BlueLabelContent label="주 준용표준" width="w-[69px]" className="flex-grow">
                                <DataContent>기구명, 표준명, 표준번호</DataContent>
                            </BlueLabelContent>
                            <BlueLabelContent label="제정연월" className="flex-grow">
                                <DataContent>YYYY-MM-DD</DataContent>
                            </BlueLabelContent>
                        </div>
                    </ContentContainer>
                    <ContentContainer isBorder={false}>
                        <div className="flex w-full items-center gap-[24px]">
                            <BlueLabelContent label="국내표준" className="flex-grow"></BlueLabelContent>
                        </div>
                    </ContentContainer>
                </>
            ),
            contentClassName: `p-0`,
        },
        {
            title: { width: 'w-[210px]', title: `TC 검토 의견` },
            content: <DataContent>TC 검토 의견 텍스트</DataContent>,
        },
    ];
    const handleTableData = () => {
        let arr: any[] = [...TABLE_DATA_DEFAULT];
        if (propel === 'true') {
            arr.push(...TABLE_DATA_ATTACH);
        } else {
            arr.push(TABLE_DATA_PROPEL, ...TABLE_DATA_ATTACH);
        }
        return arr;
    };
    const TABLE_DATA = handleTableData();
    return (
        <div>
            <SectionTitle isSub={true}>{TITLE}</SectionTitle>
            <TableTitleRow data={TABLE_TITLE_ROW} />
            <TitleLeftTable data={TABLE_DATA} />
        </div>
    );
}
