import { cn } from '@/lib/utils';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import { SearchType } from '.';
import Label from '@/components/new_cms/common/form/Label';
import Input from '@/components/ui/new-cms/Input';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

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
                        <div className={cn('flex items-center justify-center gap-[10px]')}>
                            <FormInputCalendar
                                name="standardAnnouncementStartDate"
                                defaultValue={searchState.standardAnnouncementStartDate?.toString()}
                                onChange={(value) => onSearchChange('standardAnnouncementStartDate', value)}
                                width="w-[283.25px]"
                                disabled={true}
                            />
                            <span className="text-[15px] font-medium leading-[10%] text-[#1e2124]">~</span>
                            <FormInputCalendar
                                name="standardAnnouncementEndDate"
                                defaultValue={searchState.standardAnnouncementEndDate?.toString()}
                                onChange={(value) => onSearchChange('standardAnnouncementEndDate', value)}
                                width="w-[283.25px]"
                                disabled={true}
                            />
                        </div>
                    </div>
                </div>
                <div className="block h-[1px] w-[100%] bg-[#D9D9D9]"></div>
                <div className="flex h-[44px]  items-center  gap-[20px]">
                    <div className="flex items-center gap-[20px]">
                        <Label text="제(개)정일" className="whitespace-nowrap font-semibold" />
                        <FormInputCalendar
                            name="enactmentDate"
                            disabled={true}
                            width="w-[360px]"
                            defaultValue={searchState.enactmentDate?.toString()}
                            onChange={(value) => onSearchChange('enactmentDate', value)}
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
                        <FormInputCalendar
                            name="announcementMediaDate"
                            defaultValue={searchState.announcementMediaDate?.toString()}
                            onChange={(value) => onSearchChange('announcementMediaDate', value)}
                            width="w-[312px]"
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
