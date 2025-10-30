'use client';

import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { Dispatch, SetStateAction, useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    setCommittee: Dispatch<SetStateAction<string>>;
}

type FormValues = {
    keyword: string; // -> params.schMemberNm 로 매핑
};

type MemberItem = {
    name: string;
    affiliation: string;
};

type ServerResponse = {
    list: MemberItem[];
    totalCount?: number;
};

const baseMockData = { name: '이름', affiliation: '소속' };
const mockData: MemberItem[] = Array.from({ length: 5 }, () => ({ ...baseMockData }));

const keyMappingData = {
    name: '이름',
    affiliation: '소속',
};

const CommitteeSearchModalContent = ({ isOpen, onClose, setCommittee }: Props) => {
    const { control, handleSubmit, watch, reset } = useForm<FormValues>({
        defaultValues: { keyword: '' },
    });

    const keyword = watch('keyword');

    const { data, isLoading, isFetching } = useQuery({
        queryKey: ['committeeMember', { keyword }],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/write/committeeSearch`, {
                params: { size: 9999, schMemberNm: keyword?.trim() ?? '' },
            });
            // 서버 응답 구조에 맞춰 매핑 (예시)
            const result = data?.result ?? {};
            const list: MemberItem[] = (result.items ?? []).map((it: any) => ({
                name: it?.adminNm ?? it?.memberName ?? '이름',
                affiliation: it?.adminOrg ?? it?.orgName ?? '소속',
            }));
            return { list } as ServerResponse;
        },
    });

    useEffect(() => {
        document.addEventListener('keydown', (e: KeyboardEvent) => {
            e.key === 'Escape' && onClose();
        });

        return document.removeEventListener('keydown', (e: KeyboardEvent) => {
            e.key === 'Escape' && onClose();
        });
    }, [onClose]);

    const rows: MemberItem[] = useMemo(() => {
        const fromServer = data?.list ?? [];
        return fromServer.length > 0 ? fromServer : [];
    }, [data?.list]);

    const onSearch = () => {
        // 별도 상태는 없고, queryKey가 바뀌므로 자동 재요청
        // 필요 시 reset({ keyword: '' }) 등으로 초기화 가능
    };

    const onNameClick = (value: string) => {
        setCommittee(value);
        onClose();
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="위원 검색">
            {/* 검색영역 */}
            <section className="flex flex-col gap-2 bg-[#ECF2FE] p-[16px_10px] text-[15px] font-bold *:gap-[10px]">
                <form className="flex w-[850px] items-center" onSubmit={handleSubmit(onSearch)}>
                    <Controller name="keyword" control={control} render={({ field }) => <Input {...field} name="keyword" className="w-[360px]" placeholder="검색어를 입력하세요." />} />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" type="submit" className="ml-2" disabled={isFetching}>
                        {isFetching ? '검색중…' : '검색'}
                    </Button>
                </form>
            </section>

            {/* 결과영역 */}
            <section className="mt-6 grid max-h-[60vh] w-full grid-cols-2 flex-col flex-wrap overflow-y-auto border-t border-[#052561]">
                {isLoading && <div className="col-span-2 p-6 text-center text-sm text-gray-500">로딩 중…</div>}

                {!isLoading && rows.length === 0 && <div className="col-span-2 p-6 text-center text-sm text-gray-500">검색 결과가 없습니다.</div>}

                {rows?.map((data, idx) =>
                    Object.entries(data).map(([key, value]) => (
                        <div className="flex h-12 border-b border-[#CDD1D0] *:px-6 *:py-[10px]" key={`${idx}-${key}`}>
                            <h3 className="w-[180px] bg-[#ECF2FE] text-center font-semibold text-[#052561]">{keyMappingData[key as keyof typeof keyMappingData]}</h3>
                            {key === 'name' ? (
                                <p className="w-full cursor-pointer text-ellipsis font-medium" onClick={() => onNameClick(String(value))} title={String(value)}>
                                    {String(value)}
                                </p>
                            ) : (
                                <p className="w-full text-ellipsis font-medium" title={String(value)}>
                                    {String(value)}
                                </p>
                            )}
                        </div>
                    ))
                )}
            </section>

            <section className="mt-6 flex justify-center">
                <Button width="w-[108px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
            </section>
        </ModalLayout>
    );
};

export default CommitteeSearchModalContent;
