'use client';

import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { useIsoCmsCommonApi } from '../common/api';

interface Props {
    searchState: SearchType;
    onSubmit: (searchState: SearchType) => void;
    cmtType: 'A' | 'B' | 'C'; // 위원회 타입 (A: JTC1, B: ISO, C: IEC)
}

const SearchSection = ({ searchState, onSubmit, cmtType }: Props) => {
    const [localSearchState, setLocalSearchState] = useState<SearchType>(searchState);
    const { getCommitteeList } = useIsoCmsCommonApi();

    // 전문위원회 목록 조회 - api/v1/ISO/cms/isoCmsCommon/GetCommitteeList 사용
    // cmtType은 필수 파라미터이므로 반드시 전달해야 함
    const { data: committeeData } = useQuery({
        queryKey: ['committeeList', 'outline', cmtType],
        queryFn: async () => {
            const result = await getCommitteeList({
                cmtType: cmtType, // 필수 파라미터
                page: 0,
                size: 1000, // 충분히 큰 값으로 모든 목록 가져오기
            });
            return result.list || [];
        },
        enabled: !!cmtType, // cmtType이 있을 때만 실행
    });

    // 드롭다운 아이템 생성 (전체 포함) - 문자열 배열로 변환
    const committeeItems = [
        '전체',
        ...(committeeData
            ?.map((item) => item.cmtName || '')
            .filter((name) => name.trim() !== '') || []),
    ];

    useEffect(() => {
        setLocalSearchState(searchState);
    }, [searchState]);

    const handleSubmit = () => {
        onSubmit(localSearchState);
    };

    const labelHandler = (value: string, label: string) => {
        if (!value || value === '전체' || value === '') {
            return label;
        }
        return `${value}`;
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                <Dropdown
                    label={labelHandler(localSearchState.specializedCommittee, '전문위원회')}
                    width="w-[250px]"
                    items={committeeItems}
                    currentValue={localSearchState.specializedCommittee || '전체'}
                    onChangeValue={(value) =>
                        setLocalSearchState((prev) => ({
                            ...prev,
                            specializedCommittee: value,
                        }))
                    }
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                <Input
                    name="searchKeyword"
                    placeholder="검색어를 입력하세요."
                    className="flex-[1_0_0]"
                    value={localSearchState.searchKeyword}
                    onChange={(e) =>
                        setLocalSearchState((prev) => ({
                            ...prev,
                            searchKeyword: e.target.value,
                        }))
                    }
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSubmit();
                        }
                    }}
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={handleSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
