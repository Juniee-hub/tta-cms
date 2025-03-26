import React, { useState, Fragment } from 'react';
import IconX from '@/components/icon/icon-x';
import { Dialog, Transition } from '@headlessui/react';
import { ReactSortable } from 'react-sortablejs';
import LoadingDialog from '@/components/common/form/Loading';

interface ClassifyDialogProps {
    openCalssify: boolean;
    showTableAI?: boolean;
    setOpenCalssify: (open: boolean) => void;
}

interface BoxItem {
    id: string;
    title: string;
}

interface LevelBoxes {
    [key: string]: BoxItem[];
}

const ClassifyDialog: React.FC<ClassifyDialogProps> = ({ openCalssify, setOpenCalssify, showTableAI }) => {
    const [isAddBoxModal, setIsAddBoxModal] = useState(false);
    const [selectedLevel, setSelectedLevel] = useState('');
    const [newBoxTitle, setNewBoxTitle] = useState('');
    const [dragItem, setDragItem] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [levels, setLevels] = useState<LevelBoxes>({
        분류: [{ id: '1', title: '전공자능' }],
        'Lv.1': [{ id: '2', title: '전공자능 기반' }],
        'Lv.2': [
            { id: '3', title: '인지' },
            { id: '5', title: '학습' },
        ],
        'Lv.3': [
            { id: '4', title: '기본학습' },
            { id: '5', title: '응용학습' },
        ],
        'Lv.4': [{ id: '6', title: '자기지도학습' }],
        'Lv.5': [
            { id: '7', title: '개념/정의' },
            { id: '8', title: '융스페이스' },
            { id: '9', title: '창조구조' },
            { id: '10', title: '데이터모델' },
            { id: '11', title: '프로토콜' },
        ],
        'Lv.6': [],
    });

    const swapPositions = (level: string, currentIndex: number, direction: 'up' | 'down') => {
        setLevels((prev) => {
            const boxes = [...prev[level]];
            const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;

            if (newIndex >= 0 && newIndex < boxes.length) {
                [boxes[currentIndex], boxes[newIndex]] = [boxes[newIndex], boxes[currentIndex]];
            }

            return {
                ...prev,
                [level]: boxes,
            };
        });
    };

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

    const handleDownloadClick = () => {
        setIsLoading(true);
        try {
            const link = document.createElement('a');
            link.href = 'industry.csv';
            link.download = `example.csv`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('Error:', error);
        }

        setIsLoading(false);
    };

    return (
        <>
            <Transition appear show={openCalssify} as={Fragment}>
                <Dialog as="div" open={openCalssify} onClose={() => setOpenCalssify(false)} className="relative z-50">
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
                                <Dialog.Panel className="panel w-full max-w-7xl overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                    <div className="flex justify-end">
                                        <button
                                            type="button"
                                            onClick={() => setOpenCalssify(false)}
                                            className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                    </div>
                                    {showTableAI && <h1 className="mt-6 text-center text-2xl font-bold">AI 업데이트 미리보기</h1>}
                                    <div className="">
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
                                                                sort={false} // Disable sorting
                                                                disabled={true} // Disable dragging
                                                                className={`min-h-[50px] flex-grow space-y-8 ${
                                                                    level === 'Lv.3' ? 'mt-[76px]' : level === 'Lv.4' ? 'mt-[152px]' : level === 'Lv.5' ? 'mt-[152px]' : ''
                                                                }`}
                                                            >
                                                                {boxes.map((box, index) => (
                                                                    <div
                                                                        key={box.id}
                                                                        className="group relative select-none"
                                                                        onMouseEnter={() => setDragItem(box.id)}
                                                                        onMouseLeave={() => setDragItem(null)}
                                                                    >
                                                                        <div
                                                                            className={`
                                                                            relative cursor-grab select-none border-2 border-gray-300 bg-white px-4
                                                                            py-2 text-center transition-all duration-200
                                                                            hover:border-blue-300 hover:shadow-sm
                                                                            active:cursor-grabbing
                                                                        `}
                                                                        >
                                                                            {/* Up arrow button */}
                                                                            <div
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    swapPositions(level, index, 'up');
                                                                                }}
                                                                                className={`absolute -top-3 left-1/2 h-0 w-0 
                                                                            -translate-x-1/2 transform cursor-pointer
                                                                            border-b-[10px] border-l-[80px]
                                                                            border-r-[80px] border-b-gray-500
                                                                            border-l-transparent border-r-transparent
                                                                            transition-colors hover:border-b-blue-400
                                                                            ${index === 0 ? 'cursor-not-allowed opacity-50' : ''}`}
                                                                            />

                                                                            {/* Down arrow button */}
                                                                            <div
                                                                                onClick={(e) => {
                                                                                    e.stopPropagation();
                                                                                    swapPositions(level, index, 'down');
                                                                                }}
                                                                                className={`absolute -bottom-3 left-1/2 h-0 w-0 
                                                                            -translate-x-1/2 transform cursor-pointer
                                                                            border-l-[80px] border-r-[80px]
                                                                            border-t-[10px] border-l-transparent
                                                                            border-r-transparent border-t-gray-500
                                                                            transition-colors hover:border-t-blue-400
                                                                            ${index === boxes.length - 1 ? 'cursor-not-allowed opacity-50' : ''}`}
                                                                            />
                                                                            <div className="absolute left-2 top-1/2 -translate-y-1/2 transform border px-0.5">
                                                                                <button className="text-lg text-gray-500">+</button>
                                                                            </div>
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
                                                {showTableAI ? (
                                                    <button className="btn btn-outline-dark" onClick={() => setOpenCalssify(false)}>
                                                        이전
                                                    </button>
                                                ) : (
                                                    <>
                                                        <button className="btn btn-success" onClick={handleDownloadClick}>
                                                            변경 미리보기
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
            </Transition>

            <Transition appear show={isAddBoxModal} as={Fragment}>
                <Dialog as="div" open={isAddBoxModal} onClose={() => setIsAddBoxModal(false)} className="relative z-[60]">
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0 bg-black/60" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto">
                        <div className="flex min-h-screen items-center justify-center px-4">
                            <Dialog.Panel className="panel w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                <div className="flex justify-end">
                                    <button
                                        type="button"
                                        onClick={() => setIsAddBoxModal(false)}
                                        className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                </div>
                                <div className="bg-[#fbfbfb] py-3 text-lg font-medium dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">{selectedLevel}에 새로운 상자 추가</div>
                                <div className="">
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
            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default ClassifyDialog;
