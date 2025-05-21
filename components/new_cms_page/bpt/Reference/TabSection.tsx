import Tab from '@/components/new_cms/common/tab/Tab';

interface Props {
    activeTab: string;
    setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}

const TabSection = ({ activeTab, setActiveTab }: Props) => {
    const tabs = [
        {
            id: 'all',
            label: '전체',
        },
        {
            id: 'memberCompanyTrends',
            label: '회원사 동향',
        },
        {
            id: 'file',
            label: '파일',
        },
        {
            id: 'notice',
            label: '공지사항',
        },
        {
            id: 'faq',
            label: 'FAQ',
        },
    ];

    return (
        <div className="mb-[15px] mt-[20px]">
            <Tab tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
    );
};

export default TabSection;
