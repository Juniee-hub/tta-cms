'use client';

import { useState, useEffect } from 'react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import FilePicker from '@/components/new_cms/common/FilePicker';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';
import { useBoardDetail, useInsertBoard, useUpdateBoard, useDeleteBoard } from '../../hooks/useNotificationYard';
import { ISO } from '@/constants/routes';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';

const ISO_SITE_CODE_ID = '10';
const BOARD_TYPE_NOTICE = '12';

const NotificationNoticeDetail = () => {
    const pathname = usePathname();
    const params = useParams();
    const router = useRouter();
    const boardId = params?.id as string;
    const isCreate = pathname?.split('/').pop() === 'create';
    const { getFileList } = useIsoCmsCommonApi();

    const visibleRadioItems = ['표출', '미표출'];
    const topFixedRadioItems = ['고정', '미고정'];

    // 수정 모드일 때 데이터 로드
    const { data: boardDetail, isLoading } = useBoardDetail({
        boardId: boardId || '',
        siteCodeId: ISO_SITE_CODE_ID,
        boardType: BOARD_TYPE_NOTICE,
    });

    // API Mutations
    const insertBoard = useInsertBoard();
    const updateBoard = useUpdateBoard();
    const deleteBoard = useDeleteBoard();

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        visible: '표출',
        topFixed: '미고정',
    });
    
    const [fileList, setFileList] = useState<FileInfo[]>([]);
    const [isLoadingFiles, setIsLoadingFiles] = useState(false);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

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

    // 수정 모드일 때 데이터 로드
    useEffect(() => {
        if (boardDetail && !isCreate) {
            setFormData({
                title: boardDetail.title || '',
                content: boardDetail.content || '',
                visible: boardDetail.potShowFlag === 'Y' ? '표출' : '미표출',
                topFixed: boardDetail.pinnedFlag === 'Y' ? '고정' : '미고정',
            });
        }
    }, [boardDetail, isCreate]);
    
    // 파일 목록 조회
    useEffect(() => {
        const fetchFileList = async () => {
            if (!isCreate && boardId) {
                setIsLoadingFiles(true);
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
                } finally {
                    setIsLoadingFiles(false);
                }
            }
        };
        
        fetchFileList();
    }, [isCreate, boardId]);

    // 등록 처리
    const handleCreate = () => {
        console.log('🔍 [handleCreate] 시작');
        console.log('  - formData.title:', formData.title);
        
        // DEXT5 에디터에서 내용 가져오기
        let editorContent = '';
        try {
            if ((window as any).DEXT5) {
                editorContent = (window as any).DEXT5.getBodyValue('NotificationNoticeDetailContent') || '';
                console.log('  - editorContent:', editorContent);
            } else {
                console.warn('  ⚠️ DEXT5 에디터가 초기화되지 않았습니다.');
            }
        } catch (error) {
            console.error('  ❌ 에디터 내용 가져오기 실패:', error);
        }

        if (!formData.title || !editorContent) {
            console.error('  ❌ 필수 항목 검증 실패');
            console.log('    - title:', formData.title);
            console.log('    - content:', editorContent);
            alert('필수 항목을 입력해주세요.');
            return;
        }
        
        console.log('✅ [handleCreate] 검증 통과 - API 호출 시작');

        const apiParams = {
            siteCodeId: ISO_SITE_CODE_ID,
            boardType: BOARD_TYPE_NOTICE,
            title: formData.title,
            content: editorContent,
            potShowFlag: formData.visible === '표출' ? 'Y' : 'N',
            pinnedFlag: formData.topFixed === '고정' ? 'Y' : 'N',
            secretFlag: 'N',
            screenType: '', // 빈 값이라도 전송
            faqClass: undefined, // FAQ가 아니므로 undefined
            publishedDate: undefined, // 발행일시 (옵션)
            email: undefined, // 이메일 (옵션)
            answer: undefined, // Q&A 답변 (옵션)
            files: selectedFiles.length > 0 ? selectedFiles : undefined, // 파일 첨부
        };

        console.log('📤 [전송할 데이터]:', apiParams);
        console.log('  - 첨부파일 개수:', selectedFiles.length);

        insertBoard.mutate(
            apiParams,
            {
                onSuccess: () => {
                    alert('등록되었습니다.');
                    router.push(ISO.NOTIFICATION_CENTER.NOTICE);
                },
                onError: (error) => {
                    console.error('등록 실패:', error);
                    alert('등록에 실패했습니다.');
                },
            }
        );
    };

    // 수정 처리
    const handleUpdate = () => {
        // DEXT5 에디터에서 내용 가져오기
        let editorContent = '';
        try {
            if ((window as any).DEXT5) {
                editorContent = (window as any).DEXT5.getBodyValue('NotificationNoticeDetailContent') || '';
            }
        } catch (error) {
            console.error('에디터 내용 가져오기 실패:', error);
        }

        if (!formData.title || !editorContent) {
            alert('필수 항목을 입력해주세요.');
            return;
        }

        updateBoard.mutate(
            {
                boardId: boardId,
                title: formData.title,
                content: editorContent,
                potShowFlag: formData.visible === '표출' ? 'Y' : 'N',
                pinnedFlag: formData.topFixed === '고정' ? 'Y' : 'N',
                secretFlag: 'N',
            },
            {
                onSuccess: () => {
                    alert('수정되었습니다.');
                    router.push(ISO.NOTIFICATION_CENTER.NOTICE);
                },
                onError: (error) => {
                    console.error('수정 실패:', error);
                    alert('수정에 실패했습니다.');
                },
            }
        );
    };

    // 삭제 처리
    const handleDelete = () => {
        deleteBoard.mutate(
            { boardId: boardId },
            {
                onSuccess: () => {
                    alert('삭제되었습니다.');
                    router.push(ISO.NOTIFICATION_CENTER.NOTICE);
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
            <SubTitle className="text-[15px]">공지사항</SubTitle>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={(e) => e.preventDefault()}>
                {!isCreate && (
                    <FormField label="작성자">
                        {boardDetail?.creator || '-'}
                    </FormField>
                )}
                <FormField label="등록일">
                    {isCreate ? getCurrentDate() : formatDate(boardDetail?.createdDate || '')}
                </FormField>
                <FormField label="제목" isRequired>
                    <Input
                        name="title"
                        placeholder="제목 입력란입니다."
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                </FormField>
                <FormField label="표출 여부" isRequired>
                    <RadioBox
                        name="visible"
                        datas={visibleRadioItems}
                        checkedValue={formData.visible}
                        onChange={(e) => setFormData({ ...formData, visible: e.target.value })}
                    />
                </FormField>
                <FormField label="상단고정" isRequired>
                    <RadioBox
                        name="topFixed"
                        datas={topFixedRadioItems}
                        checkedValue={formData.topFixed}
                        onChange={(e) => setFormData({ ...formData, topFixed: e.target.value })}
                    />
                </FormField>
                <FormField label="내용" isRequired>
                    <ExistingFormField.WebEditor
                        label=""
                        site="newCms"
                        minWidth=""
                        value={formData.content}
                        editorConfig={{
                            id: 'NotificationNoticeDetailContent',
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
                        multiple={true}
                        selectedFiles={selectedFiles}
                        onChange={(files) => setSelectedFiles(files)}
                    />
                </FormField>
            </form>

            <BottomSection 
                isCreate={isCreate} 
                onCreate={handleCreate}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
            />
        </>
    );
};

export default NotificationNoticeDetail;
