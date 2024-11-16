'use client';
import React, { useState, Fragment } from 'react';
import IconX from '@/components/icon/icon-x';
import { Dialog, Transition } from '@headlessui/react';
import { ReactSortable } from 'react-sortablejs';

type HierarchyLevelsProps = {
    setOpenCalssify: (value: boolean) => void;
};

const HierarchyLevels: React.FC<HierarchyLevelsProps> = ({ setOpenCalssify }) => {
    const [isAddBoxModal, setIsAddBoxModal] = useState(false);
    const [selectedLevel, setSelectedLevel] = useState('');
    const [newBoxTitle, setNewBoxTitle] = useState('');
    const [dragItem, setDragItem] = useState(null);

    const [levels, setLevels] = useState({
        분류: [
            { id: '1', title: '전공자능' },
            { id: '2', title: '전공자능 기반' },
        ],
        'Lv.1': [],
        'Lv.2': [
            { id: '3', title: '학습' },
            { id: '4', title: '진자' },
        ],
        'Lv.3': [],
        'Lv.4': [
            { id: '5', title: '자기학습관점' },
            { id: '6', title: '기본학습' },
            { id: '7', title: '응용학습' },
            { id: '8', title: '개념형성' },
        ],
        'Lv.5': [
            { id: '9', title: '융스페이스' },
            { id: '10', title: '창조구조' },
            { id: '11', title: '데이터모델' },
            { id: '12', title: '프로토콜' },
        ],
        'Lv.6': [],
    });

    const addBox = () => {
        if (!newBoxTitle.trim() || !selectedLevel) return;

        const newBox = {
            id: Date.now().toString(),
            title: newBoxTitle,
        };

        setLevels((prev) => ({
            ...prev,
            [selectedLevel]: [...prev[selectedLevel], newBox],
        }));

        setNewBoxTitle('');
        setIsAddBoxModal(false);
    };

    const deleteBox = (level: string, boxId: string) => {
        setLevels((prev) => ({
            ...prev,
            [level]: prev[level].filter((box) => box.id !== boxId),
        }));
    };

    return (
        <div className="p-4">
            <div className="mb-6 grid grid-cols-7 gap-4">
                {Object.keys(levels).map((level) => (
                    <div key={level} className="bg-gray-100 py-2 text-center text-sm font-medium">
                        {level}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-4">
                {Object.entries(levels).map(([level, boxes]) => (
                    <div key={level} className="flex flex-col">
                        <div className="flex flex-grow flex-col">
                            <ReactSortable
                                list={boxes}
                                setList={(newState) => {
                                    setLevels((prev) => ({
                                        ...prev,
                                        [level]: newState,
                                    }));
                                }}
                                group="shared"
                                animation={200}
                                delay={50}
                                delayOnTouchOnly={true}
                                touchStartThreshold={3}
                                dragClass="dragging"
                                ghostClass="ghost"
                                forceFallback={true}
                                onStart={() => (document.body.style.cursor = 'grabbing')}
                                onEnd={() => (document.body.style.cursor = 'default')}
                                className="min-h-[50px] flex-grow space-y-4"
                                fallbackOnBody={true}
                                direction="vertical"
                            >
                                {boxes.map((box) => (
                                    <div key={box.id} className="group relative select-none" onMouseEnter={() => setDragItem(box.id)} onMouseLeave={() => setDragItem(null)}>
                                        <div
                                            className={`
            relative cursor-grab select-none border-2 border-gray-300 bg-white px-4
            py-2 text-center
            transition-all duration-200
            hover:border-blue-300 hover:shadow-sm
            active:cursor-grabbing
        `}
                                        >
                                            <div className="absolute -top-3 left-1/2 h-1.5 w-10 -translate-x-1/2 transform bg-gray-300"></div>
                                            <div className="absolute -bottom-3 left-1/2 h-1.5 w-10 -translate-x-1/2 transform bg-gray-300"></div>

                                            <span className="select-none text-sm">{box.title}</span>

                                            {level !== '분류' && (
                                                <button
                                                    onClick={() => deleteBox(level, box.id)}
                                                    className="absolute -right-2 top-1/2 z-10 flex 
                             h-4 w-4 -translate-y-1/2 transform 
                             cursor-pointer items-center justify-center rounded-full 
                             bg-red-500 text-white
                             transition-colors hover:bg-red-600"
                                                >
                                                    <IconX className="h-2.5 w-2.5" />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </ReactSortable>

                            {level.startsWith('Lv.') && (
                                <div
                                    onClick={() => {
                                        setSelectedLevel(level);
                                        setIsAddBoxModal(true);
                                    }}
                                    className="mt-4 flex h-[40px] cursor-pointer 
                                items-center justify-center
                                border-2 border-gray-300
                                transition-colors hover:border-blue-300 hover:bg-gray-50"
                                >
                                    <span className="text-lg font-light text-blue-500 hover:text-blue-700">+</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-12 flex justify-center gap-4">
                <button className="btn btn-success" onClick={() => setOpenCalssify(false)}>
                    리뷰 마치기
                </button>
                <button className="btn btn-primary" onClick={() => setOpenCalssify(false)}>
                    최종 적용
                </button>
                <button className="btn btn-dark" onClick={() => setOpenCalssify(false)}>
                    이전
                </button>
            </div>

            <Transition appear show={isAddBoxModal} as={Fragment}>
                <Dialog as="div" open={isAddBoxModal} onClose={() => setIsAddBoxModal(false)} className="relative z-50">
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0 bg-black/60" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto">
                        <div className="flex min-h-screen items-center justify-center px-4">
                            <Dialog.Panel className="panel w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    onClick={() => setIsAddBoxModal(false)}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                >
                                    <IconX />
                                </button>
                                <div className="bg-[#fbfbfb] py-3 text-lg font-medium dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">{selectedLevel}에 새로운 상자 추가</div>
                                <div className="p-5">
                                    <div className="mb-5">
                                        <label htmlFor="title" className="mb-1 block font-semibold">
                                            제목
                                        </label>
                                        <input id="title" type="text" className="form-input" value={newBoxTitle} onChange={(e) => setNewBoxTitle(e.target.value)} placeholder="제목을 입력하세요" />
                                    </div>
                                    <div className="flex justify-end">
                                        <button type="button" className="btn btn-outline-danger ltr:mr-2 rtl:ml-2" onClick={() => setIsAddBoxModal(false)}>
                                            취소
                                        </button>
                                        <button type="button" className="btn btn-primary" onClick={addBox}>
                                            추가
                                        </button>
                                    </div>
                                </div>
                            </Dialog.Panel>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
};

export default HierarchyLevels;
