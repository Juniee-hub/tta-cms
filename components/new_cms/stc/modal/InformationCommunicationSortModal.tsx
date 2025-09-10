import React, { SetStateAction } from 'react';
import { cn } from '@/lib/utils';
import Modal from '.';
import TitleTopHeadTableCell from '../table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '../table/titleTopTable/TitleTopTableRowCell';
import TitleTopMultiHeadTableCell from '../table/titleTopTable/TitleTopMultiHeadTableCell';
import TitleTopTableMultiRowCell from '../table/titleTopTable/TitleTopTableMultiRowCell';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
}

type Col = {
    key: string;
    label: string;
    width: string;
    className?: string;
    variant?: string;
    innerClassName?: string;
    textClassName?: string;
    colSpan?: number;
    children?: Col[];
};

export default function InformationCommunicationSortModal({ onClose }: Props) {
    const Content = () => {
        const columns: Col[] = [
            { key: 'functionDomain', label: '기능 Domain', width: 'w-full', className: `text-right`, variant: `deepGray`, innerClassName: `justify-end`, colSpan: 2 },
            { key: 'technology', label: '기반기술', width: 'w-full', className: `text-center`, variant: `lightGray`, colSpan: 4 },
            { key: 'wirelessCommunication', label: '전파/무선통신', width: 'w-[124px]', className: `text-center`, variant: `lightGray`, colSpan: 2 },
            { key: 'wireCommunication', label: '전송/유선통신', width: 'w-full', className: `text-center`, variant: `lightGray`, colSpan: 3 },
            { key: 'service', label: 'IT Application 및 서비스 운영', width: 'w-full', className: `text-center`, variant: `lightGray`, colSpan: 2 },
        ];

        const subColumnClassName = `font-bold text-[12px]  text-center text-[#052561]`;

        const subColumns = [
            { key: 'Technology Domain', label: 'Technology Domain', width: 'w-full', variant: `deepBlue`, innerClassName: `justify-start`, colSpan: 2 },
            { key: '요소기술', label: '요소기술', width: 'w-full', className: `text-center`, variant: `lightGray`, textClassName: subColumnClassName },
            { key: '단말기술', label: '단말기술', width: 'w-[124px]', className: `text-center`, variant: `lightGray`, textClassName: subColumnClassName },
            { key: '정보보호', label: '정보보호', width: 'w-full', className: `text-center`, variant: `lightGray`, textClassName: subColumnClassName },
            { key: '시험기술', label: '시험기술', width: 'w-full', className: `text-center`, variant: `lightGray`, textClassName: subColumnClassName },
            { key: '무선통신', label: '무선통신', width: 'w-full', className: `text-center`, variant: `lightGray`, textClassName: subColumnClassName },
            { key: '방송기술', label: '방송기술', width: 'w-full', className: `text-center`, variant: `lightGray`, textClassName: subColumnClassName },
            { key: '전송/선로기술', label: '전송/선로기술', width: 'w-full', className: `text-center`, variant: `lightGray`, textClassName: subColumnClassName },
            { key: '교환망기술', label: '교환망기술', width: 'w-full', className: `text-center`, variant: `lightGray`, textClassName: subColumnClassName },
            { key: '지능망기술', label: '지능망기술', width: 'w-full', className: `text-center`, variant: `lightGray`, textClassName: subColumnClassName },
            { key: 'S/W 및 데이터 응용', label: 'S/W 및 데이터 응용', width: 'w-full', className: `text-center`, variant: `lightGray`, textClassName: subColumnClassName },
            { key: '서비스운영/QoS', label: '서비스운영/QoS', width: 'w-full', className: `text-center`, variant: `lightGray`, textClassName: subColumnClassName },
        ];
        const bodyLeafColumns: Col[] = [
            { key: 'techSection', label: '', width: 'w-[170px]' }, // A.공통(왼쪽 파란 큰 셀) — 이번 예시에서는 omit 처리
            { key: 'techDomain', label: '', width: 'w-[220px]' }, // 임베디드S/W 등
            ...subColumns.slice(1).map((c) => ({ key: c.key, label: c.label, width: c.width || 'w-auto' })),
        ];
        const sectionGroup = {
            section: 'A.공통',
            domains: ['임베디드S/W', 'SoC/IC카드', '망관리', '보안', 'S/W 컴포넌트/프로세스', '메타데이터', '데이터교환 및 관리', '공공재난통신(TRS)', 'IMT'],
        };
        const rows = sectionGroup.domains.map((domain, i) => ({
            id: `row-${i + 1}`,
            techSection: sectionGroup.section, // 실제 값은 있지만 이번엔 omitKeys로 빼고 rowSpan td로 대체
            techDomain: domain,
            요소기술: '',
            단말기술: '',
            정보보호: '',
            시험기술: '',
            무선통신: '',
            방송기술: '',
            '전송/선로기술': '',
            교환망기술: '',
            지능망기술: '',
            'S/W 및 데이터 응용': '',
            '서비스운영/QoS': '',
        }));

        const mockDataWithId = rows.map((item, idx) => ({
            ...item,
            id: '0' + idx,
        }));
        const spanCount = rows.length;
        const styles = {
            ctn: ``,
        };
        return (
            <table className=" table-fixed border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <TitleTopMultiHeadTableCell
                                key={column.key}
                                keyName={column.key}
                                width={column.width}
                                variant={column.variant}
                                innerClassName={column.innerClassName}
                                colSpan={column.colSpan}
                            >
                                {column.label}
                            </TitleTopMultiHeadTableCell>
                        ))}
                    </tr>
                    <tr>
                        {subColumns.map((column) => (
                            <TitleTopMultiHeadTableCell
                                textClassName={column.textClassName}
                                key={column.key}
                                keyName={column.key}
                                width={column.width}
                                variant={column.variant}
                                innerClassName={column.innerClassName}
                                colSpan={column.colSpan}
                            >
                                {column.label}
                            </TitleTopMultiHeadTableCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {mockDataWithId.map((row, idx) => {
                        // 첫 번째 행만 "A.공통" rowSpan 셀을 수동 삽입
                        const leading =
                            idx === 0
                                ? [
                                      {
                                          key: 'techSection-rowspan',
                                          node: (
                                              <td
                                                  rowSpan={spanCount}
                                                  className="border-r border-[#E6E8EA] bg-[#f6f8fb] px-5 align-top text-[14px] font-semibold text-[#1e2124]"
                                                  style={{ width: '170px' }}
                                              >
                                                  {row.techSection}
                                              </td>
                                          ),
                                      },
                                  ]
                                : undefined;

                        return (
                            <TitleTopTableMultiRowCell
                                key={row.id}
                                data={row}
                                columns={bodyLeafColumns as any}
                                /** techSection은 rowSpan 셀로 대체했으니 모든 행에서 제외 */
                                omitKeys={['techSection']}
                                /** 첫 행에서만 rowSpan td 삽입 */
                                leadingCells={leading}
                            />
                        );
                    })}
                </tbody>
            </table>
        );
    };

    return <Modal title="정보통신기술표준 분류체계" onClose={onClose} width="w-[1268px]" content={<Content />} />;
}
