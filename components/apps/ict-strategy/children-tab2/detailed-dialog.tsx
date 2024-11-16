import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';

interface DetailedDialogProps {
    showDetailed: boolean;
    setShowDetailed: (show: boolean) => void;
    standardItems: Array<{
        id: number;
        title: string;
        pageStart: string;
        pageEnd: string;
    }>;
    setStandardItems: (items: any[]) => void;
    addStandardItem: () => void;
    removeStandardItem: (id: number) => void;
    labelStyle: string;
}

const DetailedDialog = ({
    showDetailed,
    setShowDetailed,
    standardItems,
    setStandardItems,
    addStandardItem,
    removeStandardItem,
    labelStyle
}: DetailedDialogProps) => {
    return (
        <Transition appear show={showDetailed} as={Fragment}>
            <Dialog as="div" open={showDetailed} onClose={() => setShowDetailed(false)} className="relative z-50">
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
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
                            <Dialog.Panel className="panel w-full max-w-4xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    onClick={() => setShowDetailed(false)}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                >
                                    <IconX />
                                </button>
                                <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                    로드맵 전략맵 키워드 연결 상세
                                </div>
                                <div className="p-5">
                                    <form>
                                        <div className="mb-4">
                                            <div className="flex items-center gap-5">
                                                <label className="w-32 text-right">종류</label>
                                                <div className="flex-1">
                                                    <select className="form-select w-full">
                                                        <option value="전략맵">전략맵</option>
                                                        <option value="로드맵">로드맵</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <div className="flex items-center gap-5">
                                                <label className="w-32 text-right">분야</label>
                                                <div className="flex-1">
                                                    <input type="text" className="form-input w-full" placeholder="인공지능" readOnly />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <div className="flex items-center gap-5">
                                                <label className="w-32 text-right">Lv.1</label>
                                                <div className="flex-1">
                                                    <select className="form-select w-full">
                                                        <option>드랍다운</option>
                                                        <option>인공지능 기반</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <div className="flex items-center gap-5">
                                                <label className="w-32 text-right">Lv.2</label>
                                                <div className="flex-1">
                                                    <select className="form-select w-full">
                                                        <option>드랍다운</option>
                                                        <option>인지</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <div className="flex items-center gap-5">
                                                <label className="w-32 text-right">Lv.3</label>
                                                <div className="flex-1">
                                                    <select className="form-select w-full">
                                                        <option>드랍다운</option>
                                                        <option>후각지능</option>
                                                        <option>미각지능</option>
                                                        <option>뇌인지지능</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <div className="flex items-center gap-5">
                                                <label className="w-32 text-right">Lv.4</label>
                                                <div className="flex-1">
                                                    <select className="form-select w-full">
                                                        <option>드랍다운</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <div className="flex items-center gap-5">
                                                <label className="w-32 text-right">Lv.5</label>
                                                <div className="flex-1">
                                                    <select className="form-select w-full">
                                                        <option>드랍다운</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <div className="flex items-center gap-5">
                                                <label className="w-32 text-right">버전</label>
                                                <div className="flex-1">
                                                    <select className="form-select w-full">
                                                        <option>2026</option>
                                                        <option>2025</option>
                                                        <option>2024</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mb-4">
                                            <div className="flex items-center gap-5">
                                                <label className={labelStyle}>
                                                    전략 검색기준<br />페이지
                                                </label>
                                                <div className="flex-1">
                                                    <input type="text" className="form-input w-20" defaultValue="20" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <div className="flex items-center gap-5">
                                                <label className={labelStyle}>
                                                    표준화 대상<br />기술명
                                                </label>
                                                <div className="flex flex-1 items-center gap-2">
                                                    <input type="text" className="form-input flex-1" placeholder="예시 기술 1" />
                                                    <select className="form-select w-32">
                                                        <option>드랍다운</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        {standardItems.map((item) => (
                                            <div key={item.id} className="mb-4">
                                                <div className="flex items-center gap-5">
                                                    <label className={labelStyle}>
                                                        중점 표준화<br />항목명
                                                    </label>
                                                    <div className="flex-1">
                                                        <div className="flex gap-2">
                                                            <input
                                                                type="text"
                                                                className="form-input flex-1"
                                                                value={item.title}
                                                                onChange={(e) => {
                                                                    const newItems = standardItems.map(i =>
                                                                        i.id === item.id ? { ...i, title: e.target.value } : i
                                                                    );
                                                                    setStandardItems(newItems);
                                                                }}
                                                                placeholder="예시 중점 항목 1"
                                                            />
                                                            <button
                                                                type="button"
                                                                className="btn bg-blue-600 text-white px-3"
                                                                onClick={addStandardItem}
                                                            >
                                                                +
                                                            </button>
                                                            {standardItems.length > 1 && (
                                                                <button
                                                                    type="button"
                                                                    className="btn bg-red-600 text-white px-3"
                                                                    onClick={() => removeStandardItem(item.id)}
                                                                >
                                                                    -
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-5 mt-2">
                                                    <label className={labelStyle}>
                                                        전략 검색기준<br />페이지
                                                    </label>
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            type="text"
                                                            className="form-input w-20"
                                                            value={item.pageStart}
                                                            onChange={(e) => {
                                                                const newItems = standardItems.map(i =>
                                                                    i.id === item.id ? { ...i, pageStart: e.target.value } : i
                                                                );
                                                                setStandardItems(newItems);
                                                            }}
                                                        />
                                                        <span>~</span>
                                                        <input
                                                            type="text"
                                                            className="form-input w-20"
                                                            value={item.pageEnd}
                                                            onChange={(e) => {
                                                                const newItems = standardItems.map(i =>
                                                                    i.id === item.id ? { ...i, pageEnd: e.target.value } : i
                                                                );
                                                                setStandardItems(newItems);
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        <div className="mt-8 flex justify-center gap-2">
                                            <button type="button" className="btn btn-primary">등록</button>
                                            <button type="button" className="btn btn-outline-dark" onClick={() => setShowDetailed(false)}>
                                                취소/xí
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
};

export default DetailedDialog;