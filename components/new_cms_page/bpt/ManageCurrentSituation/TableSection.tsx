'use client';
import LoadingDialog from '@/components/common/form/Loading';
import ButtonA from '@/components/new_cms/bpt/button/ButtonA';
import Modal from '@/components/new_cms/bpt/modal';
import EmailModal from '@/components/new_cms/bpt/modal/EmailModal';
import TableHeaderCell from '@/components/new_cms/bpt/table/tableA/TableHeaderCell';
import TableRowCell from '@/components/new_cms/bpt/table/tableA/TableRowCell';
import TableTitle from '@/components/new_cms/bpt/table/tableA/TableTitle';
import { FormValues } from '@/components/new_cms_page/bpt/ManageCurrentSituation/SearchSection';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { message } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';

const mockDataParticipationData = [
    {
        title: '정회원',
        values: [
            { label: '완납', value: 0 },
            { label: '미납', value: 0 },
            { label: '계', value: 0 },
        ],
    },
    {
        title: '준회원',
        values: [
            { label: '완납', value: 0 },
            { label: '미납', value: 0 },
            { label: '계', value: 0 },
        ],
    },
    {
        title: '협력회원',
        values: [
            { label: '완납', value: 0 },
            { label: '미납', value: 0 },
            { label: '계', value: 0 },
        ],
    },
    {
        title: '계',
        values: [
            { label: '완납', value: 0 },
            { label: '미납', value: 0 },
            { label: '계', value: 0 },
        ],
    },
];
const mockDataCompanyClassification = [
    {
        title: `통신사업자`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `일반업체`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `협회 및 조합`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `연구소`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `방송사`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `외국업체`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `기타`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `계`,
        values: [{ label: `계`, value: 0 }],
    },
];
const mockDataActivityStatus = [
    {
        title: `납입유예`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `투표권 상실`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `자격 정지`,
        values: [{ label: `계`, value: 0 }],
    },
    {
        title: `계`,
        values: [{ label: `계`, value: 0 }],
    },
];

type RowValue = { label: string; value: number };
type Row = { title: string; values: RowValue[] };

type Props = {
    searchValue: Partial<FormValues> | null;
};

const TableSection = ({ searchValue }: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [messageApi, contextHolder] = message.useMessage();
    const usePath = usePathname();
    const mergeRows = useCallback((mockRows: Row[], realRows: Row[] = []): Row[] => {
        // 1) 실데이터 인덱싱 (title -> (label -> value))
        const idx: Record<string, Record<string, number>> = {};
        for (const r of realRows) {
            const m: Record<string, number> = {};
            for (const v of r.values) m[v.label] = v.value;
            idx[r.title] = m;
        }

        const mockTitleSet = new Set(mockRows.map((r) => r.title));

        // 2) mock + real 병합 (동일 title/label이면 value 덮어쓰기)
        const mergedBase: Row[] = mockRows.map((row) => ({
            title: row.title,
            values: row.values.map((v) => ({
                label: v.label,
                value: idx[row.title]?.[v.label] ?? v.value,
            })),
        }));

        // 3) mock에 없는 실데이터 행 추가
        for (const r of realRows) {
            if (!mockTitleSet.has(r.title)) mergedBase.push(r);
        }

        // 4) '계' 행 계산
        const TOTAL_TITLE = '계';
        const totalRowIndex = mergedBase.findIndex((r) => r.title === TOTAL_TITLE);

        // '계' 행에 보여줄 label 결정: 기존 '계' 행의 라벨 우선, 없으면 전체 라벨의 합집합
        const totalLabels =
            totalRowIndex >= 0
                ? mergedBase[totalRowIndex].values.map((v) => v.label)
                : Array.from(
                      mergedBase
                          .filter((r) => r.title !== TOTAL_TITLE)
                          .reduce((set, r) => {
                              r.values.forEach((v) => set.add(v.label));
                              return set;
                          }, new Set<string>())
                  );

        // 라벨별 합계 계산(모든 '계'가 아닌 행을 합산)
        const sums: Record<string, number> = {};
        for (const label of totalLabels) sums[label] = 0;

        for (const r of mergedBase) {
            if (r.title === TOTAL_TITLE) continue;
            for (const v of r.values) {
                // 예상치 못한 라벨도 안전하게 합산
                if (sums[v.label] === undefined) sums[v.label] = 0;
                sums[v.label] += v.value ?? 0;
            }
        }

        const totalRow: Row = {
            title: TOTAL_TITLE,
            values: totalLabels.map((label) => ({ label, value: sums[label] ?? 0 })),
        };

        // 5) 기존 '계' 제거 후, 계산된 '계'를 맨 끝에 배치
        const withoutTotal = mergedBase.filter((r) => r.title !== TOTAL_TITLE);
        return [...withoutTotal, totalRow];
    }, []);

    const { data: rawData, isLoading } = useQuery({
        queryKey: ['participationData', { ...searchValue }],
        queryFn: async () => {
            try {
                const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/participant/statistics`, {
                    params: {
                        ...searchValue,
                    },
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    withCredentials: true,
                });
                return data.result;
            } catch (error) {
                console.error(error);
                return null;
            }
        },
    });

    const dataParticipationData = useMemo(() => {
        if (!rawData) return [];
        const { countsByParticipationType } = rawData;
        return countsByParticipationType.map((item) => ({
            title: item.participationType,
            values: [
                { label: '완납', value: item.paidCount },
                { label: '미납', value: item.unpaidCount },
                { label: '계', value: item.totalCount },
            ],
        }));
    }, [rawData]);

    const dataCompanyClassification = useMemo(() => {
        if (!rawData) return [];
        const { countsByBizType } = rawData;
        return countsByBizType.map((item) => ({
            title: item.bizType,
            values: [{ label: `계`, value: item.count }],
        }));
    }, [rawData]);

    const dataActivityStatus = useMemo(() => {
        if (!rawData) return [];
        const { countsByStatus } = rawData;
        return countsByStatus.map((item) => ({
            title: item.status,
            values: [{ label: `계`, value: item.count }],
        }));
    }, [rawData]);

    // ✅ mock과 실데이터 병합 (뷰에서 이 값들을 사용)
    const viewParticipationData = useMemo(() => mergeRows(mockDataParticipationData, dataParticipationData), [dataParticipationData, mergeRows]);

    const viewCompanyClassification = useMemo(() => mergeRows(mockDataCompanyClassification, dataCompanyClassification), [dataCompanyClassification, mergeRows]);

    const viewActivityStatus = useMemo(() => mergeRows(mockDataActivityStatus, dataActivityStatus), [dataActivityStatus, mergeRows]);

    const onOpenModal = () => {
        console.log(`openModal`);
        setIsModalOpen(true);
    };

    const onCloseModal = () => {
        setIsModalOpen(false);
    };

    const router = useRouter();
    const onMoveList = () => {
        router.push(`${usePath}/list`);
    };
    const onSaveExcel = async () => {
        try {
            messageApi.open({ type: 'loading', content: '다운로드 중입니다...', duration: 0, key: 'msg' });
            const response = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/participant/statistics/excel`, {
                responseType: 'blob',
                params: {
                    ...searchValue,
                },
                headers: {
                    'Content-Type': 'application/json',
                },
                withCredentials: true,
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', '사업참가자 현황.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);

            messageApi.open({
                type: 'success',
                content: '다운로드가 완료되었습니다.',
                key: 'msg',
                duration: 1,
            });
        } catch (error) {
            console.error('Excel download failed:', error);
            messageApi.open({ type: 'error', content: '다운로드 중 오류가 발생했습니다.', key: 'msg' });
        }
    };

    if (isLoading) {
        return <LoadingDialog isLoading={true} />;
    }

    return (
        <>
            {contextHolder}
            <div>
                <div>
                    <TableTitle title="참가 구분별">
                        <ButtonA text="엑셀 저장" icon={<img src="/cms/assets/icon/EXCEL.svg" alt="excel" />} onClick={onSaveExcel} />
                    </TableTitle>
                    <div className="flex items-center gap-3.5 self-stretch">
                        {viewParticipationData.map((row, idx) => (
                            <table key={row.title + idx} className="w-full table-fixed">
                                <thead>
                                    <tr>
                                        {/*<TableHeaderCell width="w-[384.5px]" colSpan={3}>*/}
                                        <TableHeaderCell width="w-[300%]" colSpan={3}>
                                            {row.title}
                                        </TableHeaderCell>
                                    </tr>
                                    <tr className="border-b border-l border-[#e6e8ea]">
                                        {row.values.map((cell) => (
                                            <TableRowCell key={cell.label} width="w-[128px]" type="text" text={cell.label} />
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.value + idx + '개사'} width="w-[auto]" type="link" link={`${cell.value}개사`} onClick={onMoveList} />
                                        ))}
                                    </tr>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell
                                                key={cell.value + idx + 'icon'}
                                                width="w-[auto]"
                                                type="icon"
                                                icon={<img src={`/cms/assets/icon/MAIL.svg`} alt="message" />}
                                                onClick={onOpenModal}
                                            />
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        ))}
                    </div>
                </div>
                <div>
                    <TableTitle title="업체구분별" />
                    <div className="flex items-center gap-3.5 self-stretch">
                        {viewCompanyClassification.map((row, idx) => (
                            <table key={row.title + idx} className="w-full table-fixed">
                                <thead>
                                    <tr>
                                        {/*<TableHeaderCell width="w-[185.25px]" colSpan={1}>*/}
                                        <TableHeaderCell width="w-[100%]" colSpan={1}>
                                            {row.title}
                                        </TableHeaderCell>
                                    </tr>
                                    <tr className="border-b border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.label + idx} width="w-[128px]" type="text" text={cell.label} />
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.value + idx + '개사'} width="w-[auto]" type="link" link={`${cell.value}개사`} onClick={onMoveList} />
                                        ))}
                                    </tr>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell
                                                key={cell.value + idx + 'icon'}
                                                width="w-[auto]"
                                                type="icon"
                                                icon={<img src={`/cms/assets/icon/MAIL.svg`} alt="message" />}
                                                onClick={onOpenModal}
                                            />
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        ))}
                    </div>
                </div>
                <div>
                    <TableTitle title="활동 현황별" />
                    <div className="flex items-center gap-3.5 self-stretch">
                        {viewActivityStatus.map((row, idx) => (
                            <table key={row.title + idx} className="w-[auto]">
                                <thead>
                                    <tr>
                                        <TableHeaderCell width="w-[175.25px]" colSpan={1}>
                                            {row.title}
                                        </TableHeaderCell>
                                    </tr>
                                    <tr className="border-b border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.label + idx} width="w-[128px]" type="text" text={cell.label} />
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell key={cell.value + idx + '개사'} width="w-[auto]" type="link" link={`${cell.value}개사`} onClick={onMoveList} />
                                        ))}
                                    </tr>
                                    <tr className=" border-l border-[#e6e8ea]">
                                        {row.values.map((cell, idx) => (
                                            <TableRowCell
                                                key={cell.value + idx + 'icon'}
                                                width="w-[auto]"
                                                type="icon"
                                                icon={<img src={`/cms/assets/icon/MAIL.svg`} alt="message" />}
                                                onClick={onOpenModal}
                                            />
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        ))}
                    </div>
                </div>
            </div>
            {isModalOpen && (
                <Modal width="w-[1268px]" onClose={onCloseModal} title={'메일발송'}>
                    <EmailModal onGoBack={onCloseModal} />
                </Modal>
            )}
        </>
    );
};

export default TableSection;
