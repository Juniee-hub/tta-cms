import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';
import { TableDataType } from '../standard-structure/makeDataTab2';


interface RoadmapDialogProps {
    showDialog: boolean;
    setShowDialog: (show: boolean) => void;
    isEdit: boolean;
    selectedRow: TableDataType | null;
    selectedType: string;
    setSelectedType: (type: string) => void;
    standardItems: Array<{
        id: number;
        title: string;
        pageStart: string;
        pageEnd: string;
    }>;
    setStandardItems: (items: any[]) => void;
    addStandardItem: () => void;
    removeStandardItem: (id: number) => void;
}

const RoadmapDialog = ({
    showDialog,
    setShowDialog,
    isEdit,
    selectedRow,
    selectedType,
    setSelectedType,
    standardItems,
    setStandardItems,
    addStandardItem,
    removeStandardItem
}: RoadmapDialogProps) => {
    return (
        <Transition appear show={showDialog} as={Fragment}>
            <Dialog as="div" open={showDialog} onClose={() => setShowDialog(false)} className="relative z-50">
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
                                    onClick={() => setShowDialog(false)}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                >
                                    <IconX />
                                </button>
                                <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                    {isEdit ? '로드맵 전략맵 키워드 연결 상세' : '로드맵 전략맵 키워드 연결 등록'}
                                </div>
                                <div className="p-5">
                                    <form>
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="type" className="w-24 shrink-0">
                                                종류
                                            </label>
                                            <select
                                                id="type"
                                                className="form-select"
                                                value={selectedType}
                                                onChange={(e) => setSelectedType(e.target.value)}
                                            >
                                                <option value="">값 선택</option>
                                                <option value="로드맵">로드맵</option>
                                                <option value="전략맵">전략맵</option>
                                            </select>
                                        </div>
                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                            <label className="w-24 shrink-0 " htmlFor="version">
                                                분야
                                            </label>
                                            <input
                                                id="version"
                                                type="text"
                                                className="form-input"
                                                placeholder="인공지능"
                                                value={selectedRow?.type || ''}
                                            />
                                        </div>
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                Lv.1
                                            </label>
                                            <select className="form-select">
                                                <option value="">드랍다운</option>
                                                <option value="선택 1">선택 1</option>
                                                <option value="선택 2 ">선택 2 </option>
                                            </select>
                                        </div>
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                Lv.2
                                            </label>
                                            <select className="form-select">
                                                <option value="">드랍다운</option>
                                                <option value="선택 1">선택 1</option>
                                                <option value="선택 2 ">선택 2 </option>
                                            </select>
                                        </div>
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                Lv.3
                                            </label>
                                            <select className="form-select">
                                                <option value="">드랍다운</option>
                                                <option value="선택 1">선택 1</option>
                                                <option value="선택 2 ">선택 2 </option>
                                            </select>
                                        </div>
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                Lv.4
                                            </label>
                                            <select className="form-select">
                                                <option value="">드랍다운</option>
                                                <option value="선택 1">선택 1</option>
                                                <option value="선택 2 ">선택 2 </option>
                                            </select>
                                        </div>
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                Lv.5
                                            </label>
                                            <select className="form-select">
                                                <option value="">드랍다운</option>
                                                <option value="선택 1">선택 1</option>
                                                <option value="선택 2 ">선택 2 </option>
                                            </select>
                                        </div>
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                버전
                                            </label>
                                            <select className="form-select">
                                                <option value="">드랍다운</option>
                                                <option value="선택 1">선택 1</option>
                                                <option value="선택 2 ">선택 2 </option>
                                            </select>
                                        </div>
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                전략 검색기준 페이지
                                            </label>
                                            <input
                                                id="version"
                                                type="text"
                                                className="form-input"
                                                placeholder="시작 페이지 ~ 종료 페이지"
                                                value={selectedRow?.techName || ''}
                                            />
                                        </div>
                                        {selectedType === '로드맵' && (
                                            <>
                                                {standardItems.map((item) => (
                                                    <div key={item.id} className="mb-4">
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                                중점 표준화항목명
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
                                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10 mt-2">
                                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                                전략 검색기준페이지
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
                                                ))}</>
                                        )}
                                        <div className="mb-4 items-center gap-5 sm:flex md:gap-10 ">
                                            <label htmlFor="activate" className="w-24 shrink-0">
                                                표준화 대상 기술명
                                            </label>
                                            <input
                                                id="version"
                                                type="text"
                                                className="form-input"
                                                placeholder="텍스트 입력폼"
                                                value={selectedRow?.focusItem || ''}
                                            />
                                        </div>
                                        <div className={`mt-8 flex items-center   ${isEdit ? 'justify-center' : 'justify-end'}`}>
                                            <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                {isEdit ? '수정' : '등록'}
                                            </button>
                                            <button type="button" className="btn btn-outline-dark ltr:ml-3 rtl:mr-3" onClick={() => setShowDialog(false)}>
                                                {isEdit ? '목록' : '취소'}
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

export default RoadmapDialog;