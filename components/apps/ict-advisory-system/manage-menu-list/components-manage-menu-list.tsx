'use client';

import IconFolderMinus from '@/components/icon/icon-folder-minus';
import IconFolderPlus from '@/components/icon/icon-folder-plus';
import { useState, Fragment } from 'react';
import AnimateHeight from 'react-animate-height';
import { Dialog, Transition } from '@headlessui/react';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import IconX from '@/components/icon/icon-x';

const rowData = [
    {
        number: '기술분류 제목',
        registrationDate: '2024-11-24',
        registeredBy: '관리자',
        usage: '활성',
        function: ['사용', '수정', '삭제'],
    },
    {
        number: '기술분류 제목2',
        registrationDate: '2024-11-23',
        registeredBy: '관리자2',
        usage: '비활성',
        function: ['사용', '수정', '삭제'],
    },
];


const treeData = [
    {
        id: 'folder1',
        name: '폴더형 트리구조',
        children: [
            {
                id: 'folder1-1',
                name: '폴더형 트리구조',
                children: [
                    {
                        id: 'file1-1-1-3', name: '폴더형 트리구조',
                        children: [
                            { id: 'file-1-1-0', name: '폴더형 트리구조' },
                            { id: 'file-1-2', name: '폴더형 트리구조' },
                            { id: 'file-1-3', name: '폴더형 트리구조' },
                        ],
                    },
                ],
            },
            {
                id: 'folder1-2',
                name: '폴더형 트리구조',
                children: [
                    { id: 'file1-2-1', name: 'Coming Soon' },
                ],
            },
            {
                id: 'folder1-3',
                name: '폴더형 트리구조',
                children: [
                    {
                        id: 'file1-3-1', name: '폴더형 트리구조',
                        children: [
                            { id: 'file1-2-1', name: '폴더형 트리구조' },
                            { id: 'file1-2-1', name: '폴더형 트리구조' },
                            { id: 'file1-2-1', name: '폴더형 트리구조' },
                            { id: 'file1-2-1', name: '폴더형 트리구조' },
                        ],
                    },
                    {
                        id: 'file1-3-2', name: '폴더형 트리구조',
                        children: [
                            { id: 'file1-2-1', name: 'Coming Soon' },
                        ],
                    },
                ],
            },
        ],
    },
];

const ManageMenuListTable = () => {
    const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({});
    const [modal, setModal] = useState(false);

    const toggleNode = (id: string) => {
        setExpandedNodes((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    const renderTree = (nodes: any[]) =>
        nodes.map((node) => (
            <li key={node.id} className="py-[8px]">
                {node.children ? (
                    <>
                        <button
                            type="button"
                            onClick={() => toggleNode(node.id)}
                            className="flex items-center space-x-3 text-left text-gray-700 hover:text-blue-600 transition-colors duration-200"
                        >
                            {expandedNodes[node.id] ? (
                                <IconFolderPlus className="text-gray-500" />
                            ) : (
                                <IconFolderMinus className="text-gray-500" />
                            )}
                            <span className="font-medium">{node.name}</span>
                        </button>
                        <AnimateHeight
                            duration={300}
                            height={expandedNodes[node.id] ? 'auto' : 0}
                            easing="ease-in-out"
                        >
                            <ul className="ml-2.5 border-l border-gray-300 pl-4">{renderTree(node.children)}</ul>
                        </AnimateHeight>
                    </>
                ) : (
                    <span className="relative pl-8 text-gray-500 flex items-center cursor-pointer hover:text-blue-600" onClick={() => setModal(true)}>
                        <div className="absolute left-[-15px] w-[40px] h-[1px] bg-gray-300"></div>
                        {node.name}
                    </span>
                )}
            </li>
        ));

    return (
        <>
            <div className="p-6 bg-white border rounded-lg shadow-md w-full max-w-lg">
                <ul className="font-medium">{renderTree(treeData)}</ul>
            </div>
            <Transition appear show={modal} as={Fragment}>
                <Dialog as="div" open={modal} onClose={() => setModal(false)}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                        <div className="flex min-h-screen items-center justify-center px-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => setModal(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <>
                                        <div className="p-5 sm:p-8">
                                            <form>
                                                <div className="mb-4 items-center justify-between sm:flex">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        메뉴명
                                                    </label>
                                                    <input
                                                        id="policyName"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="텍스트 입력폼"
                                                        value={'메뉴명(입력폼)'}
                                                        readOnly
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-between sm:flex">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        메뉴순서
                                                    </label>
                                                    <input
                                                        id="policyName"
                                                        type="text"
                                                        className="form-input"
                                                        placeholder="텍스트 입력폼"
                                                        value={'페이지에 표출될 순서 입력(입력폼)'}
                                                        readOnly
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-start sm:flex">
                                                    <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                        메뉴종류
                                                    </label>
                                                    <div className="flex gap-4">
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input type="radio" className="form-radio" name="type" value="O" defaultChecked />
                                                            <span className="ltr:pl-2 rtl:pr-2">상위메뉴</span>
                                                        </label>
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input type="radio" className="form-radio" name="type" value="X" />
                                                            <span className="ltr:pl-2 rtl:pr-2">콘텐츠</span>
                                                        </label>
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input type="radio" className="form-radio" name="type" value="X" />
                                                            <span className="ltr:pl-2 rtl:pr-2">고정메뉴</span>
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className="mb-4 items-center justify-start sm:flex">
                                                    <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                        사용여부
                                                    </label>
                                                    <div className="flex gap-4">
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input type="radio" className="form-radio" name="type" value="O" defaultChecked />
                                                            <span className="ltr:pl-2 rtl:pr-2">사용</span>
                                                        </label>
                                                        <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                            <input type="radio" className="form-radio" name="type" value="X" />
                                                            <span className="ltr:pl-2 rtl:pr-2">미사용</span>
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className=" mb-4 gap-5 md:gap-10">
                                                    <label htmlFor="active" className="w-24 shrink-0 sm:w-32">
                                                        콘텐츠 이력관리
                                                    </label>
                                                    <div className="datatables">
                                                        <DataTable
                                                            className="table-hover whitespace-nowrap"
                                                            records={rowData}
                                                            noRecordsText="등록된 데이터가 없습니다."
                                                            columns={[
                                                                { accessor: 'number', title: '번호', sortable: true, textAlign: 'center' },
                                                                { accessor: 'registrationDate', title: '등록일시', sortable: true, textAlign: 'center' },
                                                                { accessor: 'registeredBy', title: '등록자', sortable: true, textAlign: 'center' },
                                                                { accessor: 'usage', title: '사용여부', sortable: true, textAlign: 'center' },
                                                                {
                                                                    accessor: 'function',
                                                                    title: '기능',
                                                                    textAlign: 'center',
                                                                    render: (record) => (
                                                                        <div className="flex gap-2">
                                                                            {record.function.map((action, index) => (
                                                                                <div
                                                                                    key={index}
                                                                                    className='text-nowrap'
                                                                                >
                                                                                    {action}
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    ),
                                                                },
                                                            ]}
                                                            highlightOnHover
                                                            minHeight={100}
                                                            withTableBorder={true}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="mb-4 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap  text-white">
                                                        콘텐츠 입력
                                                    </button>
                                                </div>
                                                <div className="mb-4 items-center sm:flex">
                                                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-32">
                                                        코드 설명
                                                    </label>
                                                    <textarea
                                                        id="codeDesc"
                                                        className="form-textarea"
                                                        rows={5}
                                                        placeholder="상세코드에 대한 설명 표출"
                                                    />
                                                </div>
                                                <div className="mb-4 mt-6 flex items-center justify-end gap-2">
                                                    <button type="button" className="btn btn-outline-dark text-nowrap" onClick={() => setModal(false)}>
                                                        자장
                                                    </button>
                                                    <button type="button" className="btn btn-primary text-nowrap text-white" onClick={() => setModal(false)}>
                                                        취소
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
};

export default ManageMenuListTable;
