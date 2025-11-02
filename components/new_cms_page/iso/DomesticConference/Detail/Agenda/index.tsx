import { useState } from 'react';
import SubTableSection from '../SubTableSection';
import BottomSection from './BottomSection';
import { useMeetingAgenda, useInsertMeetingAgenda, useUpdateMeetingAgenda, useDeleteMeetingAgenda } from '../../hooks/useDomesticConference';
import LoadingDialog from '@/components/common/form/Loading';

interface Props {
    no?: string;
}

const DomesticConferenceDetailAgenda = ({ no }: Props) => {
    console.log('🔍 [Agenda] no 값:', no, typeof no);
    
    const { data: agendaData, isLoading, error } = useMeetingAgenda(no);
    const { mutate: insertAgenda } = useInsertMeetingAgenda();
    const { mutate: updateAgenda } = useUpdateMeetingAgenda();
    const { mutate: deleteAgenda } = useDeleteMeetingAgenda();
    
    const [uploadedFileId, setUploadedFileId] = useState<string | null>(null);
    
    console.log('📊 [Agenda] agendaData:', agendaData);
    console.log('⏳ [Agenda] isLoading:', isLoading);
    console.log('❌ [Agenda] error:', error);

    // 파일 업로드 완료 후 호출
    const handleFileUpload = (fileId: string) => {
        setUploadedFileId(fileId);
    };

    // 저장 버튼 클릭
    const handleSave = () => {
        console.log('💾 [Agenda] 저장 버튼 클릭');
        console.log('  - no:', no);
        console.log('  - uploadedFileId:', uploadedFileId);
        console.log('  - agendaData:', agendaData);
        
        if (!no) {
            alert('회의 번호가 없습니다.');
            return;
        }

        if (!uploadedFileId) {
            alert('첨부파일을 등록해주세요.');
            return;
        }

        // 기존 안건이 있으면 수정, 없으면 삽입
        if (agendaData?.fileId) {
            console.log('📝 [Agenda] 수정 API 호출');
            updateAgenda({
                no: Number(no),
                fileId: uploadedFileId,
            });
        } else {
            console.log('➕ [Agenda] 삽입 API 호출');
            insertAgenda({
                no: Number(no),
                fileId: uploadedFileId,
            });
        }
    };

    // 삭제 버튼 클릭
    const handleDelete = () => {
        if (!no) {
            alert('회의 번호가 없습니다.');
            return;
        }

        if (window.confirm('회의 안건을 삭제하시겠습니까?')) {
            deleteAgenda({ no: Number(no) });
        }
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <SubTableSection 
                type="agenda" 
                title="회의 안건 첨부파일" 
                data={agendaData} 
                onFileUpload={handleFileUpload}
                onDelete={handleDelete}
            />
            <BottomSection onSave={handleSave} />
        </>
    );
};

export default DomesticConferenceDetailAgenda;
