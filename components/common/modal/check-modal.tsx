'use client';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';
import { Fragment } from 'react';
import { ModalTitle, ModalCloseButton } from '@/components/common/title/modal-title';
import { CreateFormButton, DeleteFormButton, ListFormButton } from '../button/form';

interface CheckModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    type: 'create' | 'update' | 'delete' | 'save' | 'etc';
    buttonText1?: string;
    buttonText2?: string;
    typeText?: string;
    title?: string;
    message?: React.ReactNode;
}

const CheckModal = ({ isOpen, onClose, onConfirm, type, title, message, typeText, buttonText1, buttonText2 }: CheckModalProps) => {
    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" open={isOpen} onClose={onClose}>
                <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                            <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                <ModalCloseButton handleCloseModal={onClose} />
                                <ModalTitle
                                    title={title ? title : type === 'create' ? '등록 요청 확인' : type === 'save' ? '저장 요청 확인' : type === 'update' ? '수정 요청 확인' : '삭제 요청 확인'}
                                />

                                <div className="">
                                    {message ? (
                                        <p>{message}</p>
                                    ) : (
                                        <p>
                                            {type === 'create'
                                                ? '등록을 진행하시겠습니까?'
                                                : type === 'update'
                                                ? '수정을 진행하시겠습니까?'
                                                : type === 'save'
                                                ? '저장을 진행하시겠습니까?'
                                                : type === 'etc'
                                                ? typeText
                                                : '삭제를 진행하시겠습니까?'}
                                        </p>
                                    )}
                                    <div className="mt-8 flex items-center justify-end gap-2">
                                        {/* <button type="button" className="tta-btn tta-btn--md tta-btn-tertiary" onClick={onClose}>
                                            취소
                                        </button> */}
                                        {/* {type !== 'delete' ? (
                                            <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={onConfirm}>
                                                {buttonText2 ? buttonText2 : '확인'}
                                            </button>
                                        ) : (
                                            <button type="button" className="tta-btn tta-btn--md tta-btn-delete" onClick={onConfirm}>
                                                {buttonText2 ? buttonText2 : '삭제'}
                                            </button>
                                        )} */}
                                        <ListFormButton type="button" text="취소" onClick={onClose} />
                                        {type !== 'delete' ? <CreateFormButton type="button" text="확인" onClick={onConfirm} /> : <DeleteFormButton type="button" onClick={onConfirm} />}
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
