'use client';
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';
import { Fragment } from 'react';
import ComponentsTab1 from './components-tab1';
import ComponentsTab3 from './components-tab3';
import ComponentsTab4 from './components-tab4';
import ComponentsTab6 from './components-tab6';
import ComponentsTab2 from './components-tab2';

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

const TabsStandard = () => {
    return (
        <TabGroup className="panel">
            <div className="overflow-x-auto">
                <TabList className="mt-3 flex flex-nowrap border-b border-white-light dark:border-[#191e3a]">
                    {menuTabs.map((item, i) => (
                        <Tab as={Fragment} key={`tab-ict-${i}`}>
                            {({ selected }) => (
                                <button
                                    className={`${selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''} 
                                        -mb-[1px] block whitespace-nowrap border border-transparent p-2 text-sm hover:text-primary dark:hover:border-b-black sm:p-3 sm:text-base`}
                                >
                                    {item.label}
                                </button>
                            )}
                        </Tab>
                    ))}
                </TabList>
            </div>
            <TabPanels>
                <TabPanel>
                    <ComponentsTab1 />
                </TabPanel>
                <TabPanel>
                    <ComponentsTab2 />
                </TabPanel>
                <TabPanel>
                    <ComponentsTab3 />
                </TabPanel>
                <TabPanel>
                    <ComponentsTab4 />
                </TabPanel>
                <TabPanel>
                    <div className="pt-5 text-center text-gray-600">Implementation after mid-December</div>
                </TabPanel>
                <TabPanel>
                    <ComponentsTab6 />
                </TabPanel>
            </TabPanels>
        </TabGroup>
    );
};

export default TabsStandard;
