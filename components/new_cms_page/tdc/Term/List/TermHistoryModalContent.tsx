'use client';
import LoadingDialog from '@/components/common/form/Loading';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import _ from 'lodash';
import { useEffect } from 'react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    historyTermNumber: string;
}
const keyMappingData = {
    termNumber: { title: '번호', width: 'w-[132px]' },
    state: { title: '상태', width: 'w-[120px]' },
    koTitle: { title: '국문 표제어', width: 'w-[160px]' },
    enTitle: { title: '영문 표제어', width: 'w-[300px]' },
    abbreviation: { title: '약어', width: 'w-[132px]' },
    mainCategory: { title: '대분류', width: 'w-[120px]' },
    date: { title: '날짜', width: 'w-[132px]' },
    committee: { title: '위원', width: 'w-[132px]' },
};

const TermHistoryModalContent = ({ isOpen, onClose, historyTermNumber }: Props) => {
    const enabled = !_.isEmpty(historyTermNumber);

    const { data: historyData, isLoading } = useQuery({
        queryKey: ['termHistory', historyTermNumber],
        queryFn: async () => {
            const { data } = await axios(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/history/details`, {
                params: {
                    wordSeqs: historyTermNumber,
                },
            });
            return data.result.items;
        },
        select: (data) => {
            return data.map((item) => {
                return {
                    termNumber: item.wordSeq,
                    state: item.wordStatusCdNm,
                    koTitle: item.korSubject,
                    enTitle: item.engSubject,
                    abbreviation: item.shtSubject,
                    mainCategory: item.divBigCdNm,
                    date: dayjs(item.setDate).format('YYYY-MM-DD'),
                    committee: item.memberNm,
                };
            });
        },
        enabled,
        refetchOnWindowFocus: false,
        refetchOnMount: true,
    });

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [onClose]);

    if (enabled && isLoading) return <LoadingDialog isLoading={true} />;
    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="이력조회">
            <div className="border-t border-[#052561]" />
            <table>
                <thead>
                    <tr>
                        {Object.entries(keyMappingData).map(([key, value]) => (
                            <th key={key} className={`${value.width} border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-bold text-[#052561]`}>
                                {value.title}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {historyData &&
                        historyData.length > 0 &&
                        historyData?.map((data) => (
                            <tr key={data.termNumber}>
                                {Object.entries(data).map(([key, value]) => {
                                    return (
                                        <td key={key} className="border-r border-[#E6E8EA] px-5 py-[10px] text-center text-[15px]">
                                            {value?.toString()}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                </tbody>
            </table>
        </ModalLayout>
    );
};

export default TermHistoryModalContent;
