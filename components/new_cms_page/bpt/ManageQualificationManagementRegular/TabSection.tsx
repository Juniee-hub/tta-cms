import Tab from '@/components/new_cms/common/tab/Tab';

interface Props {
    activeTab: string;
    setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}

const TabSection = ({ activeTab, setActiveTab }: Props) => {
    const tabs = [
        {
            id: 'all',
            label: '전체 회원 현황',
            url: `/bpt/manage/qualification-management/all`,
        },
        {
            id: 'regular',
            label: '정회원',
            url: `/bpt/manage/qualification-management/regular`,
        },
        {
            id: 'associate',
            label: '준회원',
            url: `/bpt/manage/qualification-management/associate`,
        },
        {
            id: 'cooperation',
            label: '협력회원',
            url: `/bpt/manage/qualification-management/cooperation`,
        },
    ];

    return (
        <div className="mb-[15px] mt-[20px]">
            <Tab tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
    );
};

export default TabSection;
