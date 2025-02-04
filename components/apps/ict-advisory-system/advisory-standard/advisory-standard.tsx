'use client';

import { useToast } from '@/hooks/use-toast';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { IRootState } from '@/store';
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';
import { DEXT5Editor } from 'dext5editor-react';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

const menuTabs = [
    {
        label: '개요',
    },
    {
        label: '자문구분 및 유형',
    },
    {
        label: '표준활용가이드',
    },
];

const AdvisoryStandard = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const { toast } = useToast();
    const [content, setContent] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [file, setFile] = useState<any>(null);
    const [imageUrl, setImageUrl] = useState<string>('');

    const { postUploadImageContent, postCreateContent } = useApiAdvisorySystem();

    const handleFileChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile) {
            setFile(uploadedFile);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemoveFile = () => {
        setFile(null);
        setImageUrl('');
    };

    const handleGetUrlUpload = async () => {
        try {
            const response = await postUploadImageContent(file);
            const url = response.imageUrl;
            console.log({ url });
            setImageUrl(url);
        } catch (error) {
            console.error('이미지 로딩 실패:', error);
        }
    };

    useEffect(() => {
        let previousContent = '';
        // Function to capture value on changes
        const handleValueChange = () => {
            const content = (window as any).DEXT5?.getBodyValue('my-editor');
            if (content !== previousContent) {
                previousContent = content; // Update the previous content
                // console.log({ content });
                setContent(content);
            }
        };

        // Add a periodic check to simulate `onChange`
        const interval = setInterval(() => {
            handleValueChange();
        }, 500);

        return () => clearInterval(interval); // Clean up on unmount
    }, []);

    const handleCreateContent = async (cate: string) => {
        try {
            const dataReq = {
                cate,
                content,
            };
            await postCreateContent(dataReq);
            setContent('');
            setFile(null);
            setImageUrl('');
            (window as any).DEXT5?.setBodyValue('my-editor', '');
            toast({
                title: 'Create Success',
            });
        } catch (err) {
            console.error(err);
        }
    };

    const renderTabContent = (cate: string) => {
        return (
            <div className="pt-5 text-center text-gray-600">
                <div className="mb-4 justify-between gap-5 sm:flex md:gap-10">
                    <label htmlFor="attachment" className="w-24 shrink-0">
                        대표이미지
                    </label>
                    <div className="flex grow flex-col">
                        <div className="mb-2 flex">
                            <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                파일선택
                            </button>
                            <input
                                ref={fileInputRef}
                                id="fileInput"
                                type="file"
                                accept=".png, .jpeg, .jpg"
                                onChange={(e) => {
                                    handleFileChange(e);
                                }}
                                className="hidden"
                            />
                            <input
                                type="text"
                                id="attachment"
                                placeholder="선택된 파일이 없습니다."
                                value={file ? file.name : '선택된 파일이 없습니다.'}
                                readOnly
                                className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                            />
                            {file && (
                                <button
                                    type="button"
                                    className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none"
                                    onClick={() => {
                                        handleRemoveFile();
                                        if (fileInputRef.current) {
                                            fileInputRef.current.value = '';
                                        }
                                    }}
                                >
                                    파일삭제
                                </button>
                            )}
                        </div>
                        <div className="items-center justify-between gap-5 text-xs text-red-600 sm:flex md:gap-10">* 첨부파일을 다시 올릴 경우, 신규 파일로 대체됩니다</div>
                        {file && (
                            <div className="mt-3 flex items-center gap-2">
                                <button type="button" className="btn btn-success text-xs" onClick={handleGetUrlUpload}>
                                    Get URL upload
                                </button>
                                <p>{imageUrl}</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                    <label htmlFor="codeDesc" className="w-24 shrink-0 sm:w-20">
                        내용
                    </label>
                    <DEXT5Editor id="my-editor" initData={content || ''} />
                </div>
                <div className="flex justify-end">
                    <button type="button" className="btn btn-primary" onClick={() => handleCreateContent(cate)}>
                        수정
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="panel mt-6">
            <TabGroup className="panel">
                <div className="overflow-x-auto">
                    <TabList className="mt-3 flex flex-nowrap border-b border-white-light dark:border-[#191e3a]">
                        {menuTabs.map((item, i) => (
                            <Tab as={Fragment} key={`tab-ict-${i}`}>
                                {({ selected }) => (
                                    <button
                                        className={`${selected ? '!border-white-light !border-b-white text-primary !outline-none dark:!border-[#191e3a] dark:!border-b-black' : ''} 
                                        -mb-[1px] block whitespace-nowrap border border-transparent p-2 text-sm hover:text-primary dark:hover:border-b-black sm:p-3 sm:text-base`}
                                    >
                                        {item.label}
                                    </button>
                                )}
                            </Tab>
                        ))}
                    </TabList>
                </div>
                <TabPanels>
                    <TabPanel>{renderTabContent('328')}</TabPanel>
                    <TabPanel>{renderTabContent('329')}</TabPanel>
                    <TabPanel>{renderTabContent('330')}</TabPanel>
                </TabPanels>
            </TabGroup>
        </div>
    );
};

export default AdvisoryStandard;
