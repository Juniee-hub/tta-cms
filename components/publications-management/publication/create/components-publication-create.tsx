'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPdf from '@/components/icon/icon-pdf';
import IconX from '@/components/icon/icon-x';
import IconLoader from '@/components/icon/icon-process';
import { useApiPortals } from '@/services/portals';
import { useToast } from '@/hooks/use-toast';
import { IRootState } from '@/store';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { Fragment, useRef, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { Korean } from "flatpickr/dist/l10n/ko.js";

const ComponentsPublicationCreate = ({ isOpen, onClose, onSuccess }) => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [checkmodal, setModalCheck] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [files, setFiles] = useState<any>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);

    const defaultParams = {
        mainSection: 34,
        subSection: 39,
        category: 47,
        year: new Date().toISOString().slice(0, 4),
        publishedDate: new Date().toISOString().slice(0, 7),
        title: '',
        writer: '',
        department: '',
        summary: '',
    };

    const [params, setParams] = useState<any>(JSON.parse(JSON.stringify(defaultParams)));
    const { postCreatePublication } = useApiPortals();

    const handleUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFiles([...files, selectedFile]);
            setActiveDeleteFile(true);
        }
    };

    const handleRemoveFile = () => {
        setFiles((prevFiles) => {
            const updatedFiles = [...prevFiles];
            updatedFiles.pop();
            return updatedFiles;
        });
        setActiveDeleteFile(false);
    };

    const handleCreatePublication = async () => {
        setModalCheck(false);
        try {
            setLoading(true);
            await postCreatePublication(files, params);
            setParams(defaultParams);
            setFiles([]);
            onSuccess();
            onClose();
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.error('Error creating publication:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Transition appear show={isOpen} as={Fragment}>
                <Dialog as="div" open={isOpen} onClose={onClose} className="relative z-50">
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
                                        onClick={onClose}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                        ICT표준화 동향정보 등록
                                    </div>
                                    <div className="p-5">
                                        <form>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="department" className="w-24 shrink-0">
                                                    구분
                                                </label>
                                                <input
                                                    id="department"
                                                    type="text"
                                                    placeholder="구분을 입력해주세요"
                                                    className="form-input"
                                                    value={params.department || ''}
                                                    onChange={(e) => setParams((prev) => ({ ...prev, department: e.target.value }))}
                                                />
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="dateExport">
                                                    발행일
                                                </label>
                                                <Flatpickr
                                                    id="publishedDate"
                                                    value={params.publishedDate ? params.publishedDate : new Date().toISOString().slice(0, 7)}
                                                    options={{ 
                                                        dateFormat: 'Y-m', 
                                                        position: isRtl ? 'auto right' : 'auto left',
                                                        defaultDate: new Date(),
                                                        locale: Korean,
                                                        disableMobile: true,
                                                    }}
                                                    className="form-input"
                                                    onChange={(dates) => {
                                                        const formattedDate = dates.length > 0 ? dates[0].toISOString().slice(0, 7) : '';
                                                        setParams((prev) => ({ ...prev, publishedDate: formattedDate }));
                                                    }}
                                                />
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="title" className="w-24 shrink-0">
                                                    제목
                                                </label>
                                                <input
                                                    id="title"
                                                    type="text"
                                                    placeholder="제목을 입력해주세요"
                                                    className="form-input"
                                                    value={params.title || ''}
                                                    onChange={(e) => setParams((prev) => ({ ...prev, title: e.target.value }))}
                                                />
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="writer" className="w-24 shrink-0">
                                                    저자
                                                </label>
                                                <input
                                                    id="writer"
                                                    type="text"
                                                    placeholder="작성자를 입력해 주세요"
                                                    className="form-input"
                                                    value={params.writer || ''}
                                                    onChange={(e) => setParams((prev) => ({ ...prev, writer: e.target.value }))}
                                                />
                                            </div>
                                            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                <label htmlFor="attachment" className="w-24 shrink-0">
                                                    첨부파일
                                                </label>
                                                <div className="flex grow">
                                                    <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                        파일선택
                                                    </button>
                                                    <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                                                    <input
                                                        type="text"
                                                        id="attachment"
                                                        placeholder="No file selected"
                                                        value={files.length > 0 ? files.map((file: any) => file.fileName || file.name).join(', ') : ''}
                                                        readOnly
                                                        className={`form-input rounded-l-none ${files.length > 0 && 'rounded-none'}`}
                                                    />
                                                    {activeDeleteFile && (
                                                        <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                            파일삭제
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="mb-4 items-center gap-5 text-sm sm:flex md:gap-10">
                                                <div className="w-24 shrink-0"></div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    {files.length > 0 &&
                                                        files.map((file: any, index: number) => (
                                                            <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                                                <IconPdf className="!h-5 !w-5" />
                                                                <span>{file.fileName || file.name}</span>
                                                            </div>
                                                        ))}
                                                </div>
                                            </div>
                                            <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                                                <label className="w-24 shrink-0" htmlFor="desc">
                                                    요약 (키워드)
                                                </label>
                                                <textarea
                                                    id="summary"
                                                    rows={3}
                                                    className="form-textarea min-h-[130px] resize-none"
                                                    placeholder="요약(키워드)를 입력해주세요"
                                                    value={params.summary || ''}
                                                    onChange={(e) => setParams((prev) => ({ ...prev, summary: e.target.value }))}
                                                ></textarea>
                                            </div>
                                            <div className="mt-8 flex items-center justify-end">
                                                <button type="button" className="btn btn-outline-dark gap-2" onClick={onClose}>
                                                    목록
                                                </button>
                                                <button
                                                    type="button"
                                                    className={`${
                                                        loading ? 'pointer-events-none cursor-not-allowed opacity-50' : ''
                                                    } btn btn-primary inline-flex items-center gap-1 ltr:ml-3 rtl:mr-3`}
                                                    onClick={() => setModalCheck(true)}
                                                >
                                                    {loading && <IconLoader />}
                                                    {loading ? '등록중...' : '등록'}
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

            <Transition appear show={checkmodal} as={Fragment}>
                <Dialog
                    as="div"
                    open={checkmodal}
                    onClose={() => {
                        setModalCheck(false);
                    }}
                >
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
                                        onClick={() => setModalCheck(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <div className="mt-2 bg-[#fbfbfb] py-4 text-center text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">
                                        등록 요청 확인
                                    </div>
                                    <div className="p-5">
                                        <p className="text-center">등록을 진행하시겠습니까?</p>
                                        <div className="mt-8 flex items-center justify-end">
                                            <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={handleCreatePublication}>
                                                확인
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-outline-danger ltr:ml-2 rtl:mr-2"
                                                onClick={() => setModalCheck(false)}
                                            >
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
        </>
    );
};

export default ComponentsPublicationCreate; 