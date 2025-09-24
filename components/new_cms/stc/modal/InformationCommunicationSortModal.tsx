import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import { useId } from 'react';
import Modal from '.';
import MultiTableThCell from '../table/multi/MultiTableThCell';
import MultiTableTdCell from '../table/multi/MultiTableTdCell';
import { generateKey, generateKeyPair } from 'crypto';
interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

type Variant = 'default' | 'lightBlue' | 'blue' | 'deepBlue' | 'lightGray' | 'deepGray';

type Col = {
    key: string;
    label: string;
    width?: string;
    className?: string;
    variant?: Variant;
    innerClassName?: string;
    textClassName?: string;
    colSpan?: number;
    children?: Col[];
};

export default function InformationCommunicationSortModal({ onClose }: Props) {
    const id = useId();
    const Content = () => {
        const widths = {
            기능_Domain: `min-w-[286px]`,
            기반기술: `w-[269.5px]`,
            기반기술_cell: `w-[calc(269.5px/4)]`,
            전파_무선통신: 'w-[124px]',
            전파_무선통신_cell: 'w-[calc(124px/2)]',
            전송_유선통신: 'w-[269.5px]',
            전송_유선통신_cell: 'w-[calc(269.5px/3)]',
            IT: 'w-[279px]',
            IT_cell: 'w-[calc(279px/2)]',
        };

        const columns: Col[] = [
            { key: 'functionDomain', label: '기능 Domain', width: widths.기능_Domain, variant: 'deepGray', innerClassName: 'justify-end', colSpan: 2 },
            { key: 'technology', label: '기반기술', width: widths.기반기술, variant: 'lightGray', colSpan: 4 },
            { key: 'wirelessCommunication', label: '전파/무선통신', width: widths.전파_무선통신, variant: 'lightGray', colSpan: 2 },
            { key: 'wireCommunication', label: '전송/유선통신', width: widths.전송_유선통신, variant: 'lightGray', colSpan: 3 },
            { key: 'service', label: 'IT Application 및 서비스 운영', width: widths.IT, variant: 'lightGray', colSpan: 2 },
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
        ];

        const sectionGroup = [
            {
                section: 'A.공통',
                domains: ['임베디드S/W', 'SoC/IC카드', '망관리', '보안', 'S/W 컴포넌트/프로세스', '메타데이터', '데이터교환 및 관리', '공공재난통신(TRS)'],
            },
            {
                section: 'B.이동\n통신',
                domains: ['WiBro(MBWA)', '이동전화서비스', '모바일응용'],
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
                group: { variant: `blue`, children: sectionGroup.section, width: `w-[90px] min-w-[90px]`, className: `h-auto` },
                groupItem: sectionGroup.domains.map((domain) => ({
                    title: { variant: `lightBlue`, children: domain, width: `w-[calc(286px_-_90px)]` },
                    content: [
                        { variant: `default`, children: '', width: widths.기반기술_cell },
                        { variant: `default`, children: '', width: widths.기반기술_cell },
                        { variant: `default`, children: '', width: widths.기반기술_cell },
                        { variant: `default`, children: '', width: widths.기반기술_cell },
                        { variant: `default`, children: '', width: widths.전파_무선통신_cell },
                        { variant: `default`, children: '', width: widths.전파_무선통신_cell },
                        { variant: `default`, children: '', width: widths.전송_유선통신_cell },
                        { variant: `default`, children: '', width: widths.전송_유선통신_cell },
                        { variant: `default`, children: '', width: widths.전송_유선통신_cell },
                        { variant: `default`, children: '', width: widths.IT_cell },
                        { variant: `default`, children: '', width: widths.IT_cell },
                    ],
                })),
            }));
        }

        const styles = {
            ctn: `w-full border-t border-[#052561] shadow-[0_4px_14px_0_rgba(0,0,0,0.05)]`,
            row: `flex items-stretch`,
            contentCtn: `flex flex-col self-stretch`,
            borderBottom: `flex border-b border-[#E6E8EA] last:border-b-0`,
        };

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
                </div>
            </div>
        );
    };

    const Bottom = () => {
        return <></>;
    };

    return <Modal title="정보통신기술표준 분류체계" onClose={onClose} width="w-[1268px]" content={<Content />} bottom={<Bottom />} />;
}
