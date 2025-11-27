'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import {
    DEFAULT_PRESS_RELEASE_SCREEN_TYPE_LABEL,
    PRESS_RELEASE_SCREEN_TYPE_LABEL_TO_VALUE,
    PRESS_RELEASE_SCREEN_TYPE_LABELS,
    PRESS_RELEASE_SCREEN_TYPE_VALUE_TO_LABEL,
} from '../../constants';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';
import { useBoardDetail, useDeleteBoard, useInsertBoard, useUpdateBoard } from '../../hooks/useNotificationYard';
import { ISO } from '@/constants/routes';

const ISO_SITE_CODE_ID = '10';
const BOARD_TYPE_PRESS_RELEASE = '16';

const NotificationPressReleaseDetail = () => {
    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();
    const boardId = params?.id as string;
    const isCreate = pathname?.split('/').pop() === 'create';
    const { getFileList } = useIsoCmsCommonApi();

    const visibleRadioItems = ['표출', '미표출'];
    const topFixedRadioItems = ['고정', '미고정'];
    const classificationItems = useMemo(() => PRESS_RELEASE_SCREEN_TYPE_LABELS, []);

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        visible: '표출',
        topFixed: '미고정',
        classification: DEFAULT_PRESS_RELEASE_SCREEN_TYPE_LABEL,
    });
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [fileList, setFileList] = useState<FileInfo[]>([]);

    // 현재 날짜 가져오기 (YYYY-MM-DD 형식)
    const getCurrentDate = () => {
        const today = new Date();
        return today.toISOString().split('T')[0];
    };

    // 날짜 포맷팅 (ISO 형식을 YYYY-MM-DD로 변환)
    const formatDate = (dateString: string) => {
        if (!dateString) return getCurrentDate();
        return dateString.split('T')[0];
    };

    const { data: boardDetail, isLoading } = useBoardDetail({
        boardId: boardId || '',
        siteCodeId: ISO_SITE_CODE_ID,
        boardType: BOARD_TYPE_PRESS_RELEASE,
    });
    const insertBoard = useInsertBoard();
    const updateBoard = useUpdateBoard();
    const deleteBoard = useDeleteBoard();

    useEffect(() => {
        if (boardDetail && !isCreate) {
            setFormData({
                title: boardDetail.title || '',
                content: boardDetail.content || '',
                visible: boardDetail.potShowFlag === 'Y' ? '표출' : '미표출',
                topFixed: boardDetail.pinnedFlag === 'Y' ? '고정' : '미고정',
                classification:
                    PRESS_RELEASE_SCREEN_TYPE_VALUE_TO_LABEL[boardDetail.screenType || ''] || DEFAULT_PRESS_RELEASE_SCREEN_TYPE_LABEL,
            });
        }
    }, [boardDetail, classificationItems, isCreate]);

    useEffect(() => {
        const fetchFileList = async () => {
            if (!isCreate && boardId) {
                try {
                    const result = await getFileList({
                        groupId: '1', // TODO: 실제 그룹 ID로 교체 필요
                        fileId: boardId,
                    });
                    if (result.files) {
                        setFileList(result.files);
                    }
                } catch (error) {
                    console.error('파일 목록 조회 실패:', error);
                }
            }
        };

        fetchFileList();
    }, [boardId, getFileList, isCreate]);

    const getEditorContent = () => {
        let editorContent = '';
        try {
            if ((window as any).DEXT5) {
                editorContent = (window as any).DEXT5.getBodyValue('NotificationPressReleaseDetailContent') || '';
            } else {
                console.warn('DEXT5 에디터가 초기화되지 않았습니다.');
            }
        } catch (error) {
            console.error('에디터 내용 가져오기 실패:', error);
        }
        return editorContent;
    };

    const handleCreate = () => {
        const editorContent = getEditorContent();
        if (!formData.title || !editorContent) {
            alert('필수 항목을 입력해주세요.');
            return;
        }

        // Notice와 동일하게 빈 문자열로 전송 (서버에서 CMS로 기본값 처리)
        insertBoard.mutate(
            {
                siteCodeId: ISO_SITE_CODE_ID,
                boardType: BOARD_TYPE_PRESS_RELEASE,
                title: formData.title,
                content: editorContent,
                potShowFlag: formData.visible === '표출' ? 'Y' : 'N',
                pinnedFlag: formData.topFixed === '고정' ? 'Y' : 'N',
                secretFlag: 'N',
                screenType: '', // 빈 값이라도 전송 (서버에서 CMS로 기본값 처리)
                files: selectedFiles.length ? selectedFiles : undefined,
            },
            {
                onSuccess: () => {
                    alert('등록되었습니다.');
                    router.push(ISO.NOTIFICATION_CENTER.PRESS_RELEASE);
                },
                onError: (error) => {
                    console.error('등록 실패:', error);
                    alert('등록에 실패했습니다.');
                },
            }
        );
    };

    const handleUpdate = () => {
        const editorContent = getEditorContent();
        if (!formData.title || !editorContent) {
            alert('필수 항목을 입력해주세요.');
            return;
        }

        // Notice와 동일하게 빈 문자열로 전송 (서버에서 CMS로 기본값 처리)
        updateBoard.mutate(
            {
                boardId,
                title: formData.title,
                content: editorContent,
                potShowFlag: formData.visible === '표출' ? 'Y' : 'N',
                pinnedFlag: formData.topFixed === '고정' ? 'Y' : 'N',
                secretFlag: 'N',
                screenType: '', // 빈 값이라도 전송 (서버에서 CMS로 기본값 처리)
            },
            {
                onSuccess: () => {
                    alert('수정되었습니다.');
                    router.push(ISO.NOTIFICATION_CENTER.PRESS_RELEASE);
                },
                onError: (error) => {
                    console.error('수정 실패:', error);
                    alert('수정에 실패했습니다.');
                },
            }
        );
    };

    const handleDelete = () => {
        deleteBoard.mutate(
            { boardId },
            {
                onSuccess: () => {
                    alert('삭제되었습니다.');
                    router.push(ISO.NOTIFICATION_CENTER.PRESS_RELEASE);
                },
                onError: (error) => {
                    console.error('삭제 실패:', error);
                    alert('삭제에 실패했습니다.');
                },
            }
        );
    };

    if (!isCreate && isLoading) {
        return <div>로딩 중...</div>;
    }

    return (
        <>
            <SubTitle className="text-[15px]">보도자료/행사</SubTitle>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={(e) => e.preventDefault()}>
                {!isCreate && (
                    <FormField label="작성자">
                        {boardDetail?.creator || '-'}
                    </FormField>
                )}
                <FormField label="등록일">
                    {isCreate ? getCurrentDate() : formatDate(boardDetail?.createdDate || '')}
                </FormField>
                <FormField label="분류" isRequired>
                    <Dropdown
                        width="w-[520px]"
                        label={formData.classification || '선택'}
                        items={classificationItems}
                        currentValue={formData.classification}
                        onChangeValue={(value) => setFormData((prev) => ({ ...prev, classification: value }))}
                    />
                </FormField>
                <FormField label="제목" isRequired>
                    <Input
                        name="title"
                        placeholder="제목 입력란입니다."
                        value={formData.title}
                        onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    />
                </FormField>
                <FormField label="표출 여부" isRequired>
                    <RadioBox
                        name="visible"
                        datas={visibleRadioItems}
                        checkedValue={formData.visible}
                        onChange={(e) => setFormData((prev) => ({ ...prev, visible: e.target.value }))}
                    />
                </FormField>
                <FormField label="상단고정" isRequired>
                    <RadioBox
                        name="topFixed"
                        datas={topFixedRadioItems}
                        checkedValue={formData.topFixed}
                        onChange={(e) => setFormData((prev) => ({ ...prev, topFixed: e.target.value }))}
                    />
                </FormField>
                <FormField label="내용" isRequired>
                    <ExistingFormField.WebEditor
                        label=""
                        site="newCms"
                        minWidth=""
                        value={formData.content}
                        editorConfig={{
                            id: 'NotificationPressReleaseDetailContent',
                            initData: formData.content,
                        }}
                        newCmsConfig={{
                            Height: '250px',
                        }}
                        className="w-full"
                    />
                </FormField>
                <FormField label="첨부파일">
                    <FilePicker
                        name="file"
                        multiple
                        selectedFiles={selectedFiles}
                        onChange={(files) => setSelectedFiles(files)}
                    />
                    {!isCreate && fileList.length > 0 && (
                        <ul className="mt-2 flex flex-col gap-1 text-sm text-[#1E2124]">
                            {fileList.map((file, index) => (
                                <li key={file.fileNo || index}>{file.fileName || '-'}</li>
                            ))}
                        </ul>
                    )}
                </FormField>
            </form>

            <BottomSection isCreate={isCreate} onCreate={handleCreate} onUpdate={handleUpdate} onDelete={handleDelete} />
        </>
    );
};

export default NotificationPressReleaseDetail;
