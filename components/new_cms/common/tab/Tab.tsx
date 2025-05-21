'use client';

import Link from 'next/link';

interface Props {
    tabs: {
        id: string;
        label: string;
        url?: string;
    }[];
    defaultTabId?: string;
    className?: string;
    activeTab: string;
    setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}

export default function Tab({ tabs, defaultTabId, className, activeTab, setActiveTab }: Props) {
    return (
        <div className={`${className || ''}`}>
            <div className="">
                <div className="flex">
                    {tabs.map((tab) => {
                        if (tab.url !== undefined) {
                            return (
                                <Link
                                    href={tab.url}
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`relative h-[44px] w-[164px] py-4 text-sm font-medium transition-colors duration-200 ${
                                        activeTab === tab.id ? '-mb-px border-b-2 border-[#052561]' : 'border-b border-[#cdd1d0] hover:text-gray-700'
                                    }`}
                                >
                                    <p className={`${activeTab === tab.id ? 'text-[#121212]' : 'text-[#abafb1]'} text-center text-[15px] font-bold leading-[10%]`}>{tab.label}</p>
                                </Link>
                            );
                        } else {
                            return (
                                <p
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`relative h-[44px] w-[164px] cursor-pointer py-4 text-sm font-medium transition-colors duration-200 ${
                                        activeTab === tab.id ? '-mb-px border-b-2 border-[#052561]' : 'border-b border-[#cdd1d0] hover:text-gray-700'
                                    }`}
                                >
                                    <p className={`${activeTab === tab.id ? 'text-[#121212]' : 'text-[#abafb1]'} text-center text-[15px] font-bold leading-[10%]`}>{tab.label}</p>
                                </p>
                            );
                        }
                    })}
                </div>
            </div>
        </div>
    );
}
