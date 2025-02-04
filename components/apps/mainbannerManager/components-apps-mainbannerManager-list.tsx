'use client';
import IconPlus from '@/components/icon/icon-plus';
import IconX from '@/components/icon/icon-x';
import { useToast } from '@/hooks/use-toast';
import { useApiPortals } from '@/services/portals';
import { BannerRequestDTO, BannerRequestUpdateDTO } from '@/types/parameters';
import { Banner } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTable } from 'mantine-datatable';
import Image from 'next/image';
import { ChangeEvent, Fragment, useEffect, useRef, useState } from 'react';
import 'tippy.js/dist/tippy.css';

const MainBannerListTable = () => {
    const [modal3, setModal3] = useState(false);
    const [editmode, setEditmode] = useState(false);
    const [modaldel, setModalDel] = useState(false);
    const [modalregister, setModalRegister] = useState(false);
    const [modaledit, setModalEdit] = useState(false);
    const [file, setFile] = useState<any>(null);
    const [banners, setBanners] = useState<Banner[]>([]);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const { postBanners, postBanner, postCreateBanner, postUpdateBanner, getBannerImage, postDeleteBanner } = useApiPortals();
    const [errorModal, setErrorModal] = useState(false);
    const [errorModal1, setErrorModal1] = useState(false);
    const [deleteIds, setDeleteIds] = useState<any>([]);

    const defaultData = {
        bannerId: 0,
        siteCodeId: 2,
        type: '',
        activeFlag: 'N',
        title: '',
        url: '',
        displayOrder: 1,
        contents: ['', '', ''],
        deleteContentIds: [],
        imageUrl: '',
    };

    const fetchBanners = async () => {
        try {
            const data = await postBanners({
                siteCodeId: 2,
                type: '',
                searchType: '',
                keyword: '',
            }); // Fetch banners with type "carousel"
            setBanners(data.content); // Update state with fetched banners
            setDeleteIds([]);
        } catch (err: any) {
            console.log({ err });
        }
    };

    const useBase64Image = (imageUrl: string): string | null => {
        const [base64Image, setBase64Image] = useState<string | null>(null);

        const fetchBase64Image = async (url: string) => {
            try {
                const response = await getBannerImage(url); // Call API (url) and return Blob (binary)
                const blobUrlData = URL.createObjectURL(response); // Blob to Base64
                setBase64Image(blobUrlData);
            } catch (error) {
                console.error('Error converting image to Base64:', error);
            }
        };

        useEffect(() => {
            if (imageUrl) {
                fetchBase64Image(imageUrl); // imageUrl to Base64
            }
        }, [imageUrl]);

        return base64Image;
    };

    const isInitialMount = useRef(true);
    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            fetchBanners();
        }
    }, []);

    const addTextField = () => {
        setFormData((prev) => ({ ...prev, contents: [...prev.contents, ''] }));
    };

    const removeTextField = (index: number) => {

        const updatedContents = formData.contents.filter((_, i) => i === index);
        setDeleteIds(prevIds => [...prevIds, updatedContents[0].contentId]); // 기존 값에 추가
        
        setFormData((prev) => ({
            ...prev,
            contents: prev.contents.filter((_, i) => i !== index),
        }));
    };

    const { toast } = useToast();
    const [formData, setFormData] = useState<BannerRequestUpdateDTO>(defaultData);

    const handleRegisterClick = () => {
        setFormData(defaultData);
        setFile(null);
        setModal3(true);
        setEditmode(false);
    };

    const handleCreate = async () => {
        setImagePreview(null);
        setFile(null);
        const reqDTO: BannerRequestDTO = {
            siteCodeId: 2,
            type: formData.type,
            activeFlag: formData.activeFlag,
            title: formData.title,
            url: formData.url,
            displayOrder: formData.displayOrder,
            contents: formData.contents,
        };

        try {
            await postCreateBanner(file, reqDTO);
            setModal3(false);
            setModalRegister(false);
            setFormData(defaultData);
            setFile(null);
            setImagePreview(null);
            fetchBanners();
            toast({
                title: 'Create Success',
            });
        } catch (error) {
            console.error('Error creating banner:', error);
            setModal3(false);
        }
    };

    const processContents = () => {
        const updatedContents = formData.contents.map((content, index) => {
            if (typeof content === 'string') {
                const cont = {
                    contentId: null,
                    contentName: content,
                    contentOrder: index
                }
                return cont;  // 문자열인 경우 빈 객체로 변환
            } else if (typeof content === 'object' && content !== null) {
                const cont = {
                    contentId: content.contentId || null,
                    contentName: content.contentName || "",
                    contentOrder: index
                }
                return cont;  // 객체인 경우 그대로 유지
            }
        });

        return updatedContents;
    };

    const handleEditBanner = async () => {

        const updatedContents = processContents();  // 수정된 contents를 반환

        setFormData(prev => ({
            ...prev,
            contents: updatedContents,
            deleteContentIds: deleteIds
        }));
        
        const reqDTO: BannerRequestUpdateDTO = {
            ...formData,
            contents: updatedContents,  // 상태가 업데이트된 contents 사용
            deleteContentIds: deleteIds,
        };
    
        try {
            await postUpdateBanner(file, reqDTO);
            setModal3(false);
            setModalEdit(false);
            setFormData(defaultData);
            setFile(null);
            fetchBanners();
            toast({
                title: 'Update Success',
            });
        } catch (error) {
            console.error('Error creating banner:', error);
            setModal3(false);
        }
    };

    const handleEditClick = async (record: Banner) => {
        const response = await getBannerImage(record.imageUrl);
        const blobFile = URL.createObjectURL(response);

        const bannerInfo = await postBanner({ bannerId: record.bannerId });
        // const sortedContents = bannerInfo.bannerContents.sort((a, b) => a.contentOrder - b.contentOrder).map((content) => content.contentName);
        const sortedContents = bannerInfo.bannerContents.sort((a, b) => a.contentOrder - b.contentOrder);

        const data = {
            ...defaultData,
            ...bannerInfo,
            contents: sortedContents,
        };

        setImagePreview(blobFile);
        setFile(response);
        setFormData(data);
        setModal3(true);
        setEditmode(true);
    };

    const handleDeleteBanner = async () => {
        try {
            await postDeleteBanner({ bannerId: formData.bannerId });
            setModalDel(false);
            fetchBanners();
            setImagePreview(null);
            toast({
                title: 'Delete Success',
            });
        } catch (error) {
            console.error('Failed to delete banner:', error);
        }
    };

    const handleResetData = () => {
        setFormData(defaultData);
        setFile(null);
        setDeleteIds([]);
        setImagePreview(null);
    };

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleFileChange = (e) => {
        const uploadedFile = e.target.files[0];
        if (uploadedFile) {
            setFile(uploadedFile);
            setImagePreview(URL.createObjectURL(uploadedFile));
        }
    };

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            activeFlag: value,
        }));
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemoveFile = () => {
        setFile(null);
        setImagePreview(null);
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const newTextValues = [...formData.contents];
        if (typeof newTextValues[index] === 'string') {
            newTextValues[index] = e.target.value;
        } else {
            newTextValues[index] = {
                ...newTextValues[index],
                contentName: e.target.value
            };
        }
        setFormData((prev) => ({
            ...prev,
            contents: newTextValues,
        }));
    };

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-4 flex items-center justify-end">
                    <button className="mt-4 flex gap-2 rounded-md border bg-blue-600 px-4 py-2 text-white" onClick={handleRegisterClick}>
                        <IconPlus />
                        <span>등록</span>
                    </button>
                </div>
                <div className="datatables">
                    <DataTable<Banner>
                        className="table-hover whitespace-nowrap"
                        records={banners}
                        columns={[
                            // {
                            //     accessor: 'bannerId',
                            //     title: '배너ID',
                            //     width: 80,
                            //     textAlign: 'center',
                            // },
                            {
                                accessor: 'displayOrder',
                                title: '순번',
                                // width: 60,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'type',
                                title: '그룹',
                                // width: 60,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'title',
                                title: '배너명',
                                // width: 150,
                                textAlign: 'center',
                            },
                            {
                                accessor: 'url',
                                title: '링크',
                                // width: 180,
                                textAlign: 'center',
                                render: (record) => (
                                    <a href={record.url as string} target="_blank" rel="noopener noreferrer">
                                        {record.url as string}
                                    </a>
                                ),
                            },
                            {
                                accessor: 'bannerContents',
                                title: '텍스트',
                                textAlign: 'center',
                                // width: 650,
                                render: (row) => {
                                    const sortedContents = row.bannerContents.sort((a, b) => a.contentOrder - b.contentOrder).map((content) => content.contentName);

                                    return (
                                        <div className="whitespace-normal break-words">
                                            {sortedContents.map((name, index) => (
                                                <div key={index}>{name}</div>
                                            ))}
                                        </div>
                                    );
                                },
                            },
                            {
                                accessor: 'updatedDate',
                                title: '등록일',
                                // width: 250,
                                textAlign: 'center',
                                render: (row) => row.updatedDate?.split('T')[0].split(' ')[0], // 날짜만 추출
                            },
                            {
                                accessor: 'imageUrl',
                                // width: 400,
                                title: '이미지',
                                textAlign: 'center',
                                render: ({ imageUrl, title }: Banner) => {
                                    const base64Image = useBase64Image(imageUrl); // custom hook?

                                    return (
                                        <div className="relative mx-auto h-32 w-52">
                                            {base64Image ? (
                                                <Image src={base64Image} alt={title} fill className="object-cover" />
                                            ) : (
                                                <p>Loading...</p> // 로딩 중 표시
                                            )}
                                        </div>
                                    );
                                },
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                width: 150,
                                textAlign: 'center',
                                render: (record: Banner) => (
                                    <div className="flex justify-center">
                                        <button onClick={() => handleEditClick(record)} type="button" className="btn btn-success">
                                            수정
                                        </button>
                                    </div>
                                ),
                            },
                            {
                                accessor: 'delete',
                                title: '삭제',
                                width: 150,
                                textAlign: 'center',
                                render: (record: Banner) => (
                                    <div className="flex justify-center">
                                        <button
                                            type="button"
                                            className="btn btn-danger"
                                            onClick={() => {
                                                setModalDel(true);
                                                setFormData((prev) => ({ ...prev, bannerId: record.bannerId }));
                                            }}
                                        >
                                            삭제
                                        </button>
                                    </div>
                                ),
                            },
                        ]}
                        highlightOnHover
                        minHeight={250}
                    />
                    <Transition appear show={modal3} as={Fragment}>
                        <Dialog
                            as="div"
                            open={modal3}
                            onClose={() => {
                                setModal3(false);
                                handleResetData();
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
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setModal3(false);
                                                    handleResetData();
                                                }}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>

                                            <div className="p-5">
                                                <form>
                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="bannerGroup" className="w-24 shrink-0">
                                                            배너그룹
                                                        </label>
                                                        <select 
                                                            id="type" 
                                                            name="type"
                                                            className="form-select text-white-dark" 
                                                            defaultValue={editmode ? formData.type : ''}
                                                            onChange={(e) => handleInputChange(e)}
                                                            required
                                                            >
                                                            <option key="" value="">배너그룹 선택</option>
                                                            <option key="carousel" value="carousel">carousel</option>
                                                            <option key="banner" value="banner">banner</option>
                                                        </select>
                                                    </div>

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="title" className="w-24 shrink-0">
                                                            배너명
                                                        </label>
                                                        <div className="relative flex-1">
                                                            <input
                                                                id="title"
                                                                type="text"
                                                                placeholder="메인배너 테스트 01"
                                                                className="form-input pr-10"
                                                                defaultValue={editmode ? formData.title : ''}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="url" className="w-24 shrink-0">
                                                            링크
                                                        </label>
                                                        <div className="relative flex-1">
                                                            <input
                                                                id="url"
                                                                type="text"
                                                                placeholder="링크 주소 입력"
                                                                className="form-input pr-10"
                                                                defaultValue={editmode ? formData.url : ''}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="displayOrder" className="w-24 shrink-0">
                                                            순서
                                                        </label>
                                                        <div className="relative w-36">
                                                            <input
                                                                id="displayOrder"
                                                                type="number"
                                                                placeholder="0"
                                                                className="form-input pr-10"
                                                                defaultValue={editmode ? formData.displayOrder : ''}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                        <span>*숫자가 높을수록 먼저 출력됩니다.</span>
                                                    </div>

                                                    {formData.contents.map((value, index) => (
                                                        <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10" key={`form-content-${index}`}>
                                                            <label htmlFor="additionalText" className="w-24 shrink-0">
                                                                텍스트{index + 1}
                                                            </label>
                                                            <div className="mb-4 flex flex-1 gap-5 sm:flex md:gap-2">
                                                                <input 
                                                                    type="text" 
                                                                    placeholder="추가 텍스트 입력" 
                                                                    className="form-input pr-10" 
                                                                    value={typeof value === 'string' ? value : value.contentName || ''} 
                                                                    onChange={(e) => handleChange(e, index)} 
                                                                />
                                                                {index >= 3 ? (
                                                                    <button
                                                                        type="button"
                                                                        className="shrink-0 rounded border bg-red-500 px-1.5 text-white hover:bg-red-600"
                                                                        onClick={() => removeTextField(index)}
                                                                    >
                                                                        삭제
                                                                    </button>
                                                                ) : null}
                                                            </div>
                                                        </div>
                                                    ))}

                                                    <div
                                                        className="mb-4 cursor-pointer items-center justify-between gap-5 rounded-md bg-gray-300 p-2 hover:bg-gray-400 sm:flex md:gap-10"
                                                        onClick={addTextField}
                                                    >
                                                        <h1 className="flex w-full items-center justify-center text-center">텍스트 추가 +</h1>
                                                    </div>

                                                    <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-10">
                                                        <label htmlFor="image" className="w-full shrink-0 text-center sm:w-24 sm:text-left">
                                                            이미지
                                                        </label>
                                                        <div className="flex h-72 w-full items-center justify-center border p-4 sm:justify-between sm:pl-4">
                                                            {imagePreview ? (
                                                                <div className="relative h-full w-full">
                                                                    <Image src={imagePreview} alt="Preview" fill className="object-contain" sizes="(max-width: 768px) 100vw, 700px" priority />
                                                                </div>
                                                            ) : (
                                                                <div className="flex h-full w-full items-center justify-center bg-blue-800 p-4 text-center font-bold text-white sm:h-64 sm:w-64">
                                                                    이미지 리뷰
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="attachment" className="w-24 shrink-0">
                                                            첨부파일
                                                        </label>
                                                        <div className="flex grow">
                                                            <button type="button" className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" onClick={handleUploadClick}>
                                                                파일선택
                                                            </button>
                                                            <input ref={fileInputRef} id="fileInput" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                                                            <input
                                                                type="text"
                                                                id="attachment"
                                                                placeholder="선택된 파일이 없습니다."
                                                                readOnly
                                                                className={`form-input rounded-l-none ${file && 'rounded-none'}`}
                                                                // value={file ? file.name : ''}
                                                                value={file ? '이미지 업로드 완료' : ''}
                                                            />
                                                            {file && (
                                                                <button type="button" className="btn btn-danger shrink-0 ltr:rounded-l-none rtl:rounded-none" onClick={handleRemoveFile}>
                                                                    파일삭제
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="mb-4 items-center gap-5 sm:flex md:gap-10">
                                                        <label htmlFor="activate" className="w-28 shrink-0">
                                                            표출여부
                                                        </label>
                                                        <div className="flex gap-4">
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    defaultValue={editmode ? formData.activeFlag : ''}
                                                                    checked={formData.activeFlag === 'Y'}
                                                                    onChange={() => handleRadioChange('Y')}
                                                                />
                                                                <span className="ltr:pl-2 rtl:pr-2">노출</span>
                                                            </label>
                                                            <label className="inline-flex cursor-pointer ltr:mr-3 rtl:ml-3">
                                                                <input
                                                                    type="radio"
                                                                    className="form-radio"
                                                                    name="status"
                                                                    defaultValue={editmode ? formData.activeFlag : ''}
                                                                    checked={formData.activeFlag === 'N'}
                                                                    onChange={() => handleRadioChange('N')}
                                                                />
                                                                <span className="ltr:pl-2 rtl:pr-2">일시정지</span>
                                                            </label>
                                                        </div>
                                                    </div>

                                                    <div className={`mt-8 flex items-center justify-end`}>
                                                        <button type="button" className="btn btn-outline-dark gap-2" onClick={() => {
                                                            setModal3(false);
                                                            handleResetData();
                                                        }}>
                                                            목록
                                                        </button>
                                                        {editmode ? (
                                                            <button 
                                                                type="button" 
                                                                className="btn btn-primary ltr:ml-3 rtl:mr-3" 
                                                                onClick={() => {
                                                                    if (formData.type === "") {
                                                                        setErrorModal1(true);
                                                                        return;
                                                                    }
                                                                    if (!file) {
                                                                        setErrorModal(true);
                                                                        return;
                                                                    }
                                                                    setModalEdit(true)
                                                                }}
                                                            >
                                                                수정
                                                            </button>
                                                        ) : (
                                                            <button 
                                                                type="button" 
                                                                className="btn btn-primary ltr:ml-3 rtl:mr-3" 
                                                                onClick={() => {
                                                                    if (formData.type === "") {
                                                                        setErrorModal1(true);
                                                                        return;
                                                                    }
                                                                    if (!file) {
                                                                        setErrorModal(true);
                                                                        return;
                                                                    }
                                                                    // handleCreate()
                                                                    setModalRegister(true)
                                                                }}
                                                            >
                                                                등록
                                                            </button>
                                                        )}
                                                    </div>
                                                </form>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                    
                    <Transition appear show={modaldel} as={Fragment}>
                        <Dialog as="div" open={modaldel} onClose={() => setModalDel(false)}>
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
                                                onClick={() => setModalDel(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">삭제 요청 확인</div>
                                            <div className="p-5">
                                                <p>삭제를 진행하시겠습니까?</p>
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={handleDeleteBanner}>
                                                        확인
                                                    </button>
                                                    <button type="button" className="btn btn-outline-danger" onClick={() => setModalDel(false)}>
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
                    
                    <Transition appear show={modaledit} as={Fragment}>
                        <Dialog as="div" open={modaledit} onClose={() => setModalEdit(false)}>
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
                                                onClick={() => setModalEdit(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">수정 요청 확인</div>
                                            <div className="p-5">
                                                <p>수정을 진행하시겠습니까?</p>
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={handleEditBanner}>
                                                        확인
                                                    </button>
                                                    <button type="button" className="btn btn-outline-danger" onClick={() => setModalEdit(false)}>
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
                    
                    <Transition appear show={modalregister} as={Fragment}>
                        <Dialog as="div" open={modalregister} onClose={() => setModalRegister(false)}>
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
                                                onClick={() => setModalEdit(false)}
                                                className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                            >
                                                <IconX />
                                            </button>
                                            <div className="bg-[#fbfbfb] py-4 text-xl font-bold dark:bg-[#121c2c] ltr:pl-5 ltr:pr-[50px] rtl:pl-[50px] rtl:pr-5">등록 요청 확인</div>
                                            <div className="p-5">
                                                <p>등록을 진행하시겠습니까?</p>
                                                <div className="mt-8 flex items-center justify-end">
                                                    <button type="button" className="btn btn-primary ltr:ml-4 rtl:mr-4" onClick={handleCreate}>
                                                        확인
                                                    </button>
                                                    <button type="button" className="btn btn-outline-danger" onClick={() => setModalRegister(false)}>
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

                    <Transition appear show={errorModal} as={Fragment}>
                        <Dialog as="div" open={errorModal} onClose={() => setErrorModal(false)} className="relative z-[1050]">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0"
                                enterTo="opacity-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
                                <div className="fixed inset-0 bg-black bg-opacity-25" />
                            </Transition.Child>

                            <div className="fixed inset-0 z-50 flex items-center justify-center">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-lg bg-white p-6 text-center align-middle shadow-xl transition-all">
                                        <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                                            이미지 업로드 필요
                                        </Dialog.Title>
                                        <div className="mt-4">
                                            <p className="text-sm text-gray-500">
                                                이미지를 업로드 해주세요.
                                            </p>
                                        </div>
                                        <div className="mt-6 flex justify-center">
                                            <button
                                                type="button"
                                                className="btn btn-primary"
                                                onClick={() => setErrorModal(false)}
                                            >
                                                확인
                                            </button>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </Dialog>
                    </Transition>

                    <Transition appear show={errorModal1} as={Fragment}>
                        <Dialog as="div" open={errorModal1} onClose={() => setErrorModal1(false)} className="relative z-[1050]">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0"
                                enterTo="opacity-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
                                <div className="fixed inset-0 bg-black bg-opacity-25" />
                            </Transition.Child>

                            <div className="fixed inset-0 z-50 flex items-center justify-center">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-lg bg-white p-6 text-center align-middle shadow-xl transition-all">
                                        <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                                            배너그룹 값 선택 필요
                                        </Dialog.Title>
                                        <div className="mt-4">
                                            <p className="text-sm text-gray-500">
                                                배너그룹 값을 선택해주세요.
                                            </p>
                                        </div>
                                        <div className="mt-6 flex justify-center">
                                            <button
                                                type="button"
                                                className="btn btn-primary"
                                                onClick={() => setErrorModal1(false)}
                                            >
                                                확인
                                            </button>
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </Dialog>
                    </Transition>

                </div>
            </>
        </div>
    );
};

export default MainBannerListTable;
