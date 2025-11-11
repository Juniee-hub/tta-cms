import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchContainer, SearchInnerContainer, SearchBar } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Button from '@/components/ui/new-cms/Button';
import Label from '@/components/new_cms/common/form/Label';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { findClosestNumber } from '@mantine/core';


function handleMakeYeardDropDownItems() {
    let arr: number[] = [];
    for (let i = 1940; i <= 2025; i++) {
        arr.push(i);
    }
    arr.sort((a, b) => b - a);
    let items = arr.map((item) => item + `년도 회의`);
    return items;
}

const YEAR_DROPDOWN_ITEMS = handleMakeYeardDropDownItems();

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {

    const {
        data: commitCodeList,
    } = useQuery({
        queryKey: ['meeting', 'participant-registration', 'committee', 'list'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/meeting/participant-registration/committee/list`;
            const response = await axios.post(apiUrl);

            return response.data;
        },
        select: (data) => data.body
    })

    const onChangeDropdownLabel = () => {
        const findCodeLabel = (commitCodeList ?? [])?.find((item) => item.commitCode === searchState.org);
        console.log(findCodeLabel)
        return findCodeLabel?.korName ?? '위원회선택'
    };


    const commiteCodeChange = (label: string) => {
        const code = commitCodeList?.find((item) => item.korName === label)
        if (code) {
            onSearchChange('org', code.commitCode)
        }
    }

    return (
        <SearchContainer>
            <SearchInnerContainer>
                <Label text="담당위원회" width="w-[65px]" className="whitespace-nowrap font-bold" />
                <Dropdown
                    label={onChangeDropdownLabel()}
                    items={(commitCodeList?.map((item) => item.korName) ?? [])}
                    currentValue={searchState.org}
                    onChangeValue={(value) => commiteCodeChange(value)}
                    className="h-[44px] min-w-[250px] max-w-[250px]"
                />
            </SearchInnerContainer>

            <SearchBar />
            <SearchInnerContainer>
                <Label text="해당년도" width="w-[60px]" className="whitespace-nowrap font-bold" />

                <Dropdown
                    label={searchState.year ? searchState.year + '년도 회의' : '선택택'}
                    items={YEAR_DROPDOWN_ITEMS}
                    currentValue={searchState.year}
                    onChangeValue={(value) => onSearchChange('year', value.split('년도 회의')?.[0])}
                    className="h-[44px] min-w-[250px] max-w-[250px]"
                />
            </SearchInnerContainer>
            <Button onClick={onSubmit} variant="navy" width="w-[90px]" fontWeight="bold">
                검색
            </Button>
        </SearchContainer>
    );
};

export default SearchSection;
