import { SearchType } from '.';
import React from 'react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useId } from 'react';
import MultiTableThCell from '@/components/new_cms/stc/table/multi/MultiTableThCell';
import MultiTableTdCell from '@/components/new_cms/stc/table/multi/MultiTableTdCell';
import StandardStatisticsDetailModal from '@/components/new_cms/stc/modal/StandardStatisticsDetailModal';

interface Props {
    searchState: SearchType;
}

const TableSection = ({ searchState }: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const id = useId();

    type Col = {
        key: string;
        label: string;
        width?: string;
        className?: string;
        variant?: string;
        innerClassName?: string;
        textClassName?: string;
        colSpan?: number;
        children?: Col[];
    };

    function handleModalOpen() {
        setIsModalOpen(true);
    }

    const SortTable = () => {
        const widths = {
            기능_Domain: `min-w-[330px]`,
            기반기술: `w-[330px]`,
            기반기술_cell: `w-[calc(330px/4)]`,
            전파_무선통신: 'w-[124px]',
            전파_무선통신_cell: 'w-[calc(124px/2)]',
            전송_유선통신: 'w-[330px]',
            전송_유선통신_cell: 'w-[calc(330px/3)]',
            IT: 'w-[279px]',
            IT_cell: 'w-[calc(279px/2)]',
            합계: 'w-[186px]',
            합계_cell: 'w-[calc(186px/2)]',
        };

        const styles = {
            ctn: `w-full border-t border-[#052561] shadow-[0_4px_14px_0_rgba(0,0,0,0.05)]`,
            row: `flex items-stretch`,
            contentCtn: `flex flex-col self-stretch`,
            borderBottom: `flex border-b border-[#E6E8EA] last:border-b-0`,
            text: `font-normal text-[15px] text-center cursor-pointer`,
            blue: `text-[#0B50D0]`,
        };

        const columns: Col[] = [
            { key: 'functionDomain', label: '기능 Domain', width: widths.기능_Domain, variant: 'deepGray', innerClassName: 'justify-end', colSpan: 2 },
            { key: 'technology', label: '기반기술', width: widths.기반기술, variant: 'lightGray', colSpan: 4 },
            { key: 'wirelessCommunication', label: '전파/무선통신', width: widths.전파_무선통신, variant: 'lightGray', colSpan: 2 },
            { key: 'wireCommunication', label: '전송/유선통신', width: widths.전송_유선통신, variant: 'lightGray', colSpan: 3 },
            { key: 'service', label: 'IT Application 및 서비스 운영', width: widths.IT, variant: 'lightGray', colSpan: 2 },
            { key: '합계', label: '합계', width: widths.합계, variant: 'darkBlue', colSpan: 2 },
        ];

        const subColumnClassName = `font-bold text-[12px] justify-center text-[#052561]`;

        const subColumns: Col[] = [
            { key: 'Technology Domain', label: 'Technology Domain', width: widths.기능_Domain, variant: 'deepBlue', innerClassName: 'justify-start' },

            { key: '요소기술', label: '요소기술', width: widths.기반기술_cell, variant: 'lightGray', textClassName: subColumnClassName },
            { key: '단말기술', label: '단말기술', width: widths.기반기술_cell, variant: 'lightGray', textClassName: subColumnClassName },
            { key: '정보보호', label: '정보보호', width: widths.기반기술_cell, variant: 'lightGray', textClassName: subColumnClassName },
            { key: '시험기술', label: '시험기술', width: widths.기반기술_cell, variant: 'lightGray', textClassName: subColumnClassName },

            { key: '무선통신', label: '무선통신', width: widths.전파_무선통신_cell, variant: 'lightGray', textClassName: subColumnClassName },
            { key: '방송기술', label: '방송기술', width: widths.전파_무선통신_cell, variant: 'lightGray', textClassName: subColumnClassName },

            { key: '전송/선로기술', label: '전송/선로기술', width: widths.전송_유선통신_cell, variant: 'lightGray', textClassName: subColumnClassName },
            { key: '교환망기술', label: '교환망기술', width: widths.전송_유선통신_cell, variant: 'lightGray', textClassName: subColumnClassName },
            { key: '지능망기술', label: '지능망기술', width: widths.전송_유선통신_cell, variant: 'lightGray', textClassName: subColumnClassName },

            { key: 'S/W 및 데이터 응용', label: 'S/W 및 데이터 응용', width: widths.IT_cell, variant: 'lightGray', textClassName: subColumnClassName },
            { key: '서비스운영/QoS', label: '서비스운영/QoS', width: widths.IT_cell, variant: 'lightGray', textClassName: subColumnClassName },

            { key: '소분류', label: '소분류', width: widths.합계_cell, variant: 'deepBlue', textClassName: subColumnClassName },
            { key: '대분류', label: '대분류', width: widths.합계_cell, variant: 'deepBlue', textClassName: subColumnClassName },
        ];

        const sectionGroup = [
            {
                section: 'A.공통',
                domains: ['임베디드S/W', 'SoC/IC카드', '망관리', '보안', 'S/W 컴포넌트/프로세스', '메타데이터', '데이터교환 및 관리', '공공재난통신(TRS)'],
            },
            {
                section: 'B.이동\n통신',
                domains: ['IMT', 'WiBro(MBWA)', '이동전화서비스', '모바일응용'],
            },
            {
                section: 'C.방송',
                domains: ['지상파방송서비스', 'DMB', '디지털방송서비스', 'CATV', 'IPTV'],
            },
            {
                section: 'D.무선\n통신',
                domains: ['WLAN', 'WPAN/WBAN'],
            },
            {
                section: 'E.유선망',
                domains: ['PSTN', 'N-ISDN', 'Xdsl', '광통신', '구내통신', '이더넷'],
            },
            {
                section: 'F.Bcn',
                domains: ['BcN', 'IPv4/IPv6', '미래인터넷'],
            },
            {
                section: 'G. u-\nComputing',
                domains: ['ITS/NGIS', 'LBS', '가시광', '디지털 홈', 'RFID/USN', 'Telematics', 'U-health', '그리드', '사물인터넷'],
            },
            {
                section: 'H.인터넷\n응용',
                domains: ['웹서비스', '워크플로우', '멀티미디어 응용', 'VolP', '전자거래', '인터넷프로토콜'],
            },
            {
                section: 'I.기타',
                domains: ['기타'],
            },
            {
                section: 'J.인터넷\n응용서비스',
                domains: ['웹서비스', '워크플로우'],
            },
        ];

        function createRowGroups(sectionGroups, widths) {
            return sectionGroups.map((sectionGroup) => ({
                group: { variant: `blue`, children: sectionGroup.section, width: `w-[90px]`, className: `h-auto` },
                groupItem: sectionGroup.domains.map((domain) => ({
                    title: { variant: `lightBlue`, children: domain, width: `w-[calc(330px_-_90px)]` },
                    content: [
                        {
                            variant: `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.기반기술_cell,
                        },
                        {
                            variant: `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.기반기술_cell,
                        },
                        {
                            variant: `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.기반기술_cell,
                        },
                        {
                            variant: `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.기반기술_cell,
                        },
                        {
                            variant: `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.전파_무선통신_cell,
                        },
                        {
                            variant: `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.전파_무선통신_cell,
                        },
                        {
                            variant: `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.전송_유선통신_cell,
                        },
                        {
                            variant: `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.전송_유선통신_cell,
                        },
                        {
                            variant: `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.전송_유선통신_cell,
                        },
                        {
                            variant: `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.IT_cell,
                        },
                        {
                            variant: `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.IT_cell,
                        },
                        {
                            variant: `blue`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.합계_cell,
                        },
                    ],
                })),
            }));
        }

        const rowGroup = createRowGroups(sectionGroup, widths);

        return (
            <div className={cn(styles.ctn)}>
                <div className={cn(styles.borderBottom)}>
                    {columns.map((c) => (
                        <MultiTableThCell key={c.key} width={c.width} variant={c.variant as any} innerClassName={c.innerClassName}>
                            {c.label}
                        </MultiTableThCell>
                    ))}
                </div>
                <div className={cn(styles.borderBottom)}>
                    {subColumns.map((c, idx) => {
                        if (idx === 0) {
                            return (
                                <MultiTableThCell key={c.key} width={c.width} variant={c.variant as any} innerClassName={c.innerClassName}>
                                    {c.label}
                                </MultiTableThCell>
                            );
                        } else {
                            return (
                                <MultiTableThCell key={c.key} width={c.width} variant={c.variant as any} textClassName={c.textClassName} innerClassName={c.innerClassName}>
                                    {c.label}
                                </MultiTableThCell>
                            );
                        }
                    })}
                </div>

                <div>
                    {rowGroup.map((g, idx) => (
                        <div className={cn(styles.borderBottom, styles.row)} key={idx + id}>
                            <MultiTableTdCell {...g.group} />
                            <div className={cn(styles.contentCtn)}>
                                {g.groupItem.map((r, idx) => (
                                    <div className={cn(styles.row, styles.borderBottom)} key={idx + id}>
                                        <MultiTableTdCell {...r.title} />
                                        {r.content.map((c, idx) => (
                                            <MultiTableTdCell {...c} key={idx + id} />
                                        ))}
                                    </div>
                                ))}
                            </div>
                            <MultiTableTdCell variant="blue" width={widths.합계_cell} className="h-auto">
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            </MultiTableTdCell>
                        </div>
                    ))}
                </div>
            </div>
        );
    };
    const CodeTable = () => {
        const widths = {
            분야: `w-[640px]`,
            대분류: `w-[270px]`,
            중분류: 'w-[370px]',
            준거표준별: 'w-[752px]',
            준거표준별_cell: 'w-[calc(752px/4)]',
            계: 'w-[188px]',
        };

        const styles = {
            ctn: `w-full border-t border-[#052561] shadow-[0_4px_14px_0_rgba(0,0,0,0.05)]`,
            row: `flex items-stretch`,
            contentCtn: `flex flex-col self-stretch`,
            borderBottom: `flex border-b border-[#E6E8EA] last:border-b-0`,
            text: `font-normal text-[15px] text-center`,
            blue: `text-[#0B50D0]`,
        };

        const columns: Col[] = [
            { key: '분야', label: '분야', width: widths.분야, variant: 'lightGray', colSpan: 2 },
            { key: '준거표준별', label: '준거표준별', width: widths.준거표준별, variant: 'lightGray', colSpan: 4 },
            { key: '계', label: '계', width: widths.계, variant: 'deepBlue', colSpan: 1 },
        ];

        const subColumns: Col[] = [
            { key: '대분류', label: '대분류', width: widths.대분류, variant: 'lightGray' },
            { key: '중분류', label: '중분류', width: widths.중분류, variant: 'lightGray' },
            { key: '고유표준', label: '고유표준', width: widths.준거표준별_cell, variant: 'lightGray' },
            { key: 'ITU-T,R', label: 'ITU-T,R', width: widths.준거표준별_cell, variant: 'lightGray' },
            { key: 'ISO', label: 'ISO', width: widths.준거표준별_cell, variant: 'lightGray' },
            { key: '기타', label: '기타', width: widths.준거표준별_cell, variant: 'lightGray' },
            { key: '', label: '', width: widths.계, variant: 'blue' },
        ];

        const sectionGroup = [
            {
                section: '전기통신부분',
                domains: ['통신망분야', '전송기술분야', '선로기술분야', '단말기술분야', '전기통신기반분야', '소계'],
            },
            {
                section: '전파통신부문',
                domains: ['전파통신기술분야', '방송기술분야', '무선단말분야', 'IMT분야', '소계'],
            },
            {
                section: '정보기술부문',
                domains: ['통신망응용서비스분야', '공통기반기술분야', '전산망기술분야', 'S/W분야', '정보보호분야', '소계'],
            },
        ];

        function createRowGroups(sectionGroups, widths) {
            return sectionGroups.map((sectionGroup) => ({
                group: { variant: `deepBlue`, children: sectionGroup.section, width: widths.대분류, className: `h-auto` },
                groupItem: sectionGroup.domains.map((domain) => ({
                    title: { variant: domain === '소계' ? 'blue' : `lightBlue`, children: domain, width: widths.중분류 },
                    content: [
                        {
                            variant: domain === '소계' ? 'blue' : `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.준거표준별_cell,
                        },
                        {
                            variant: domain === '소계' ? 'blue' : `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.준거표준별_cell,
                        },
                        {
                            variant: domain === '소계' ? 'blue' : `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.준거표준별_cell,
                        },
                        {
                            variant: domain === '소계' ? 'blue' : `default`,
                            children: (
                                <p className={cn(styles.text)} onClick={handleModalOpen}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.준거표준별_cell,
                        },
                        {
                            variant: 'blue',
                            children: (
                                <p className={cn(styles.text, 'font-bold')}>
                                    <span className={cn(styles.blue)}>00</span>
                                    <span>(00)</span>
                                </p>
                            ),
                            width: widths.계,
                        },
                    ],
                })),
            }));
        }

        const rowGroup = createRowGroups(sectionGroup, widths);

        return (
            <div className={cn(styles.ctn)}>
                <div className={cn(styles.borderBottom)}>
                    {columns.map((c) => (
                        <MultiTableThCell key={c.key} width={c.width} variant={c.variant as any} innerClassName={c.innerClassName}>
                            {c.label}
                        </MultiTableThCell>
                    ))}
                </div>
                <div className={cn(styles.borderBottom)}>
                    {subColumns.map((c, idx) => {
                        if (idx === 0) {
                            return (
                                <MultiTableThCell key={c.key} width={c.width} variant={c.variant as any} innerClassName={c.innerClassName}>
                                    {c.label}
                                </MultiTableThCell>
                            );
                        } else {
                            return (
                                <MultiTableThCell key={c.key} width={c.width} variant={c.variant as any} textClassName={c.textClassName} innerClassName={c.innerClassName}>
                                    {c.label}
                                </MultiTableThCell>
                            );
                        }
                    })}
                </div>

                <div>
                    {rowGroup.map((g, idx) => (
                        <div className={cn(styles.borderBottom, styles.row)} key={idx + id}>
                            <MultiTableTdCell {...g.group} />
                            <div className={cn(styles.contentCtn)}>
                                {g.groupItem.map((r, idx) => (
                                    <div className={cn(styles.row, styles.borderBottom)} key={idx + id}>
                                        <MultiTableTdCell {...r.title} />
                                        {r.content.map((c, idx) => (
                                            <MultiTableTdCell {...c} key={idx + id} />
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    <div className={'flex'}>
                        <MultiTableTdCell variant="darkBlue" width={widths.분야}>
                            계
                        </MultiTableTdCell>
                        <MultiTableTdCell variant="blue" width={widths.준거표준별_cell}>
                            <p className={cn(styles.text, 'font-bold')}>
                                <span className={cn(styles.blue)}>00</span>
                                <span>(00)</span>
                            </p>
                        </MultiTableTdCell>
                        <MultiTableTdCell variant="blue" width={widths.준거표준별_cell}>
                            <p className={cn(styles.text, 'font-bold')}>
                                <span className={cn(styles.blue)}>00</span>
                                <span>(00)</span>
                            </p>
                        </MultiTableTdCell>
                        <MultiTableTdCell variant="blue" width={widths.준거표준별_cell}>
                            <p className={cn(styles.text, 'font-bold')}>
                                <span className={cn(styles.blue)}>00</span>
                                <span>(00)</span>
                            </p>
                        </MultiTableTdCell>
                        <MultiTableTdCell variant="blue" width={widths.준거표준별_cell}>
                            <p className={cn(styles.text, 'font-bold')}>
                                <span className={cn(styles.blue)}>00</span>
                                <span>(00)</span>
                            </p>
                        </MultiTableTdCell>
                        <MultiTableTdCell variant="blue" width={widths.계}>
                            <p className={cn(styles.text, 'font-bold')}>
                                <span className={cn(styles.blue)}>00</span>
                                <span>(00)</span>
                            </p>
                        </MultiTableTdCell>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <>
            <div>
                {searchState.statisticDateRangeSort === '통계구분(분류체계별)' && <SortTable />}
                {searchState.statisticDateRangeSort === '통계구분(분류코드별)' && <CodeTable />}
                {searchState.statisticDateRangeSort === '통계구분(전체)' && (
                    <>
                        <SortTable />
                        <CodeTable />
                    </>
                )}
            </div>
            {isModalOpen && <StandardStatisticsDetailModal onClose={setIsModalOpen} searchState={searchState} />}
        </>
    );
};

export default TableSection;
