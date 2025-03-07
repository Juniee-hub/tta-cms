import React, { Fragment, useEffect, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';
import ClassifyDialog from './classify-dialog';
import { useApiPortals } from '@/services/icts';
import { GetAiNavigatorCurrentList, GetAiNavigatorUpdatedList } from '@/types/icts/types';
import { GetAiNavigatorRequest } from '@/types/parameters';
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import { DeleteFormButton } from '@/components/common/button/form';

interface AIUPdateTablelogProps {
    showTaleAI: boolean;
    setShowTaleAI: (show: boolean) => void;
    modelId: number;
}

const TableAIUpdate = ({ showTaleAI, setShowTaleAI, modelId }: AIUPdateTablelogProps) => {
    const [openClassify, setOpenClassify] = useState(false);
    const [selectedRows, setSelectedRows] = useState<number[]>([]);
    const [selectAll, setSelectAll] = useState(false);
    const { getAiNavigator, getAiNavigatorOrgDropDown } = useApiPortals();
    const [levels, setLevels] = useState<any>([]);

    const [orgList, setOrgList] = useState<any>([]);

    const [strOrg, setStrOrg] = useState<string>('');
    const [currentList, setCurrentList] = useState<GetAiNavigatorCurrentList[]>([]);
    const [updateList, setUpdateList] = useState<GetAiNavigatorUpdatedList[]>([]);
    const [maxLvValues, setMaxLvValues] = useState<number>(0);

    const getOrgList = async () => {
        try {
            const response = await getAiNavigatorOrgDropDown({});
            setOrgList(response);
            setStrOrg(response[0]);
        } catch (error) {
            console.error('Failed to get org list:', error);
        }
    };

    const fetchUpdateList = async () => {
        const request: GetAiNavigatorRequest = {
            modelId: modelId,
            stdOrg: strOrg,
        };

        try {
            const response = await getAiNavigator(request);
            setUpdateList(response.updatedList);
            setCurrentList(response.currList);
            const maxLvValues = Math.max(...response.currList.map((item) => Math.max(...item.levelInfos.map((levelInfo) => levelInfo.lv))));
            setMaxLvValues(maxLvValues);
        } catch (error) {
            console.error('Failed to get update list:', error);
        }
    };

    useEffect(() => {
        getOrgList();
    }, []);

    useEffect(() => {
        if (modelId && strOrg) {
            fetchUpdateList();
        }
    }, [modelId, strOrg]);

    useEffect(() => {
        if (selectedRows.length === updateList.length) {
            setSelectAll(true);
        } else {
            setSelectAll(false);
        }
    }, [selectedRows]);

    return (
        <>
            <Transition appear show={showTaleAI} as={Fragment}>
                <Dialog as="div" open={showTaleAI} onClose={() => setShowTaleAI(false)} className="relative z-50">
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0 bg-[black]/60" />
                    </Transition.Child>
                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center px-4 py-8">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="panel w-auto overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                    <div className="flex justify-end">
                                        <button
                                            type="button"
                                            onClick={() => setShowTaleAI(false)}
                                            className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                    </div>
                                    <div className="space-y-8">
                                        <h1 className="text-center text-2xl font-bold">AI 업데이트</h1>
                                        <div className="flex items-center space-x-4">
                                            <h3 className="text-lg font-semibold">표준화기구</h3>
                                            <select
                                                id="orgList"
                                                className="rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
                                                onChange={(e) => setStrOrg(e.target.value)}
                                            >
                                                {orgList.map((org, index) => (
                                                    <option key={index} value={org}>
                                                        {org}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <h2 className="mb-4 text-lg font-semibold">업데이트 목록</h2>
                                            <div className="table-responsive max-h-[350px] overflow-y-auto border">
                                                <table className="w-full table-fixed border-collapse">
                                                    <thead>
                                                        <tr className="bg-gray-100">
                                                            <th className="w-[5%] text-nowrap border p-2">
                                                                <Tippy content="번호">
                                                                    <div className="truncate">번호</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="w-[10%] text-nowrap border p-2">
                                                                <Tippy content="표준화기구">
                                                                    <div className="truncate">표준화기구</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="text-nowrap border p-2">
                                                                <Tippy content="표준번호">
                                                                    <div className="truncate">표준번호</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="text-nowrap border p-2">
                                                                <Tippy content="표준명">
                                                                    <div className="truncate">표준명</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="text-nowrap border p-2">
                                                                <Tippy content="주요내용">
                                                                    <div className="truncate">주요내용</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="w-[10%] text-nowrap border p-2">
                                                                <Tippy content="표준URL">
                                                                    <div className="truncate">표준URL</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="w-[10%] text-nowrap border p-2">
                                                                <Tippy content="채택연도">
                                                                    <div className="truncate">채택연도</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="w-[10%] text-nowrap border p-2">
                                                                <Tippy content="신규/수정">
                                                                    <div className="truncate">신규/수정</div>
                                                                </Tippy>
                                                            </th>
                                                        </tr>
                                                    </thead>

                                                    <tbody>
                                                        {updateList.map((item, idx) => (
                                                            <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.rowNum}>
                                                                        <div className="truncate">{item.rowNum}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center" style={{ backgroundColor: item.flag === '신규' ? '#fff9c2' : '#e5eef7' }}>
                                                                    <Tippy content={item.stdOrg}>
                                                                        <div className="truncate">{item.stdOrg}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center" style={{ backgroundColor: item.flag === '신규' ? '#fff9c2' : '#e5eef7' }}>
                                                                    <Tippy content={item.stdNum}>
                                                                        <div className="truncate">{item.stdNum}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.stdName}>
                                                                        <div className="truncate">{item.stdName}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.stdDesc}>
                                                                        <div className="truncate">{item.stdDesc}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.url}>
                                                                        <div className="truncate">{item.url}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.acceptedYear}>
                                                                        <div className="truncate">{item.acceptedYear}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center" style={{ backgroundColor: item.flag === '신규' ? '#fff9c2' : '#e5eef7' }}>
                                                                    <Tippy content={item.flag}>
                                                                        <div className="truncate">{item.flag}</div>
                                                                    </Tippy>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <div>
                                            <h2 className="mb-4 text-lg font-semibold">현재 목록</h2>
                                            <div className="table-responsive max-h-[350px] overflow-y-auto border">
                                                <table className="w-full table-fixed border-collapse">
                                                    <thead>
                                                        <tr className="bg-gray-100">
                                                            <th className="w-[5%] text-nowrap border p-2">
                                                                <Tippy content="번호">
                                                                    <div className="truncate">번호</div>
                                                                </Tippy>
                                                            </th>
                                                            {Array.from({ length: maxLvValues - 1 }, (_, index) => (
                                                                <th key={index} className="text-nowrap border p-2">
                                                                    <Tippy content={`분류${index + 1}`}>
                                                                        <div className="truncate">분류{index + 1}</div>
                                                                    </Tippy>
                                                                </th>
                                                            ))}
                                                            <th className="text-nowrap border p-2">
                                                                <Tippy content="표준분류">
                                                                    <div className="truncate">표준분류</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="text-nowrap border p-2">
                                                                <Tippy content="표준화기구">
                                                                    <div className="truncate">표준화기구</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="text-nowrap border p-2">
                                                                <Tippy content="표준번호">
                                                                    <div className="truncate">표준번호</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="text-nowrap border p-2">
                                                                <Tippy content="표준명">
                                                                    <div className="truncate">표준명</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="text-nowrap border p-2">
                                                                <Tippy content="주요내용">
                                                                    <div className="truncate">주요내용</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="text-nowrap border p-2">
                                                                <Tippy content="표준URL">
                                                                    <div className="truncate">표준URL</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="w-[10%] text-nowrap border p-2">
                                                                <Tippy content="채택연도">
                                                                    <div className="truncate">채택연도</div>
                                                                </Tippy>
                                                            </th>
                                                            <th className="w-[10%] text-nowrap border p-2">
                                                                <Tippy content="응합서비스">
                                                                    <div className="truncate">응합서비스</div>
                                                                </Tippy>
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {currentList.map((item, idx) => (
                                                            <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.rowNum}>
                                                                        <div className="truncate">{item.rowNum}</div>
                                                                    </Tippy>
                                                                </td>
                                                                {Array.from({ length: maxLvValues - 1 }, (_, index) => (
                                                                    <td key={index} className="text-nowrap border p-2 text-center">
                                                                        <Tippy content={item.levelInfos[index]?.name}>
                                                                            <div className="truncate">{item.levelInfos[index]?.name}</div>
                                                                        </Tippy>
                                                                    </td>
                                                                ))}
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.levelInfos[maxLvValues - 1]?.name}>
                                                                        <div className="truncate">{item.levelInfos[maxLvValues - 1]?.name}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.stdOrg}>
                                                                        <div className="truncate">{item.stdOrg}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.stdNum}>
                                                                        <div className="truncate">{item.stdNum}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.stdName}>
                                                                        <div className="truncate">{item.stdName}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.stdDesc}>
                                                                        <div className="truncate">{item.stdDesc}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.url}>
                                                                        <div className="truncate">{item.url}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.acceptedYear}>
                                                                        <div className="truncate">{item.acceptedYear}</div>
                                                                    </Tippy>
                                                                </td>
                                                                <td className="text-nowrap border p-2 text-center">
                                                                    <Tippy content={item.fusionService}>
                                                                        <div className="truncate">{item.fusionService}</div>
                                                                    </Tippy>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                            <div className="mt-4 flex justify-center space-x-2">
                                                {/* <button className="tta-btn tta-btn--md tta-btn-delete" onClick={() => setShowTaleAI(false)}>
                                                    닫기
                                                </button> */}
                                                <DeleteFormButton text="닫기" onClick={() => setShowTaleAI(false)} />
                                            </div>
                                        </div>
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            <ClassifyDialog openCalssify={openClassify} setOpenCalssify={setOpenClassify} showTableAI={true} />
        </>
    );
};

export default TableAIUpdate;
