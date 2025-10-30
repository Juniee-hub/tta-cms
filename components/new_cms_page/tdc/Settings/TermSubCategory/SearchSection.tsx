'use client';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { Select } from 'antd';
import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
}

const SearchSection = ({ searchState, onSearchChange }: Props) => {
    const { data: bigCategory } = useQuery({
        queryKey: ['termStatus', 'bigCategory'],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/dropdown/bigCategory`);
            return data.result.items as Array<{ code: string; codeName: string }>;
        },
        select: (items) => items.map(({ code, codeName }) => ({ value: code, label: codeName })),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                <Select
                    className="h-[44px] w-[180px]"
                    allowClear={true}
                    placeholder={'대분류를 선택합니다'}
                    value={searchState.category}
                    onChange={(value) => onSearchChange('category', value)}
                    options={bigCategory}
                    defaultValue="전체"
                />
                {/*<Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>*/}
                {/*    검색*/}
                {/*</Button>*/}
            </div>
        </section>
    );
};

export default SearchSection;
