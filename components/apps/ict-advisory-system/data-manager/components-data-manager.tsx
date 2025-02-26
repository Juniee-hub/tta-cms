'use client';

import { Fragment } from 'react';
import UserDataTab from './tabs/UserData';
import ConsultDataTab from './tabs/ConsultData';
import SurveyDataTab from './tabs/SurveyData';
import { TabList, TabPanel, TabPanels } from '@headlessui/react';
import { Tab } from '@headlessui/react';
import { TabGroup } from '@headlessui/react';

const menuTabs = [
    {
        label: '사용자 데이터',
    },
    {
        label: '자문 데이터',
    },
    {
        label: '설문결과 관리',
    },
];

const DataManagerListTable = () => {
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
                    <UserDataTab />
                </TabPanel>
                <TabPanel>
                    <ConsultDataTab />
                </TabPanel>
                <TabPanel>
                    <SurveyDataTab />
                </TabPanel>
            </TabPanels>
        </TabGroup>
    );
};

export default DataManagerListTable;
