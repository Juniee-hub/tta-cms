'use client';
import ComponentsTab1 from '@/components/apps/ict-strategy/standard-structure/components-tab1';
import ComponentsTab2 from '@/components/apps/ict-strategy/standard-structure/components-tab2';
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';
import Link from 'next/link';
import { Fragment } from 'react';

const menuTabs = [
    {
        label: '데이터 대시보드',
    },
    {
        label: '데이터 관리',
    },
    {
        label: '융합서비스 키워드 관리',
    },
    {
        label: '데이터 이용현황',
    },
    {
        label: '접속자 통계',
    },
    {
        label: '시스템 관리',
    },
];

const ICTStandardStructure = () => {
    return (
        <div>
            <ul className="mb-4 flex space-x-2 rtl:space-x-reverse">
                <li>
                    <Link href="/" className="text-primary hover:underline">
                        표준구조모델
                    </Link>
                </li>
            </ul>
            <TabGroup className="panel">
                <TabList className="mt-3 flex flex-wrap border-b border-white-light dark:border-[#191e3a]">
                    {menuTabs.map((item, i) => (
                        <Tab as={Fragment} key={`tab-ict-${i}`}>
                            {({ selected }) => (
                                <button
                                    className={`${selected ? '!border-white-light !border-b-white  text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''}
                    -mb-[1px] block border border-transparent p-3.5 py-2 hover:text-primary dark:hover:border-b-black`}
                                >
                                    {item.label}
                                </button>
                            )}
                        </Tab>
                    ))}
                </TabList>
                <TabPanels>
                    <TabPanel>
                        <ComponentsTab1 />
                    </TabPanel>
                    <TabPanel>
                        <ComponentsTab2 />
                    </TabPanel>
                    <TabPanel>
                        <div className="pt-5">content3</div>
                    </TabPanel>
                    <TabPanel>
                        <div className="pt-5">content4</div>
                    </TabPanel>
                    <TabPanel>
                        <div className="pt-5">content5</div>
                    </TabPanel>
                    <TabPanel>
                        <div className="pt-5">content6</div>
                    </TabPanel>
                </TabPanels>
            </TabGroup>
        </div>
    );
};

export default ICTStandardStructure;
