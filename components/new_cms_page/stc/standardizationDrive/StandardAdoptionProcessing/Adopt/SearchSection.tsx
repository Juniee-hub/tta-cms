import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import { SearchContainer, SearchInnerContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Label from '@/components/new_cms/common/form/Label';
import Input from '@/components/ui/new-cms/Input';
import { ControlDateRangePicker, ControlDatePicker } from '@/components/new_cms/stc/input';

const DROPDOWN_ITEMS = ['표준총회'];

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex  w-full flex-col  gap-[10px]">
                <div className="flex h-[44px]  items-center  gap-[20px]">
                    <div className="flex items-center gap-[20px]">
                        <Label text="채택위원회" className="whitespace-nowrap font-semibold" />
                        <div className="flex items-center gap-[5px]">
                            <Input
                                name="채택위원회"
                                className="max-w-[81px]"
                                value={searchState.adoptionCommitteeNum || ''}
                                onChange={(e) => onSearchChange('adoptionCommitteeNum', e.currentTarget.value)}
                            />
                            <Label text="차" className="font-semibold" />
                        </div>

                        <Dropdown
                            label={onChangeDropdownLabel('표준총회', searchState.adoptionCommitteeCate)}
                            items={DROPDOWN_ITEMS}
                            currentValue={searchState.adoptionCommitteeCate}
                            onChangeValue={(value) => onSearchChange('adoptionCommitteeCate', value)}
                            className="w-[481.5px] min-w-[481.5px]"
                        />
                        <div className="block h-[34px] w-[1px] bg-[#D9D9D9]"></div>
                        <Label text="표준 공고일" className="whitespace-nowrap font-semibold" />
                        <ControlDateRangePicker
                            datePickerClassName="w-[283.25px]"
                            startDate={searchState.standardAnnouncementStartDate}
                            setStartDate={(value) => onSearchChange('standardAnnouncementStartDate', value)}
                            endDate={searchState.standardAnnouncementEndDate}
                            setEndDate={(value) => onSearchChange('standardAnnouncementEndDate', value)}
                            placeholder="0000-00-00"
                            disabled={true}
                        />
                    </div>
                </div>
                <div className="block h-[1px] w-[100%] bg-[#D9D9D9]"></div>
                <div className="flex h-[44px]  items-center  gap-[20px]">
                    <div className="flex items-center gap-[20px]">
                        <Label text="제(개)정일" className="whitespace-nowrap font-semibold" />
                        <ControlDatePicker
                            width="w-[360px]"
                            selected={searchState.enactmentDate}
                            onSelect={(value) => onSearchChange('enactmentDate', value)}
                            placeholder="0000-00-00"
                            disabled={true}
                        />
                        <div className="block h-[34px] w-[1px] bg-[#D9D9D9]"></div>
                        <Label text="공고매체" className="whitespace-nowrap font-semibold" />
                        <Input
                            name="공고매체"
                            className="w-[371px] max-w-[371px]"
                            value={searchState.announcementMedia || ''}
                            onChange={(e) => onSearchChange('announcementMedia', e.currentTarget.value)}
                        />
                        <div className="block h-[34px] w-[1px] bg-[#D9D9D9]"></div>
                        <Label text="매체에 공고한 날짜" className="whitespace-nowrap font-semibold" />
                        <ControlDatePicker
                            width="w-[312px]"
                            selected={searchState.announcementMediaDate}
                            onSelect={(value) => onSearchChange('announcementMediaDate', value)}
                            placeholder="0000-00-00"
                            disabled={true}
                        />
                    </div>
                </div>
            </div>
            <Button onClick={onSubmit} variant="navy" width="w-[90px]" fontWeight="bold">
                검색
            </Button>
        </section>
    );
};

export default SearchSection;
