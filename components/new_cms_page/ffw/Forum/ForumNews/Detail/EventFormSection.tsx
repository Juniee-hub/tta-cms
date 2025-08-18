'use client';

import DEXT5Editor from '@/components/Dext5EditorWrapper';
import CheckBox from '@/components/new_cms/common/CheckBox';
import FormField from '@/components/new_cms/common/form/FormField';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import TranslateButton from '@/components/new_cms/common/TranslateButton';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import { Select, Upload, UploadProps } from 'antd';
import React, { useEffect, useState } from 'react';
import { Control, Controller } from 'react-hook-form';

interface Props {
    control: Control<any>;
    rawData: any;
    editorSummaryRef: React.MutableRefObject<string>;
    editorIdRef: React.MutableRefObject<string>;
    filterData?: {
        [key: string]: [
            {
                codeId: number;
                codeName: string;
            }
        ];
    };
    uploadProps: UploadProps;
}

export const EventFormSection = ({ control, rawData, editorSummaryRef, editorIdRef, filterData, uploadProps }: Props) => {
    const [editorLoaded, setEditorLoaded] = useState({
        summary: false,
        content: false,
    });
    const [isContentSet, setIsContentSet] = useState(false);

    // 에디터 초기화
    const setEditorContent = (editorRef: React.MutableRefObject<string>, bodyData: string | undefined) => {
        if (!bodyData || isContentSet) return;

        const trySetBodyValue = () => {
            const DEXT5 = (window as any).DEXT5;

            // 에디터가 존재하고 준비되었는지 확인
            const isReady = DEXT5?.SetBodyValue && typeof DEXT5.SetBodyValue === 'function' && document.getElementById(editorRef.current); // DOM 존재 확인도 추가

            if (isReady) {
                try {
                    DEXT5.SetBodyValue(bodyData, editorRef.current);
                    setIsContentSet(true);
                    return true;
                } catch (e) {
                    console.warn('SetBodyValue 실패:', e);
                }
            }

            return false;
        };

        let attempts = 0;
        const maxAttempts = 20; // 6초 정도
        const interval = setInterval(() => {
            if (attempts > maxAttempts || trySetBodyValue()) {
                clearInterval(interval);
            }
            attempts++;
        }, 300);
    };

    useEffect(() => {
        setEditorContent(editorIdRef, rawData?.forumRegContents);
    }, [rawData?.forumRegContents, isContentSet]);

    useEffect(() => {
        setEditorContent(editorSummaryRef, rawData?.forumRegSummary);
    }, [rawData?.forumRegSummary, isContentSet]);

    const config = {
        HandlerUrl: process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/web-editor',
        ImageBaseUrl: process.env.NEXT_PUBLIC_BASE_URL,
        Width: '100%',
        Height: '500px',
        FocusInitObjId: 'editor-focus-guard',
    };

    return (
        <>
            {/* 에디터 포커싱 방지 최상단 근처에 배치 */}
            <div id="editor-focus-guard" tabIndex={-1} style={{ position: 'fixed', top: 0, left: 0, width: 1, height: 1, outline: 'none' }} />

            <FormField label="상태" isFullWidth={false}>
                <Controller name="state" control={control} render={({ field }) => <Input {...field} readOnly={true} />} />
            </FormField>

            <FormField label="발행일" isFullWidth={false}>
                <Controller name="publishDate" control={control} render={({ field }) => <FormInputCalendar {...field} />} />
            </FormField>

            <FormField label="등록일" isFullWidth={false}>
                <Controller name="registerDate" control={control} render={({ field }) => <FormInputCalendar {...field} disabled />} />
            </FormField>

            <FormField label="기구명" isRequired isFullWidth={false}>
                <Controller
                    name="org"
                    control={control}
                    render={({ field }) => (
                        <Select
                            placeholder="기구명"
                            value={field.value || undefined}
                            onChange={field.onChange}
                            className={'h-10 w-2/3'}
                            showSearch
                            allowClear
                            optionFilterProp="label"
                            options={filterData?.orgTypes.map((item) => ({ value: item.codeName, label: item.codeName }))}
                        />
                    )}
                />
            </FormField>

            <FormField label="기술분야" isRequired isFullWidth={false}>
                <Controller
                    name="tech"
                    control={control}
                    render={({ field }) => (
                        <Select
                            placeholder="기술분야"
                            value={field.value || undefined}
                            onChange={field.onChange}
                            className={'h-10 w-2/3'}
                            showSearch
                            allowClear
                            optionFilterProp="label"
                            options={filterData?.forumAreaTypes.map((item) => ({ value: item.codeId, label: item.codeName }))}
                        />
                    )}
                />
            </FormField>

            <FormField label="원문 제목" isRequired gap="gap-[10px]">
                <Controller name="title" control={control} render={({ field }) => <Input placeholder="원문 제목을 입력해주세요." {...field} />} />
                <TranslateButton title="한국어로 번역" />
            </FormField>

            <FormField label="제목 번역">
                <Controller name="titleTranslation" control={control} render={({ field }) => <Input placeholder="번역된 한글 제목을 입력하세요. (국외 포럼만 해당)" {...field} />} />
            </FormField>

            <FormField label="작성자">
                <Controller name="author" control={control} render={({ field }) => <Input placeholder="작성자를 입력하세요." {...field} />} />
            </FormField>

            <FormField label="Summary">
                <div className="w-full">
                    <Controller
                        name="summary"
                        control={control}
                        render={({ field }) => (
                            <DEXT5Editor
                                id={editorSummaryRef.current}
                                config={config}
                                readOnly={false}
                                onLoaded={() => {
                                    setEditorLoaded((prev) => ({ ...prev, summary: true }));
                                }}
                            />
                        )}
                    />
                </div>
            </FormField>

            <FormField label="행사기간" isRequired>
                <Controller name="eventPeriod" control={control} render={({ field }) => <Input placeholder="행사기간을 입력하세요." {...field} />} />
            </FormField>

            <FormField label="장소">
                <div className="flex w-full flex-col gap-[10px]">
                    <FormSubField title="Place, City, State" hasBorder>
                        <Controller name="place" control={control} render={({ field }) => <Input {...field} />} />
                    </FormSubField>

                    <FormSubField title="Country" isRequired>
                        <Controller
                            name="country"
                            control={control}
                            render={({ field }) => (
                                <>
                                    <Input {...field} disabled={field.value === 'Online' || field.value === 'Virtual'} />
                                    <CheckBox id="online" content="Online" isSelected={field.value === 'Online'} onChange={() => field.onChange('Online')} />
                                    <CheckBox id="virtual" content="Virtual" isSelected={field.value === 'Virtual'} onChange={() => field.onChange('Virtual')} />
                                </>
                            )}
                        />
                    </FormSubField>
                </div>
            </FormField>

            <FormField label="Host">
                <Controller name="host" control={control} render={({ field }) => <Input {...field} />} />
            </FormField>

            <FormField label="본문" isRequired>
                <div className="w-full">
                    <Controller
                        name="content"
                        control={control}
                        render={({ field }) => (
                            <DEXT5Editor
                                id={editorIdRef.current}
                                config={config}
                                readOnly={false}
                                onLoaded={() => {
                                    setEditorLoaded((prev) => ({ ...prev, content: true }));
                                }}
                            />
                        )}
                    />
                </div>
            </FormField>

            <FormField label="첨부파일">
                <Controller
                    name="files"
                    control={control}
                    render={({ field }) => (
                        <Upload {...uploadProps}>
                            <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className={'cursor-pointer'}>
                                파일 선택
                            </Button>
                        </Upload>
                    )}
                />
            </FormField>

            <FormField label="원문 URL">
                <Controller name="url" control={control} render={({ field }) => <Input placeholder="Http://" {...field} />} />
            </FormField>
        </>
    );
};
