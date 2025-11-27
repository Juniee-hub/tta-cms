import { useEffect, useState } from 'react';
import SubTableSection from '../SubTableSection';
import BottomSection from './BottomSection';
import { useMeetingAgenda, useInsertMeetingAgenda, useUpdateMeetingAgenda, useDeleteMeetingAgenda } from '../../hooks/useDomesticConference';
import LoadingDialog from '@/components/common/form/Loading';
import { useQueryClient } from '@tanstack/react-query';

interface Props {
    no?: string;
}

const DomesticConferenceDetailAgenda = ({ no }: Props) => {
    console.log('🔍 [Agenda] no 값:', no, typeof no);

    const queryClient = useQueryClient();
    const { data: agendaData, isLoading, error, refetch } = useMeetingAgenda(no);
    const { mutate: insertAgenda } = useInsertMeetingAgenda();
    const { mutate: updateAgenda } = useUpdateMeetingAgenda();
    const { mutate: deleteAgenda } = useDeleteMeetingAgenda();

    const [uploadedGroupId, setUploadedGroupId] = useState<string | null>(null);

    useEffect(() => {
        if (agendaData?.groupId) {
            setUploadedGroupId(String(agendaData.groupId));
        }
    }, [agendaData?.groupId]);

    console.log('📊 [Agenda] agendaData:', agendaData);
    console.log('⏳ [Agenda] isLoading:', isLoading);
    console.log('❌ [Agenda] error:', error);

    const handleFileUpload = (fileInfo: { fileId: string; groupId?: string }) => {
        setUploadedGroupId(fileInfo.groupId ?? fileInfo.fileId ?? null);
        // 파일 업로드 후 회의 안건 데이터 다시 조회
        if (no) {
            queryClient.invalidateQueries({ queryKey: ['domesticConference', 'agenda', no] });
            refetch();
        }
    };

    const handleSave = () => {
        console.log('💾 [Agenda] 저장 버튼 클릭');
        console.log('  - no:', no);
        console.log('  - uploadedGroupId:', uploadedGroupId);
        console.log('  - agendaData:', agendaData);

        if (!no) {
            alert('회의 번호가 없습니다.');
            return;
        }

        const targetGroupId = uploadedGroupId || (agendaData?.groupId ? String(agendaData.groupId) : null);

        if (!targetGroupId) {
            alert('첨부파일을 등록해주세요.');
            return;
        }

        if (agendaData?.fileId) {
            console.log('📝 [Agenda] 수정 API 호출');
            updateAgenda({
                no: Number(no),
                fileId: targetGroupId,
            });
        } else {
            console.log('➕ [Agenda] 삽입 API 호출');
            insertAgenda({
                no: Number(no),
                fileId: targetGroupId,
            });
        }
    };

    const handleDelete = () => {
        if (!no) {
            alert('회의 번호가 없습니다.');
            return;
        }

        if (window.confirm('회의 안건을 삭제하시겠습니까?')) {
            deleteAgenda({ no: Number(no) });
            setUploadedGroupId(null);
        }
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            <SubTableSection
                type="agenda"
                title="회의 안건 첨부파일"
                data={agendaData ? [agendaData] : []}
                onFileUpload={handleFileUpload}
                onDelete={handleDelete}
            />
            <BottomSection onSave={handleSave} />
        </>
    );
};

export default DomesticConferenceDetailAgenda;
