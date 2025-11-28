'use client';

import { useState, useEffect } from 'react';
import { usePathname, useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';
import LoadingDialog from '@/components/common/form/Loading';
import { usePopupDetails, useInsertPopup, useUpdatePopup, useDeletePopup } from '../../hooks/useSiteManagement';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

const PopupDetail = () => {
    const pathname = usePathname();
    const params = useParams();
    const router = useRouter();
    const popupId = params?.id as string;
    const isCreate = pathname?.split('/').pop() === 'create';

    const [isMounted, setIsMounted] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        width: '',
        height: '',
        order: '',
    });
    const [dates, setDates] = useState({
        startDate: null as Date | null,
        endDate: null as Date | null,
    });
    const [radioItems, setRadioItems] = useState({
        state: '',
    });
    const stateRadioItems = ['사용', '미사용'];

    // 팝업 상세 조회
    const { data: popupData, isLoading } = usePopupDetails(
        { popupId: popupId, screenType: 'CMS' },
        !isCreate && !!popupId
    );

    // Mutation 훅
    const { mutate: insertPopup, isPending: isInserting } = useInsertPopup();
    const { mutate: updatePopup, isPending: isUpdating } = useUpdatePopup();
    const { mutate: deletePopup, isPending: isDeleting } = useDeletePopup();

    // 클라이언트 사이드에서만 Editor 로드
    useEffect(() => {
        setIsMounted(true);
    }, []);

    // 상세 데이터 로드 시 폼에 채우기
    useEffect(() => {
        if (popupData && !isCreate) {
            setFormData({
                title: popupData.title || '',
                content: popupData.content || '',
                width: popupData.sizeWidth?.toString() || '',
                height: popupData.sizeHeight?.toString() || '',
                order: popupData.displayOrder?.toString() || '',
            });
            setDates({
                startDate: popupData.startDate ? new Date(popupData.startDate) : null,
                endDate: popupData.endDate ? new Date(popupData.endDate) : null,
            });
            setRadioItems({
                state: popupData.activeFlag === 'Y' ? '사용' : '미사용',
            });
        }
    }, [popupData, isCreate]);

    if (isLoading) return <LoadingDialog isLoading={true} />;

    // 등록/수정 핸들러
    const handleSubmit = () => {
        // 날짜 형식 변환: LocalDateTime 형식 (yyyy-MM-ddTHH:mm:ss)
        // 서버는 LocalDateTime을 기대하므로 Z와 밀리초를 제거해야 함
        const formatDateForAPI = (date: Date | null): string | undefined => {
            if (!date) return undefined;
            // toISOString()은 "2025-12-04T15:00:00.000Z" 형식을 반환
            // 서버가 기대하는 형식: "2025-12-04T15:00:00"
            const isoString = date.toISOString();
            // .000Z 또는 .Z를 제거
            return isoString.replace(/\.\d{3}Z$/, '').replace(/Z$/, '');
        };

        const params: any = {
            siteCodeId: '10', // ISO
            title: formData.title,
            content: formData.content,
            sizeWidth: formData.width ? Number(formData.width) : undefined,
            sizeHeight: formData.height ? Number(formData.height) : undefined,
            displayOrder: formData.order ? Number(formData.order) : undefined,
            startDate: formatDateForAPI(dates.startDate),
            endDate: formatDateForAPI(dates.endDate),
            activeFlag: radioItems.state === '사용' ? 'Y' : 'N',
            notAgainFlag: 'N', // 기본값
        };

        if (isCreate) {
            insertPopup(params, {
                onSuccess: () => {
                    router.push(ISO.SITE_MANAGEMENT.POPUP);
                },
            });
        } else {
            updatePopup(
                { ...params, popupId: popupId },
                {
                    onSuccess: () => {
                        router.push(ISO.SITE_MANAGEMENT.POPUP);
                    },
                }
            );
        }
    };

    // 삭제 핸들러
    const handleDelete = () => {
        deletePopup(
            { popupId: popupId },
            {
                onSuccess: () => {
                    router.push(ISO.SITE_MANAGEMENT.POPUP);
                },
            }
        );
    };

    return (
        <>
            <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                <FormField label="제목">
                    <Input
                        name="title"
                        placeholder="제목 입력란입니다."
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                </FormField>
                <FormField label="내용">
                    {isMounted && (
                        <ExistingFormField.WebEditor
                            label=""
                            site="newCms"
                            minWidth=""
                            value={formData.content || ''}
                            editorConfig={{
                                id: 'PopupDetailContent',
                                initData: formData.content || '',
                            }}
                            newCmsConfig={{
                                Height: '250px',
                            }}
                            className="w-full"
                            onChange={(value: string) => setFormData({ ...formData, content: value })}
                        />
                    )}
                </FormField>
                <FormField label="팝업창 규격">
                    <div className="flex w-full flex-col gap-[10px] *:h-11">
                        <FormSubField>
                            <h3 className="w-24">가로(width)</h3>
                            <Input
                                name="width"
                                value={formData.width}
                                onChange={(e) => setFormData({ ...formData, width: e.target.value })}
                            />
                        </FormSubField>
                        <FormSubField>
                            <h3 className="w-24">세로(height)</h3>
                            <Input
                                name="height"
                                value={formData.height}
                                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                            />
                        </FormSubField>
                    </div>
                </FormField>
                <FormField label="게시기간">
                    <div className="flex items-center gap-3">
                        <FormInputCalendar
                            name="startDate"
                            width="w-[245px]"
                            value={dates.startDate || undefined}
                            onChange={(value) => setDates({ ...dates, startDate: value })}
                        />
                        ~
                        <FormInputCalendar
                            name="endDate"
                            width="w-[245px]"
                            value={dates.endDate || undefined}
                            onChange={(value) => setDates({ ...dates, endDate: value })}
                        />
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

export default PopupDetail;
