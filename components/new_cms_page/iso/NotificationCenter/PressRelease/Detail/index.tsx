'use client';

import { useState, useEffect } from 'react';
import { usePathname, useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import { NOTIFICATION_CENTER } from '@/lib/data/iso/dropdown';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';

const NotificationPressReleaseDetail = () => {
    const pathname = usePathname();
    const params = useParams();
    const id = params?.id as string;
    const isCreate = pathname?.split('/').pop() === 'create';
    const { getFileList } = useIsoCmsCommonApi();
    
    const editFormData = {
        content: '',
    };
    const [radioItems, setRadioItems] = useState({
        visible: '',
        topFixed: '',
    });
    const visibleRadioItems = ['표출', '미표출'];
    const topFixedRadioItems = ['고정', '미고정'];
    const [classificationDropdown, setClassificationDropdown] = useState('선택');
    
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
            <SubTitle className="text-[15px]">보도자료/행사</SubTitle>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                {!isCreate && <FormField label="작성자">홍길동</FormField>}
                <FormField label="등록일">YYYY-MM-DD</FormField>
                <FormField label="분류" isRequired>
                    <Dropdown
                        width="w-[520px]"
                        label={classificationDropdown}
                        items={NOTIFICATION_CENTER.CLASSIFICATION}
                        currentValue={classificationDropdown}
                        onChangeValue={setClassificationDropdown}
                    />
                </FormField>
                <FormField label="제목" isRequired>
                    <Input name="titleMiddle" placeholder="제목 입력란입니다." />
                </FormField>
                <FormField label="표출 여부" isRequired>
                    <RadioBox name="visible" datas={visibleRadioItems} checkedValue={radioItems.visible} onChange={(e) => setRadioItems({ ...radioItems, visible: e.target.value })} />
                </FormField>
                <FormField label="상단고정" isRequired>
                    <RadioBox name="topFixed" datas={topFixedRadioItems} checkedValue={radioItems.topFixed} onChange={(e) => setRadioItems({ ...radioItems, topFixed: e.target.value })} />
                </FormField>
                <FormField label="내용" isRequired>
                    <ExistingFormField.WebEditor
                        label=""
                        site="newCms"
                        minWidth=""
                        value={editFormData.content || ''}
                        editorConfig={{
                            id: 'NotificationPressReleaseDetailContent',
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

export default NotificationPressReleaseDetail;
