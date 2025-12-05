'use client';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { DataContent, TitleLeftTable, TitleTopHeadTableCell, TitleTopTableRowCell, MultiTableThCell, MultiTableTdCell } from '@/components/new_cms/stc/table';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Textarea from '@/components/ui/new-cms/Textarea';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { SingleFileInput } from '@/components/new_cms/stc/input';
import { InformationCommunicationSortModal } from '@/components/new_cms/stc/modal';

interface Props {
    associationStandardDetail?: any
}
export default function TableSection({ associationStandardDetail }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [data, setData] = useState({
        '기능 Domain 분류-대분류-D': associationStandardDetail?.aValueL,
        '기능 Domain 분류-대분류': associationStandardDetail?.aValueL,
        '기능 Domain 분류-소분류-D2': associationStandardDetail?.aValueM,
        '기능 Domain 분류-소분류': associationStandardDetail?.aValueM,
        'Technology Domain 분류-대분류-I': associationStandardDetail?.sValueL,
        'Technology Domain 분류-대분류': associationStandardDetail?.sValueL,
        'Technology Domain 분류-소분류-I1': associationStandardDetail?.sValueM,
        'Technology Domain 분류-소분류': associationStandardDetail?.sValueM,
    });

    const SORTCODE_DROPDOWN_ITEMS = [
        '통신망응용서비스분야',
        '공통기반기술분야',
        '전산망기술분야',
        'S/W분야',
        '정보보호분야',
        '전파통신기술분야',
        '방송기술분야',
        '무선단말분야',
        'IMT-2000분야',
        '통신망분야',
        '전송기술분야',
        '선로기술분야',
        '단말기술분야',
        '전기통신기반분야',
    ];
    const [sortCode, setSortCode] = useState('공통기반기술분야');
    // 구분
    const [classification, setClassification] = useState(associationStandardDetail?.section);
    const [isAbolition, setIsAboliton] = useState(associationStandardDetail?.ownedSection === 'Y' ? '폐지' : '폐지아님님');

    function onChangeData(key: string, data: string) {
        setData((prev) => ({ ...prev, [key]: data }));
    }
    const onResetData = () => {
        setData({
            '기능 Domain 분류-대분류-D': '',
            '기능 Domain 분류-대분류': '',
            '기능 Domain 분류-소분류-D2': '',
            '기능 Domain 분류-소분류': '',
            'Technology Domain 분류-대분류-I': '',
            'Technology Domain 분류-대분류': '',
            'Technology Domain 분류-소분류-I1': '',
            'Technology Domain 분류-소분류': '',
        });
    };
    const onClickSearchButton = () => {
        setIsModalOpen(true);
    };
    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };

    // 오류 정정 테이블 데이터 생성
    const corNoList = ((associationStandardDetail?.corNo ?? '').split('$')) ?? []
    const fileNameList = ((associationStandardDetail?.filenameCor ?? '').split('$')) ?? []
    const corDate = ((associationStandardDetail?.corDate ?? '').split('$')) ?? []
    const error_data_list = corNoList.map((item, index) => {
        return ({
            corNo: item,
            fileName: fileNameList?.[index] ?? '',
            date: corDate?.[index] ?? ''
        })
    })

    const standard_history_table_columns = [
        { key: 'korStandard', label: '표준명', width: 'w-full', className: `text-center` },
        { key: 'standardNo', label: '표준번호', width: 'w-[200px]', className: `text-center whitespace-pre-wrap` },
        { key: 'reviseDate2', label: '제개정일', width: 'w-[200px]', className: `text-center` },
        { key: 'stdSection', label: '구분', width: 'w-[120px]', className: `text-center` },
        { key: 'kicsYn', label: '유효여부', width: 'w-[120px]', className: `text-center` },
        { key: 'IPR 확약서', label: 'IPR 확약서', width: 'w-[120px]', className: `text-center` },
        { key: 'file', label: '파일', width: 'w-[80px]', className: `text-center` },
    ];

    const standard_history_table_mock_datas = [
        {
            id: `1`,
            표준명: 'DVB-T2 전송방식 기반 지상파 UHDTV 방송 송수신 정합(잠정표준)',
            표준번호: 'TTAI.KO-07.0123/R1',
            제개정일: '2016-06-24',
            구분: '개정',
            isAvailable: '유효',
            'IPR 확약서': '없음',
            file: '',
        },
        { id: `2`, 표준명: '지상파 UHDTV 방송 송수신 정합(잠정표준)', 표준번호: 'TTAI.KO-07.0123', 제개정일: '2014-10-13', 구분: '제정', isAvailable: '폐지', 'IPR 확약서': '없음', file: '없음' },
    ];

    const error_table_columns = [
        { key: 'No', label: 'No', width: `w-[150px]`, variant: 'lightBlue' },
        { key: '정정번호', label: '정정번호', width: `w-[400px]`, variant: 'lightBlue' },
        { key: '문서', label: '문서', width: `w-[400px]`, variant: 'lightBlue' },
        { key: '채택일', label: '채택일', width: `w-[400px]`, variant: 'lightBlue' },
    ];

    const [correctionNum, setCorrectionNum] = useState(associationStandardDetail?.kicsYn);
    const error_table_row = [
        {
            width: `w-[150px]`,
            variant: `default`,
            children: (
                <>
                    <DataContent>00</DataContent>
                </>
            ),
        },
        {
            width: `w-[400px]`,
            variant: `default`,
            className: `px-2.5`,
            children: (
                <>
                    <Input value={correctionNum} name="정정번호" onChange={(e) => setCorrectionNum(e.currentTarget.value)} />
                </>
            ),
        },
        {
            width: `w-[400px]`,
            variant: `default`,
            className: `px-2.5`,
            children: (
                <div className="flex w-full">
                    <SingleFileInput height="h-[44px]" />
                </div>
            ),
        },
        {
            width: `w-[400px]`,
            variant: `default`,
            className: `px-2.5`,
            children: (
                <>
                    <FormInputCalendar name="오류정정-채택일" width="w-full" />
                </>
            ),
        },
    ];


    // TTAS 표준번호
    const [ttsStandardNum, setTtsStandardNum] = useState(associationStandardDetail?.standardNoUp);
    // TTAS 제/개정일
    const [ttsDate, setTtsDate] = useState(associationStandardDetail?.publishDate);
    // 관리번호
    const [manageNum, setManageNum] = useState(associationStandardDetail?.managementNo);
    const [seq, setSeq] = useState(associationStandardDetail?.managementSeq);
    const [manageMaxNum, setManageMaxNum] = useState(associationStandardDetail?.maxManagementNo);
    // 채택위원회 차
    const [orgNum, setOrgNum] = useState(associationStandardDetail?.taChasu);
    // 채택위원회
    const [orgName, setOrgName] = useState(associationStandardDetail?.commitName);
    // 담당위원회
    const [chargeOrgLeft, setChargeOrgLeft] = useState(associationStandardDetail?.cCommitCode);
    // 담당위원회
    const [chargeOrgRight, setChargeOrgRight] = useState(associationStandardDetail?.cCommitCodeSub);
    const [page, setPage] = useState(associationStandardDetail?.totalPage);
    // 발행기관
    const [publishOrg, setPublishOrg] = useState(associationStandardDetail?.publishOrg);
    // 국문표준명
    const [standardKor, setStandardKor] = useState(associationStandardDetail?.korStandard);
    // 영문표준명
    const [standardEng, setStandardEng] = useState(associationStandardDetail?.engStandard);
    // 국문내용요약
    const [summaryKor, setSummaryKor] = useState(
        associationStandardDetail?.korDesc
    );
    // 영문내용요약
    const [summaryEng, setSummaryEng] = useState(
        associationStandardDetail?.engDesc
    );
    const TABLE_DATA = [
        [
            {
                title: { width: 'w-[210px]', title: `등록일자` },
                content: <DataContent>{associationStandardDetail?.registDate}</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `등록자` },
                content: <DataContent>{associationStandardDetail?.inpName}</DataContent>,
            },
        ],
        [
            {
                title: { width: 'w-[210px]', title: `수정일자` },
                content: <DataContent>-</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `수정자` },
                content: <DataContent>-</DataContent>,
            },
        ],
        [
            {
                title: { width: 'w-[210px]', title: `자료코드` },
                content: <Input name="자료코드" value={associationStandardDetail?.materialCode} />,
            },
            {
                title: { width: 'w-[210px]', title: `과제번호` },
                content: <Input name="과제번호" value={associationStandardDetail?.subjectCode} />,
            },
        ],
        [
            {
                title: { width: 'w-[210px]', title: `TTAS 표준번호` },
                content: <Input name="TTAS 표준번호" value={ttsStandardNum} onChange={(e) => setTtsStandardNum(e.currentTarget.value)} />,
            },
            {
                title: { width: 'w-[210px]', title: `TTAS 제/개정일` },
                content: <Input name="TTAS 제/개정일" value={ttsDate} onChange={(e) => setTtsDate(e.currentTarget.value)} />,
            },
        ],
        [
            {
                title: { width: 'min-w-[210px]', title: `관리번호/SEQ` },
                content: (
                    <div className="flex gap-[10px]">
                        <Input name="관리번호" className="w-[350px]" value={manageNum} onChange={(e) => setManageNum(e.currentTarget.value)} />
                        <Input name="SEQ" className="w-[200px]" value={seq} onChange={(e) => setSeq(e.currentTarget.value)} />
                    </div>
                ),
            },
            {
                title: { width: 'w-[210px]', title: `MAX 관리번호` },
                content: <DataContent>{manageMaxNum}</DataContent>,
            },
        ],
        [
            {
                title: { width: 'w-[210px]', title: `분류코드` },
                content: (
                    <Dropdown
                        label={onChangeDropdownLabel('선택', sortCode)}
                        items={SORTCODE_DROPDOWN_ITEMS}
                        currentValue={sortCode}
                        onChangeValue={(value) => setSortCode(value)}
                        className="h-[44px] w-full"
                    />
                ),
            },
            {
                title: { width: 'w-[210px]', title: `소트번호` },
                content: <Input name="소트번호" defaultValue={associationStandardDetail?.snum} />,
            },
        ],
        {
            title: {
                width: 'w-[210px]',
                title: `정보통신표준 분류체계`,
                innerClassName: `flex flex-col gap-[10px]`,
                children: (
                    <div className="flex w-full gap-[10px]">
                        <Button width="w-[76px]" fontWeight="bold" variant="navy" onClick={onClickSearchButton}>
                            검색
                        </Button>
                        <Button width="w-[76px]" fontWeight="bold" variant="default" onClick={onResetData}>
                            비움
                        </Button>
                    </div>
                ),
            },
            content: (
                <>
                    <div className="flex flex-col gap-2.5 self-stretch border-b-[1px] border-[#cdd1d0] p-2.5">
                        <DataContent>기능 Domain 분류</DataContent>
                        <div className="flex items-center gap-6 ">
                            <div className="flex w-[570px] items-center gap-2.5">
                                <DataContent>대분류</DataContent>
                                <Input
                                    name="기능 Domain 분류-대분류-D"
                                    value={data['기능 Domain 분류-대분류-D']}
                                    onChange={(e) => onChangeData('기능 Domain 분류-대분류-D', e.currentTarget.value)}
                                    className="w-[80px]"
                                />
                                <Input
                                    name="기능 Domain 분류-대분류"
                                    value={data['기능 Domain 분류-대분류']}
                                    onChange={(e) => onChangeData('기능 Domain 분류-대분류', e.currentTarget.value)}
                                    className="w-[421px]"
                                />
                            </div>
                            <div className="flex w-[570px] items-center gap-2.5">
                                <DataContent>소분류</DataContent>
                                <Input
                                    name="기능 Domain 분류-소분류-D2"
                                    value={data['기능 Domain 분류-소분류-D2']}
                                    onChange={(e) => onChangeData('기능 Domain 분류-소분류-D2', e.currentTarget.value)}
                                    className="w-[80px]"
                                />
                                <Input
                                    name="기능 Domain 분류-소분류"
                                    value={data['기능 Domain 분류-소분류']}
                                    onChange={(e) => onChangeData('기능 Domain 분류-소분류', e.currentTarget.value)}
                                    className="w-[421px]"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2.5 self-stretch  p-2.5">
                        <DataContent>Technology Domain 분류</DataContent>
                        <div className="flex items-center gap-6">
                            <div className="flex w-[570px] items-center gap-2.5">
                                <DataContent>대분류</DataContent>
                                <Input
                                    name="Technology Domain 분류-대분류-I"
                                    value={data['Technology Domain 분류-대분류-I']}
                                    onChange={(e) => onChangeData('Technology Domain 분류-대분류-I', e.currentTarget.value)}
                                    className="w-[80px]"
                                />
                                <Input
                                    name="Technology Domain 분류-대분류"
                                    value={data['Technology Domain 분류-대분류']}
                                    onChange={(e) => onChangeData('Technology Domain 분류-대분류', e.currentTarget.value)}
                                    className="w-[421px]"
                                />
                            </div>
                            <div className="flex w-[570px] items-center gap-2.5">
                                <DataContent>소분류</DataContent>
                                <Input
                                    name="Technology Domain 분류-소분류-I1"
                                    value={data['Technology Domain 분류-소분류-I1']}
                                    onChange={(e) => onChangeData('Technology Domain 분류-소분류-I1', e.currentTarget.value)}
                                    className="w-[80px]"
                                />
                                <Input
                                    name="Technology Domain 분류-소분류"
                                    value={data['Technology Domain 분류-소분류']}
                                    onChange={(e) => onChangeData('Technology Domain 분류-소분류', e.currentTarget.value)}
                                    className="w-[421px]"
                                />
                            </div>
                        </div>
                    </div>
                </>
            ),
            contentClassName: `p-0`,
        },
        {
            title: { width: 'w-[210px]', title: `채택위원회` },
            content: (
                <div className="flex items-center gap-2.5">
                    <div className="flex items-center gap-[5px]">
                        <Input name="채택위원회-차" value={orgNum} onChange={(e) => setOrgNum(e.currentTarget.value)} className="w-[80px]" />
                        <DataContent>차</DataContent>
                    </div>
                    <Input name="채택위원회" value={orgName} onChange={(e) => setOrgName(e.currentTarget.value)} className="w-[452px]" />
                </div>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `담당위원회` },
            content: (
                <div className="flex items-center gap-2.5">
                    <Input name="담당위원회-1" value={chargeOrgLeft} onChange={(e) => setChargeOrgLeft(e.currentTarget.value)} className="w-[275px]" />
                    <Input name="담당위원회-2" value={chargeOrgRight} onChange={(e) => setChargeOrgRight(e.currentTarget.value)} className="w-[275px]" />
                </div>
            ),
        },
        [
            {
                title: { width: 'w-[210px]', title: `페이지` },
                content: <Input name="페이지" value={page} onChange={(e) => setPage(e.currentTarget.value)} />,
            },
            {
                title: { width: 'w-[210px]', title: `발행기관` },
                content: <Input name="발행기관" value={publishOrg} onChange={(e) => setPublishOrg(e.currentTarget.value)} />,
            },
        ],
        {
            title: { width: 'w-[210px]', title: `국문표준명` },
            content: <Textarea name="국문표준명" height="h-[110px]" value={standardKor} onChange={(e) => setStandardKor(e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[210px]', title: `영문표준명` },
            content: <Textarea name="영문표준명" height="h-[110px]" value={standardEng} onChange={(e) => setStandardEng(e.currentTarget.value)} />,
        },
        [
            {
                title: { width: 'w-[210px]', title: `구표준번호` },
                content: <Input name="구표준번호" defaultValue={associationStandardDetail?.releaseStd} />,
            },
            {
                title: { width: 'w-[210px]', title: `구표준 제개정일` },
                content: <Input name="구표준 제개정일" defaultValue={associationStandardDetail?.releaseDate} />,
            },
        ],
        [
            {
                title: { width: 'w-[210px]', title: `국제관련표준` },
                content: <Input name="국제관련표준" defaultValue={associationStandardDetail?.releaseIntstd} />,
            },
            {
                title: { width: 'w-[210px]', title: `구분` },
                content: (
                    <Dropdown
                        label={onChangeDropdownLabel('선택', classification)}
                        items={['재정', '개정']}
                        currentValue={classification}
                        onChangeValue={(value) => setClassification(value)}
                        className="h-[44px] w-full"
                    />
                ),
            },
        ],
        {
            title: { width: 'w-[210px]', title: `국문내용요약` },
            content: <Textarea name="국문내용요약" height="h-[110px]" value={summaryKor} onChange={(e) => setSummaryKor(e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[210px]', title: `영문내용요약` },
            content: <Textarea name="영문내용요약" height="h-[130px]" value={summaryEng} onChange={(e) => setSummaryEng(e.currentTarget.value)} />,
        },
        [
            {
                title: { width: 'w-[210px]', title: `제안초안` },
                contentClassName: `px-2.5 gap-0`,
                content: (
                    <>
                        <div className="flex items-center gap-2.5 self-stretch border-b-[1px] border-[#cdd1d0] pb-2.5">
                            <DataContent className="w-[150px] min-w-[150px]">파일</DataContent>
                            <SingleFileInput height="h-[44px]" />
                        </div>
                        <div className="flex items-center gap-2.5 self-stretch border-b-[1px] border-[#cdd1d0] py-2.5">
                            <DataContent className="w-[150px] min-w-[150px]">영문</DataContent>
                            <SingleFileInput height="h-[44px]" />
                        </div>
                        <div className="flex items-center gap-2.5 self-stretch border-b-[1px] border-[#cdd1d0] py-2.5">
                            <DataContent className="w-[150px] min-w-[150px]">원문</DataContent>
                            <SingleFileInput height="h-[44px]" />
                        </div>
                        <div className="flex items-center gap-2.5 self-stretch border-b-[1px] border-[#cdd1d0] py-2.5">
                            <DataContent className="w-[150px] min-w-[150px]">오류정정한 원문</DataContent>
                            <SingleFileInput height="h-[44px]" />
                        </div>
                        <div className="flex items-center gap-2.5 self-stretch border-b-[1px] border-[#cdd1d0] py-2.5">
                            <DataContent className="w-[150px] min-w-[150px]">영표준해설서(파일)</DataContent>
                            <SingleFileInput height="h-[44px]" />
                        </div>
                        <div className="flex flex-col gap-2.5 self-stretch pt-2.5">
                            <DataContent className="w-[150px] min-w-[150px]">표준해설(링크)</DataContent>
                            <div className="flex items-center gap-2.5 self-stretch">
                                <p className="w-[150px] min-w-[150px] text-[15px] font-normal text-[#1e2124]">링크명 : </p>
                                <Input name="링크명" />
                            </div>
                            <div className="flex items-center gap-2.5 self-stretch">
                                <p className="w-[150px] min-w-[150px] text-[15px] font-normal text-[#1e2124]">링크 : </p>
                                <Input name="링크" />
                            </div>
                        </div>
                    </>
                ),
            },
            {
                title: { width: 'w-[210px]', title: `폐지여부` },
                content: (
                    <>
                        <Dropdown
                            label={onChangeDropdownLabel('선택', isAbolition)}
                            items={['폐지', '폐지아님']}
                            currentValue={isAbolition}
                            onChangeValue={(value) => setIsAboliton(value)}
                            className="h-[44px] w-full"
                        />
                        <Textarea name="폐지여부" height="h-[397px]" />
                    </>
                ),
            },
        ],
        [
            {
                title: { width: 'w-[210px]', title: `입고일자` },
                content: <Input name="입고일자" defaultValue={associationStandardDetail?.wareDate} />,
            },
            {
                title: { width: 'w-[210px]', title: `폐지일자` },
                content: <Input name="폐지일자" defaultValue={associationStandardDetail?.disueDate} />,
            },
        ],
        {
            title: { width: 'min-w-[210px] w-[210px]', title: `표준이력` },
            content: (
                <>
                    <section className="flex flex-col gap-[15px] self-stretch">
                        <table className="table-fixed">
                            <thead className="h-12 border-t border-[#052561]">
                                <tr>
                                    {standard_history_table_columns.map((column) => {
                                        return (
                                            <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                                {column.label}
                                            </TitleTopHeadTableCell>
                                        );
                                    })}
                                </tr>
                            </thead>
                            <tbody>
                                {error_data_list.map((data, idx) => {
                                    return <TitleTopTableRowCell key={data.id + idx} data={data} columns={standard_history_table_columns} />;
                                })}
                            </tbody>
                        </table>
                    </section>
                </>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `오류정정` },
            content: (
                <>
                    <p className="text-[15px] font-normal  text-[#58616a]">‘파일명’은 ‘정정번호’로 올려주세요.</p>
                    <div className="flex w-full flex-col self-stretch border-t-[1px] border-[#052561]">
                        <div className="flex">
                            {error_table_columns.map((c) => (
                                <MultiTableThCell key={c.key} width={c.width} variant={c.variant as any}>
                                    {c.label}
                                </MultiTableThCell>
                            ))}
                        </div>
                        <div className="flex border-b-[1px] border-[#cdd1d0]">
                            {error_table_row.map((row, idx) => (
                                <MultiTableTdCell {...row} key={idx + `오류정정`} />
                            ))}
                        </div>
                    </div>
                </>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `국가표준 관련` },
            contentClassName: `px-2.5`,
            content: (
                <>
                    <div className="flex gap-[24px] border-b-[1px] border-[#cdd1d0] pb-2.5">
                        <div className="flex w-full items-center gap-2.5 self-stretch ">
                            <DataContent className="w-[150px] min-w-[150px] ">표준번호</DataContent>
                            <Input name="표준번호" />
                        </div>
                        <div className="flex w-full items-center gap-2.5 self-stretch ">
                            <DataContent className="w-[150px] min-w-[150px]">표준명</DataContent>
                            <Input name="표준명" />
                        </div>
                    </div>
                    <div className="flex gap-[24px]">
                        <div className="flex w-full items-center gap-2.5 self-stretch ">
                            <DataContent className="w-[150px] min-w-[150px]">제개정일</DataContent>
                            <FormInputCalendar name="오류정정-채택일" width="w-[503px]" />
                        </div>
                        <div className="flex w-full items-center gap-2.5 self-stretch ">
                            <DataContent className="w-[150px] min-w-[150px]">비고</DataContent>
                            <Input name="비고" />
                        </div>
                    </div>
                </>
            ),
        },
    ];
    const styles = { borderTop: `border-t-[1px] border-t-[#1E2124]` };
    return (
        <div className={cn(styles.borderTop)}>
            <TitleLeftTable data={TABLE_DATA} variant="gray" />
            {isModalOpen && <InformationCommunicationSortModal onClose={setIsModalOpen} />}
        </div>
    );
}
