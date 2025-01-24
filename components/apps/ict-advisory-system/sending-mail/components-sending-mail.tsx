'use client';
import IconX from '@/components/icon/icon-x';
import { Dialog, Transition } from '@headlessui/react';
import { useState, Fragment } from 'react';
import 'tippy.js/dist/tippy.css';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { IRootState } from '@/store';
import 'flatpickr/dist/flatpickr.css';
import { Korean } from "flatpickr/dist/l10n/ko.js";

interface TableDataType {
    id: number;
    userId: string;
    name: string;
    email: string;
    regDate: string;
}

const tableData: TableDataType[] = [
    {
        id: 1,
        userId: 'yyw1997',
        name: '윤영우',
        email: 'yw.yun@lge.com',
        regDate: '2024-01-15'
    },
    {
        id: 2,
        userId: 'bmchin',
        name: '진병문',
        email: 'bmchin@naver.com',
        regDate: '2024-01-15'
    },
    {
        id: 3,
        userId: 'leeis',
        name: '이인섭',
        email: 'lee.inseop220@gmail.com',
        regDate: '2024-01-15'
    },
    {
        id: 4,
        userId: 'channel',
        name: '김기훈',
        email: 'channel@tta.or.kr',
        regDate: '2024-01-15'
    },
    {
        id: 5,
        userId: 'ahnjy',
        name: '안재영',
        email: 'ahnjy1210@gmail.com',
        regDate: '2024-01-15'
    },
    {
        id: 6,
        userId: 'hryou',
        name: '유흥열',
        email: 'heungryeol.you@kw.ac.kr',
        regDate: '2024-01-15'
    },
    {
        id: 7,
        userId: 'backbum',
        name: '정찬형',
        email: 'backbum@rapa.or.kr',
        regDate: '2024-01-15'
    }
];

const SendingMailTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [modal, setModal] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

    return (
        <div>
            <div className="mb-6">
                {/* Search and Sort Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                    {/* Left side - Sort Options */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <div className="flex items-center w-full sm:w-auto">
                            <label className="mr-2 text-sm whitespace-nowrap">정렬조건</label>
                            <select className="border rounded-md px-3 py-1.5 text-sm bg-white flex-1 sm:flex-none">
                                <option>가입일시</option>
                            </select>
                        </div>

                        <div className="w-full sm:w-auto">
                            <select className="border rounded-md px-3 py-1.5 text-sm bg-white w-full">
                                <option>내림차순</option>
                            </select>
                        </div>
                    </div>

                    {/* Right side - Search Options */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <div className="flex items-center w-full sm:w-auto">
                            <label className="mr-2 text-sm whitespace-nowrap">검색조건</label>
                            <select className="border rounded-md px-3 py-1.5 text-sm bg-white flex-1 sm:flex-none">
                                <option>전체</option>
                            </select>
                        </div>

                        <div className="flex gap-2 w-full sm:w-auto">
                            <input
                                type="text"
                                placeholder="Search"
                                className="border rounded-md px-3 py-1.5 text-sm flex-1"
                            />
                            <button className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white rounded-md px-4 py-1.5 text-sm whitespace-nowrap">
                                검색
                            </button>
                        </div>
                    </div>
                </div>

                {/* Checkboxes Section - Always align to right */}
                <div className="flex justify-end mb-4">
                    <div className="flex flex-col sm:flex-row items-start gap-4">
                        <label className="text-sm whitespace-nowrap mt-1 sm:mt-0">세부활동분야</label>
                        <div className="flex flex-col gap-3">
                            {/* First row checkboxes */}
                            <div className="flex flex-wrap gap-4 justify-end">
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" />
                                    <span className="text-sm">AI</span>
                                </label>
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" />
                                    <span className="text-sm">ICT융합</span>
                                </label>
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" />
                                    <span className="text-sm">SW·컴퓨팅</span>
                                </label>
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" />
                                    <span className="text-sm">네트워크</span>
                                </label>
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" />
                                    <span className="text-sm">디지털콘텐츠</span>
                                </label>
                            </div>

                            {/* Second row checkboxes */}
                            <div className="flex flex-wrap gap-4 justify-end">
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" />
                                    <span className="text-sm">방송</span>
                                </label>
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" />
                                    <span className="text-sm">스마트서비스</span>
                                </label>
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" />
                                    <span className="text-sm">이동통신</span>
                                </label>
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" />
                                    <span className="text-sm">전파·위성</span>
                                </label>
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" />
                                    <span className="text-sm">정보보호</span>
                                </label>
                                <label className="flex items-center cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 border border-gray-300 rounded form-checkbox mr-2" />
                                    <span className="text-sm">기타</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="table-responsive">
                <table className="table-hover">
                    <thead>
                        <tr>
                            <th>
                                <input type="checkbox" className="form-checkbox" />
                            </th>
                            <th>아이디</th>
                            <th>이름</th>
                            <th>이메일</th>
                            <th>가입일시</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tableData.map((data) => {
                            return (
                                <tr key={data.id}>
                                    <td className='flex justify-center'>
                                        <input type="checkbox" className="form-checkbox" />
                                    </td>
                                    <td>
                                        <div className="whitespace-nowrap flex justify-center">{data.userId}</div>
                                    </td>
                                    <td>
                                        <div className="whitespace-nowrap flex justify-center">{data.name}</div>
                                    </td>
                                    <td>
                                        <div className="whitespace-nowrap flex justify-center">{data.email}</div>
                                    </td>
                                    <td>
                                        <div className="whitespace-nowrap flex justify-center">{data.regDate}</div>
                                    </td>
                                </tr>
                            );
                        })}

                    </tbody>
                </table>
                <div className="my-6 flex items-center justify-start gap-2">
                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => setModal(true)}>
                        메일발송예약
                    </button>
                </div>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => setModal(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <form className="py-4 sm:py-6">
                                        {/* Form Groups */}
                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">보낸 메일:</span>
                                                <input type="text" className="form-input w-full flex-1" placeholder="" />
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">발송 폼:</span>
                                                <select className="form-select w-full flex-1">
                                                    <option>선택</option>
                                                </select>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">폼 제목:</span>
                                                <select className="form-select w-full flex-1">
                                                    <option>선택</option>
                                                </select>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-start">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">발송 타입:</span>
                                                <div className="flex items-center gap-4 flex-wrap">
                                                    <label className="flex items-center">
                                                        <input type="radio" name="sendType" className="form-radio" />
                                                        <span className="ml-2">개별발송</span>
                                                    </label>
                                                    <label className="flex items-center">
                                                        <input type="radio" name="sendType" className="form-radio" />
                                                        <span className="ml-2">동보발송</span>
                                                    </label>
                                                </div>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">발송 대상:</span>
                                                <span>0명</span>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-center">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0">발송 일자:</span>
                                                <div className="flex flex-col sm:flex-row gap-2 w-full sm:flex-1">
                                                    <Flatpickr
                                                        value={selectedDate}
                                                        options={{
                                                            dateFormat: 'Y-m-d',
                                                            position: isRtl ? 'auto right' : 'auto left',
                                                            static: true,
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            disableMobile: true,
                                                            onReady: function(selectedDates, dateStr, instance) {
                                                                instance.monthElements.forEach(month => {
                                                                    month.style.order = '2';
                                                                });
                                                                instance.yearElements.forEach(year => {
                                                                    year.style.order = '1';
                                                                });
                                                            },
                                                        }}
                                                        className="form-input w-full sm:w-40"
                                                        onChange={(date) => setSelectedDate(date[0])}
                                                        placeholder="시작일"
                                                    />
                                                    <select className="form-select w-full sm:w-auto">
                                                        <option>선택</option>
                                                    </select>
                                                    <select className="form-select w-full sm:w-auto">
                                                        <option>선택</option>
                                                    </select>
                                                </div>
                                            </label>
                                        </div>

                                        <div className="mb-5">
                                            <label className="mb-2 flex flex-col sm:flex-row sm:items-start">
                                                <span className="whitespace-nowrap w-full sm:w-32 mb-2 sm:mb-0 sm:mt-2">첨부:</span>
                                                <div className="flex-1 w-full">
                                                    <div className="flex items-center gap-2 mb-2 flex-wrap sm:flex-nowrap">
                                                        <input type="text" className="form-input flex-1" placeholder="파일 선택" readOnly />
                                                        <div className="flex gap-2 w-full sm:w-auto">
                                                            <button type="button" className="btn btn-success p-2 w-full sm:w-auto">
                                                                +
                                                            </button>
                                                            <button type="button" className="btn btn-danger p-2 w-full sm:w-auto">
                                                                -
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div className="text-xs text-gray-500">선택된 파일 없음</div>
                                                </div>
                                            </label>
                                        </div>

                                        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                                            <button type="button" className="btn bg-primary text-white w-full sm:w-auto sm:min-w-[100px]">
                                                발송
                                            </button>
                                            <button type="button" className="btn bg-gray-400 text-white w-full sm:w-auto sm:min-w-[100px]" onClick={() => setModal(false)}>
                                                닫기
                                            </button>
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            <style jsx>{`
                :global(.flatpickr-current-month) {
                    display: flex !important;
                    flex-direction: row !important;
                    align-items: center !important;
                    gap: 8px !important;
                }
                
                :global(.flatpickr-current-month .cur-month) {
                    order: 2 !important;
                }
                
                :global(.flatpickr-current-month .numInputWrapper) {
                    order: 1 !important;
                }
            `}</style>
        </div>
    );
};

export default SendingMailTable;