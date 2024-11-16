import React, { useState, Fragment } from 'react';
import IconX from '@/components/icon/icon-x';
import { Dialog, Transition } from '@headlessui/react';
import { ReactSortable } from 'react-sortablejs';

interface ClassifyDialogProps {
    openCalssify: boolean;
    showTableAI?: boolean;
    setOpenCalssify: (open: boolean) => void;
}

const ClassifyDialog: React.FC<ClassifyDialogProps> = ({ openCalssify, setOpenCalssify, showTableAI }) => {
    const [isAddBoxModal, setIsAddBoxModal] = useState(false);
    const [selectedLevel, setSelectedLevel] = useState('');
    const [newBoxTitle, setNewBoxTitle] = useState('');
    const [dragItem, setDragItem] = useState(null);

    const [levels, setLevels] = useState({
        '분류': [
            { id: '1', title: '전공자능' },
            { id: '2', title: '전공자능 기반' }
        ],
        'Lv.1': [],
        'Lv.2': [
            { id: '3', title: '학습' },
            { id: '4', title: '진자' }
        ],
        'Lv.3': [],
        'Lv.4': [
            { id: '5', title: '자기학습관점' },
            { id: '6', title: '기본학습' },
            { id: '7', title: '응용학습' },
            { id: '8', title: '개념형성' }
        ],
        'Lv.5': [
            { id: '9', title: '융스페이스' },
            { id: '10', title: '창조구조' },
            { id: '11', title: '데이터모델' },
            { id: '12', title: '프로토콜' }
        ],
        'Lv.6': []
    });

    const addBox = () => {
        if (!newBoxTitle.trim() || !selectedLevel) return;

        const newBox = {
            id: Date.now().toString(),
            title: newBoxTitle
        };

        setLevels(prev => ({
            ...prev,
            [selectedLevel]: [...prev[selectedLevel], newBox]
        }));

        setNewBoxTitle('');
        setIsAddBoxModal(false);
    };

    const deleteBox = (level: string, boxId: string) => {
        setLevels(prev => ({
            ...prev,
            [level]: prev[level].filter(box => box.id !== boxId)
        }));
    };

    return (
        <Transition appear show={openCalssify} as={Fragment}>
            <Dialog as="div" open={openCalssify} onClose={() => setOpenCalssify(false)} className="relative z-50">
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
                            <Dialog.Panel className="panel w-full max-w-7xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    onClick={() => setOpenCalssify(false)}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                >
                                    <IconX />
                                </button>
                                {showTableAI && (
                                    <h1 className='text-center font-bold text-2xl mt-6'>AI 업데이트 미리보기</h1>
                                )}
                                <div className="p-5">
                                    <div className="p-4">
                                        <div className="grid grid-cols-7 gap-4 mb-6">
                                            {Object.keys(levels).map(level => (
                                                <div key={level} className="text-center bg-gray-100 py-2 text-sm font-medium">
                                                    {level}
                                                </div>
                                            ))}
                                        </div>

                                        <div className="grid grid-cols-7 gap-4">
                                            {Object.entries(levels).map(([level, boxes]) => (
                                                <div key={level} className="flex flex-col">
                                                    <div className="flex-grow flex flex-col">
                                                        <ReactSortable
                                                            list={boxes}
                                                            setList={(newState) => {
                                                                setLevels(prev => ({
                                                                    ...prev,
                                                                    [level]: newState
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
                                                            onStart={() => document.body.style.cursor = 'grabbing'}
                                                            onEnd={() => document.body.style.cursor = 'default'}
                                                            className="flex-grow min-h-[50px] space-y-4"
                                                            fallbackOnBody={true}
                                                            direction="vertical"
                                                        >
                                                            {boxes.map((box) => (
                                                                <div key={box.id}
                                                                    className="relative group select-none"
                                                                    onMouseEnter={() => setDragItem(box.id)}
                                                                    onMouseLeave={() => setDragItem(null)}
                                                                >
                                                                    <div className={`
                                                                        relative border-2 border-gray-300 bg-white py-2 px-4 text-center
                                                                        cursor-grab active:cursor-grabbing
                                                                        hover:border-blue-300 hover:shadow-sm
                                                                        transition-all duration-200
                                                                        select-none
                                                                    `}>
                                                                        <div className="absolute left-1/2 transform -translate-x-1/2 -top-3 w-10 h-1.5 bg-gray-300"></div>
                                                                        <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-3 w-10 h-1.5 bg-gray-300"></div>

                                                                        <span className="text-sm select-none">{box.title}</span>

                                                                        {level !== '분류' && (
                                                                            <button
                                                                                onClick={() => deleteBox(level, box.id)}
                                                                                className="absolute -right-2 top-1/2 transform -translate-y-1/2 
                                                                                    w-4 h-4 bg-red-500 rounded-full 
                                                                                    flex items-center justify-center text-white 
                                                                                    hover:bg-red-600 transition-colors
                                                                                    cursor-pointer z-10"
                                                                            >
                                                                                <IconX className="w-2.5 h-2.5" />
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
                                                                className="mt-4 h-[40px] border-2 border-gray-300 
                                                                    hover:border-blue-300 hover:bg-gray-50
                                                                    cursor-pointer transition-colors
                                                                    flex items-center justify-center"
                                                            >
                                                                <span className="text-blue-500 hover:text-blue-700 text-lg font-light">
                                                                    +
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="flex justify-center gap-4 mt-12">
                                            {showTableAI ? (
                                                <button className="btn btn-outline-dark" onClick={() => setOpenCalssify(false)}>
                                                    이전
                                                </button>
                                            ) : (
                                                <>
                                                    <button className="btn btn-success" onClick={() => setOpenCalssify(false)}>
                                                        리뷰 마치기
                                                    </button>
                                                    <button className="btn btn-primary" onClick={() => setOpenCalssify(false)}>
                                                        최종 적용
                                                    </button>
                                                    <button className="btn btn-dark" onClick={() => setOpenCalssify(false)}>
                                                        이전
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>

            <Transition appear show={isAddBoxModal} as={Fragment}>
                <Dialog as="div" open={isAddBoxModal} onClose={() => setIsAddBoxModal(false)} className="relative z-[60]">
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/60" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto">
                        <div className="flex min-h-screen items-center justify-center px-4">
                            <Dialog.Panel className="panel w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    onClick={() => setIsAddBoxModal(false)}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 ltr:right-4 rtl:left-4 dark:hover:text-gray-600"
                                >
                                    <IconX />
                                </button>
                                <div className="bg-[#fbfbfb] py-3 text-lg font-medium ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5 dark:bg-[#121c2c]">
                                    {selectedLevel}에 새로운 상자 추가
                                </div>
                                <div className="p-5">
                                    <div className="mb-5">
                                        <label htmlFor="title" className="mb-1 block font-semibold">제목</label>
                                        <input
                                            id="title"
                                            type="text"
                                            className="form-input"
                                            value={newBoxTitle}
                                            onChange={(e) => setNewBoxTitle(e.target.value)}
                                            placeholder="제목을 입력하세요"
                                        />
                                    </div>
                                    <div className="flex justify-end">
                                        <button
                                            type="button"
                                            className="btn btn-outline-danger ltr:mr-2 rtl:ml-2"
                                            onClick={() => setIsAddBoxModal(false)}
                                        >
                                            취소
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={addBox}
                                        >
                                            추가
                                        </button>
                                    </div>
                                </div>
                            </Dialog.Panel>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </Transition>
    );
};

export default ClassifyDialog;