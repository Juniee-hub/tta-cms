'use client';

import { useState, useEffect } from 'react';
import { usePathname, useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import BottomSection from './BottomSection';
import Textarea from '@/components/ui/new-cms/Textarea';
import FilePicker from '@/components/new_cms/common/FilePicker';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';

const NotificationQNADetail = () => {
    const pathname = usePathname();
    const params = useParams();
    const id = params?.id as string;
    const isCreate = pathname?.split('/').pop() === 'create';
    const { getFileList } = useIsoCmsCommonApi();
    
    const editFormData = {
        content: '',
    };
    
    const [fileList, setFileList] = useState<FileInfo[]>([]);
    const [isLoadingFiles, setIsLoadingFiles] = useState(false);
    
    // 파일 목록 조회
    useEffect(() => {
        const fetchFileList = async () => {
            if (!isCreate && id) {
                setIsLoadingFiles(true);
                try {
                    const result = await getFileList({
                        groupId: '1', // TODO: 실제 그룹 ID로 교체 필요
                        fileId: id,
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
    }, [isCreate, id]);
    
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <>
            <SubTitle className="text-[15px]">Q&A {isCreate ? '답변 등록' : '수정'}</SubTitle>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="등록일">YYYY-MM-DD</FormField>
                <FormField label="제목">제목</FormField>
                <FormField label="작성자 ID" isFullWidth={false}>
                    작성자 ID
                </FormField>
                <FormField label="이메일" isFullWidth={false}>
                    email@email.com
                </FormField>
                <FormField label="내용">
                    <h3 className="h-[130px]">사용자 질문 내용</h3>
                </FormField>
                <FormField label="답변" isRequired>
                    <ExistingFormField.WebEditor
                        label=""
                        site="newCms"
                        minWidth=""
                        value={editFormData.content || ''}
                        editorConfig={{
                            id: 'NotificationQNADetailContent',
                            initData: editFormData.content || '',
                        }}
                        newCmsConfig={{
                            Height: '250px',
                        }}
                        className="w-full"
                    />
                </FormField>
                <FormField label="첨부파일">
                    <FilePicker name="file" />
                </FormField>
            </form>

            <BottomSection isCreate={isCreate} />
        </>
    );
};

export default NotificationQNADetail;
