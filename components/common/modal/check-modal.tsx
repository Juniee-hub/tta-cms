'use client';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';
import { Fragment } from 'react';

interface CheckModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    type: 'create' | 'update' | 'delete' | 'save';
    title?: string;
    message?: React.ReactNode;
}

const CheckModal = ({ isOpen, onClose, onConfirm, type, title, message }: CheckModalProps) => {
    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" open={isOpen} onClose={onClose}>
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
                            <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                >
                                    <IconX />
                                </button>
                                <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                    { title ? (
                                        title
                                    ) : (
                                        type === 'create' ? '등록 요청 확인' :
                                        type === 'save' ? '저장 요청 확인' :
                                        type === 'update' ? '수정 요청 확인' :
                                        '삭제 요청 확인'
                                    )}
                                </div>
                                <div className="p-5">
                                    { message ? (
                                        <p>{message}</p>
                                    ) : (
                                        <p>{type === 'create' ? '등록을 진행하시겠습니까?' 
                                            : type === 'update' ? '수정을 진행하시겠습니까?' 
                                            : type === 'save' ? '저장을 진행하시겠습니까?'
                                            : '삭제를 진행하시겠습니까?'
                                        }</p>
                                    )}
                                    <div className="mt-8 flex items-center justify-end gap-2">
                                        { type !== 'delete' ? (
                                            <button type="button" className="btn btn-primary px-5 py-2" onClick={onConfirm}>
                                                확인
                                            </button>
                                        ) : (
                                            <button type="button" className="btn btn-danger px-5 py-2" onClick={onConfirm}>
                                                삭제
                                            </button>
                                        )}
                                        <button type="button" className="btn btn-outline-dark px-5 py-2" onClick={onClose}>
                                            취소
                                        </button>
                                    </div>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
};

export default CheckModal;
