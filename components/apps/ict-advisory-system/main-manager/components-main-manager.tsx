'use client';

import { Fragment, useEffect, useState } from 'react';
import { TabList, TabPanel, TabPanels } from '@headlessui/react';
import { Tab } from '@headlessui/react';
import { TabGroup } from '@headlessui/react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetMainManagerContent } from '@/types/advisorySystem/types';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { DataTableColumn } from 'mantine-datatable';
import MainManagerTab from './tab';

const menuTabs = [
    {
        label: '전체', accessor: '',
    },
    {
        label: 'TTA ICT 표준활용정석', accessor: '1021',
    },
    {
        label: '메인화면 동영상', accessor: '1022',
    }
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
                    <MainManagerTab type={null} />
                </TabPanel>
                <TabPanel>
                    <MainManagerTab type={1021} />
                </TabPanel>
                <TabPanel>
                    <MainManagerTab type={1022} />
                </TabPanel>
            </TabPanels>
        </TabGroup>
    );
};

export default DataManagerListTable;
