import Button from '@/components/ui/new-cms/Button';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { MEMBER } from '@/lib/data/iso/dropdown';

type DropdownType = {
    specializedCommitteeType: string;
    affiliatedCommitteeType: string;
    wg: string;
    position: string;
};

type CommitteeAuthorizationItemType = {
    id: number;
    dropdown: DropdownType;
};

interface Props {
    committeeAuthorizationItems: CommitteeAuthorizationItemType[];
    setCommitteeAuthorizationItems: (items: CommitteeAuthorizationItemType[]) => void;
}
const CommitteeAuthorization = ({ committeeAuthorizationItems, setCommitteeAuthorizationItems }: Props) => {
    const DropdownWrapper = ({ label, children }: { label: string; children: React.ReactNode }) => {
        return (
            <div className="flex h-11 items-center gap-[10px]">
                <h3 className="font-semibold">{label}</h3>
                {children}
            </div>
        );
    };

    const CommitteeAuthorizationActions = {
        add: () => {
            setCommitteeAuthorizationItems([
                ...committeeAuthorizationItems,
                { id: committeeAuthorizationItems.length + 1, dropdown: { specializedCommitteeType: '', affiliatedCommitteeType: '', wg: '', position: '' } },
            ]);
        },
        delete: (index: number) => {
            setCommitteeAuthorizationItems(committeeAuthorizationItems.filter((_, i) => i !== index));
        },
    };

    const CommitteeAuthorizationActionSection = () => {
        return (
            <div className="mt-[10px] flex gap-[10px]">
                <Button width="w-[84px]" variant="red" fontWeight="bold" onClick={() => CommitteeAuthorizationActions.delete(committeeAuthorizationItems.length - 1)}>
                    삭제
                </Button>
                <Button width="w-[84px]" variant="navy" fontWeight="bold" onClick={() => CommitteeAuthorizationActions.add()}>
                    추가
                </Button>
            </div>
        );
    };

    return (
        <>
            <section className="mt-5 flex w-full flex-col *:content-center">
                <h2 className="text-lg font-semibold">위원회 권한</h2>
                <div className="mt-[10px] border-t border-[#052561]" />
                {committeeAuthorizationItems.map((item) => (
                    <div className="flex flex-1 place-items-center gap-5 border-b border-[#CDD1D0] p-[10px]" key={item.id}>
                        <CheckBox key={item.id} id={item.id} content={''} onChange={() => {}} />
                        <DropdownWrapper label="위원회 구분">
                            <Dropdown label="선택" width="w-[150px]" items={MEMBER.SPECIALIZED_COMMITTEE_TYPE} currentValue={item.dropdown.specializedCommitteeType} onChangeValue={() => {}} />
                        </DropdownWrapper>
                        <DropdownWrapper label="소속 위원회">
                            <Dropdown label="선택" width="w-[150px]" items={MEMBER.AFFILIATED_COMMITTEE_TYPE} currentValue={item.dropdown.affiliatedCommitteeType} onChangeValue={() => {}} />
                        </DropdownWrapper>
                        <DropdownWrapper label="WG">
                            <Dropdown label="선택" width="w-[150px]" items={MEMBER.SPECIALIZED_COMMITTEE_TYPE} currentValue={item.dropdown.wg} onChangeValue={() => {}} />
                        </DropdownWrapper>
                        <DropdownWrapper label="직책">
                            <Dropdown label="선택" width="w-[150px]" items={MEMBER.STATE} currentValue={item.dropdown.position} onChangeValue={() => {}} />
                        </DropdownWrapper>
                    </div>
                ))}
            </section>
            <CommitteeAuthorizationActionSection />
        </>
    );
};

export default CommitteeAuthorization;
