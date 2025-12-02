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

const TopBannerDetail = () => {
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
    const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null);
    const [radioItems, setRadioItems] = useState({
        state: '사용',
        url: '새창',
    });
    const urlRadioItems = ['새창', '현재창'];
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

    // contentName에서 JSON 문자열 제거하는 헬퍼 함수
    const cleanContentName = (contentName: string | undefined): string => {
        if (!contentName) return '';

        try {
            // JSON 문자열로 파싱 시도
            const parsed = JSON.parse(contentName);
            // 파싱 성공 시 문자열이면 반환, 아니면 원본 반환
            return typeof parsed === 'string' ? parsed : contentName;
        } catch {
            // JSON 파싱 실패 시 원본 문자열에서 따옴표와 대괄호 제거
            let cleaned = contentName;
            // 먼저 이스케이프된 따옴표를 일반 따옴표로 변환
            cleaned = cleaned.replace(/\\"/g, '"');
            cleaned = cleaned.replace(/\\'/g, "'");
            // 앞뒤 대괄호 제거
            cleaned = cleaned.replace(/^\[|\]$/g, '');
            // 앞뒤 따옴표 제거 (시작과 끝에서만)
            cleaned = cleaned.replace(/^["']+/, ''); // 시작 부분의 따옴표들 제거
            cleaned = cleaned.replace(/["']+$/, ''); // 끝 부분의 따옴표들 제거
            return cleaned.trim();
        }
    };

    // 상세 데이터 로드 시 폼에 채우기
    useEffect(() => {
        if (contentData && !isCreate) {
            // bannerContentList는 이미지 파일명 배열이므로 제목 필드에 사용하지 않음
            // 제목은 title 필드에서만 가져옴
            // TODO: 제목(상단/중단/하단)을 어떻게 저장/조회하는지 백엔드 확인 필요
            setFormData({
                titleTop: contentData.title || '', // title 필드만 사용
                titleMiddle: '', // 백엔드 확인 필요 - 별도 필드인지 확인
                titleBottom: '', // 백엔드 확인 필요 - 별도 필드인지 확인
                url: contentData.url || '',
                order: contentData.displayOrder?.toString() || '',
            });
            setRadioItems({
                state: contentData.activeFlag === 'Y' ? '사용' : '미사용',
                url: contentData.openType === 'NEW TAB' ? '새창' : '현재창',
            });

            // 기존 이미지 URL 설정
            console.log('이미지 정보 확인:', contentData.imageInfoList);
            if (contentData.imageInfoList && contentData.imageInfoList.length > 0) {
                const imageInfo = contentData.imageInfoList[0];
                console.log('이미지 정보:', imageInfo);
                // imageApi가 상대 경로인 경우 전체 URL로 변환
                if (imageInfo.imageApi) {
                    // imageApi가 이미 전체 URL인 경우
                    if (imageInfo.imageApi.startsWith('http')) {
                        // imageName이 있으면 추가
                        let imageUrl = imageInfo.imageApi;
                        if (imageInfo.imageName && !imageUrl.includes(imageInfo.imageName)) {
                            imageUrl = `${imageUrl}/${imageInfo.imageName}`;
                        }
                        console.log('전체 URL 사용:', imageUrl);
                        setExistingImageUrl(imageUrl);
                    } else {
                        // 상대 경로인 경우 ISO API 서버의 전체 URL 사용
                        // imageApi: /api/v1/cms/files/1000502/banner
                        const isoApiBaseUrl = process.env.NEXT_PUBLIC_ISO_CMS_API_URL || process.env.NEXT_PUBLIC_ISO_API_URL || 'http://211.253.241.175:8050';
                        console.log('ISO API Base URL:', isoApiBaseUrl);

                        // URL 객체로 파싱하여 origin 추출
                        let baseOrigin = isoApiBaseUrl;
                        try {
                            const url = new URL(isoApiBaseUrl);
                            baseOrigin = url.origin;
                            console.log('파싱된 origin:', baseOrigin);
                        } catch (e) {
                            // URL 파싱 실패 시 그대로 사용
                            console.warn('URL 파싱 실패:', e);
                        }

                        // imageApi 경로가 /로 시작하는지 확인
                        let imagePath = imageInfo.imageApi.startsWith('/')
                            ? imageInfo.imageApi
                            : `/${imageInfo.imageApi}`;

                        // imageName이 있으면 경로에 추가
                        if (imageInfo.imageName) {
                            // 경로 끝에 /가 있으면 제거하고 추가
                            imagePath = imagePath.endsWith('/')
                                ? `${imagePath}${imageInfo.imageName}`
                                : `${imagePath}/${imageInfo.imageName}`;
                        }

                        const imageUrl = `${baseOrigin}${imagePath}`;

                        console.log('이미지 URL 구성 완료:', {
                            isoApiBaseUrl,
                            baseOrigin,
                            imageApi: imageInfo.imageApi,
                            imageName: imageInfo.imageName,
                            imagePath,
                            imageUrl
                        });
                        setExistingImageUrl(imageUrl);
                    }
                } else {
                    console.log('imageApi가 없음');
                    setExistingImageUrl(null);
                }
            } else {
                console.log('imageInfoList가 없음');
                setExistingImageUrl(null);
            }
        }
    }, [contentData, isCreate]);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    // 등록/수정 핸들러
    const handleSubmit = () => {
        // bannerContentList는 이미지 파일명 배열
        // 현재 선택된 파일이 있으면 파일명을 배열로 전송
        const bannerContentList: string[] = [];
        if (selectedFile) {
            bannerContentList.push(selectedFile.name);
        } else if (contentData?.imageInfoList && contentData.imageInfoList.length > 0) {
            // 기존 이미지가 있으면 파일명 추가
            contentData.imageInfoList.forEach((imageInfo) => {
                if (imageInfo.imageName) {
                    bannerContentList.push(imageInfo.imageName);
                }
            });
        }

        const params: any = {
            siteCodeId: '10', // ISO
            type: 'banner',
            title: formData.titleTop || '', // 제목(상단)을 title로
            url: formData.url,
            openType: radioItems.url === '새창' ? 'NEW TAB' : 'CURRENT',
            activeFlag: radioItems.state === '사용' ? 'Y' : 'N',
            displayOrder: formData.order ? Number(formData.order) : 1,
            bannerContentList: bannerContentList.length > 0 ? bannerContentList : undefined,
        };

        // 파일 추가
        if (selectedFile) {
            params.file = selectedFile;
        }

        if (isCreate) {
            insertContent(params, {
                onSuccess: () => {
                    router.push(ISO.SITE_MANAGEMENT.TOP_BANNER);
                },
            });
        } else {
            updateContent(
                { ...params, bannerId: bannerId },
                {
                    onSuccess: () => {
                        router.push(ISO.SITE_MANAGEMENT.TOP_BANNER);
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
                    router.push(ISO.SITE_MANAGEMENT.TOP_BANNER);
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
                    <div className="flex flex-col gap-2">
                        <input
                            type="file"
                            className="h-10 w-full rounded border border-[#D1D5DB] px-3 text-[15px]"
                            onChange={(e) => {
                                const file = e.target.files?.[0] || null;
                                setSelectedFile(file);
                                if (file) {
                                    setExistingImageUrl(null); // 새 파일 선택 시 기존 이미지 URL 제거
                                }
                            }}
                            accept="image/*"
                        />
                        {selectedFile && (
                            <p className="text-sm text-gray-600">
                                선택된 파일: {selectedFile.name}
                            </p>
                        )}
                        {!selectedFile && contentData?.imageInfoList && contentData.imageInfoList.length > 0 && (
                            <div className="mt-2">
                                <p className="text-sm text-gray-600">
                                    현재 이미지: {contentData.imageInfoList[0].imageName || '파일명 없음'}
                                </p>
                            </div>
                        )}
                    </div>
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

export default TopBannerDetail;
