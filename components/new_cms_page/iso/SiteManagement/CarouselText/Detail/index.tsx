'use client';

import { useState, useEffect } from 'react';
import { usePathname, useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import LoadingDialog from '@/components/common/form/Loading';
import { useContentDetails, useInsertContent, useUpdateContent, useDeleteContent } from '../../hooks/useSiteManagement';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

const CarouselTextDetail = () => {
    const pathname = usePathname();
    const params = useParams();
    const router = useRouter();
    const bannerId = params?.id as string;
    const isCreate = !bannerId || pathname?.includes('/create') || pathname?.split('/').pop() === 'create';

    const [formData, setFormData] = useState({
        titleTop: '',
        titleMiddle: '',
        titleBottom: '',
        url: '',
        order: '',
    });
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [radioItems, setRadioItems] = useState({
        state: '사용',
        url: '새창',
    });
    const urlRadioItems = ['새창'];
    const stateRadioItems = ['사용', '미사용'];

    // 컨텐츠 상세 조회
    const { data: contentData, isLoading } = useContentDetails(
        { bannerId: bannerId, screenType: 'CMS' },
        !isCreate && !!bannerId
    );

    // Mutation 훅
    const { mutate: insertContent, isPending: isInserting } = useInsertContent();
    const { mutate: updateContent, isPending: isUpdating } = useUpdateContent();
    const { mutate: deleteContent, isPending: isDeleting } = useDeleteContent();

    // 상세 데이터 로드 시 폼에 채우기
    useEffect(() => {
        if (contentData && !isCreate) {
            setFormData({
                titleTop: contentData.bannerContentList?.[0]?.contentName || '',
                titleMiddle: contentData.bannerContentList?.[1]?.contentName || '',
                titleBottom: contentData.bannerContentList?.[2]?.contentName || '',
                url: contentData.url || '',
                order: contentData.displayOrder?.toString() || '',
            });
            setRadioItems({
                state: contentData.activeFlag === 'Y' ? '사용' : '미사용',
                url: '새창',
            });
        }
    }, [contentData, isCreate]);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    // 등록/수정 핸들러
    const handleSubmit = () => {
        if (!formData.url.trim()) {
            alert('URL은 필수 값입니다.');
            return;
        }

        const bannerContentList = [formData.titleTop, formData.titleMiddle, formData.titleBottom].filter(Boolean);

        const params: any = {
            siteCodeId: '10', // ISO
            type: 'carousel',
            title: formData.titleTop, // 첫 번째 제목을 메인 타이틀로
            url: formData.url,
            openType: 'NEW TAB',
            activeFlag: radioItems.state === '사용' ? 'Y' : 'N',
            displayOrder: formData.order ? Number(formData.order) : 1,
            bannerContentList,
        };

        // 파일 추가
        if (selectedFile) {
            params.file = selectedFile;
        }

        if (isCreate) {
            insertContent(params, {
                onSuccess: () => {
                    router.push(ISO.SITE_MANAGEMENT.CAROUSEL_TEXT);
                },
            });
        } else {
            updateContent(
                { ...params, bannerId: bannerId },
                {
                    onSuccess: () => {
                        router.push(ISO.SITE_MANAGEMENT.CAROUSEL_TEXT);
                    },
                }
            );
        }
    };

    // 삭제 핸들러
    const handleDelete = () => {
        deleteContent(
            { bannerId: bannerId },
            {
                onSuccess: () => {
                    router.push(ISO.SITE_MANAGEMENT.CAROUSEL_TEXT);
                },
            }
        );
    };

    return (
        <>
            <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                <FormField label="제목(상단)">
                    <Input
                        name="titleTop"
                        placeholder="제목 입력란입니다."
                        value={formData.titleTop}
                        onChange={(e) => setFormData({ ...formData, titleTop: e.target.value })}
                    />
                </FormField>
                <FormField label="제목(중단)">
                    <Input
                        name="titleMiddle"
                        placeholder="제목 입력란입니다."
                        value={formData.titleMiddle}
                        onChange={(e) => setFormData({ ...formData, titleMiddle: e.target.value })}
                    />
                </FormField>
                <FormField label="제목(하단)">
                    <Input
                        name="titleBottom"
                        placeholder="제목 입력란입니다."
                        value={formData.titleBottom}
                        onChange={(e) => setFormData({ ...formData, titleBottom: e.target.value })}
                    />
                </FormField>
                <FormField label="URL">
                    <div className="flex w-full flex-col gap-[10px] *:h-10">
                        <FormSubField>
                            <Input
                                name="url"
                                placeholder="URL 입력란입니다."
                                value={formData.url}
                                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                            />
                        </FormSubField>
                        <FormSubField>
                            <RadioBox
                                name="url"
                                datas={urlRadioItems}
                                checkedValue={radioItems.url}
                                onChange={(e) => setRadioItems({ ...radioItems, url: e.target.value })}
                            />
                        </FormSubField>
                    </div>
                </FormField>
                <FormField label="순서">
                    <Input
                        name="order"
                        placeholder="순서 입력란입니다. * 1~99 숫자가 낮을수록 가장 우선순위로 노출됩니다."
                        value={formData.order}
                        onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                    />
                </FormField>
                <FormField label="사용여부">
                    <RadioBox
                        name="state"
                        datas={stateRadioItems}
                        checkedValue={radioItems.state}
                        onChange={(e) => setRadioItems({ ...radioItems, state: e.target.value })}
                    />
                </FormField>
                <FormField label="첨부파일">
                    <input
                        type="file"
                        className="h-10 w-full rounded border border-[#D1D5DB] px-3 text-[15px]"
                        onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            setSelectedFile(file);
                        }}
                        accept="image/*"
                    />
                    {selectedFile && (
                        <p className="mt-2 text-sm text-gray-600">
                            선택된 파일: {selectedFile.name}
                        </p>
                    )}
                </FormField>
            </div>

            <BottomSection
                isCreate={isCreate}
                onSubmit={handleSubmit}
                onDelete={handleDelete}
                isLoading={isInserting || isUpdating || isDeleting}
            />
        </>
    );
};

export default CarouselTextDetail;
