'use client';

import { useEffect, useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import SubTableSection from '../SubTableSection';
import BottomSection from './BottomSection';
import { getMeetingAgenda, MeetingAgendaFile } from '@/services/iso';
import LoadingDialog from '@/components/common/form/Loading';
import { useIsoCmsCommonApi } from '@/components/new_cms_page/iso/common/api';
import { useQueryClient } from '@tanstack/react-query';

interface Props {
    no?: string;
}

const InternationalConferenceDetailAgenda = ({ no }: Props) => {
    const queryClient = useQueryClient();
    const { getFileList } = useIsoCmsCommonApi();

    const [agendaFile, setAgendaFile] = useState<MeetingAgendaFile | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [uploadedGroupId, setUploadedGroupId] = useState<string | null>(null);

    // 회의안건 조회
    const fetchAgendaFile = useCallback(async () => {
        if (!no || no === 'create') {
            console.log('🔍 [Agenda] 회의안건 조회 건너뜀 - no:', no);
            return;
        }

        console.log('📋 [Agenda] 회의안건 조회 시작 - no:', no);
        setIsLoading(true);
        try {
            const response = await getMeetingAgenda(Number(no));
            console.log('✅ [Agenda] 회의안건 조회 성공:', response);
            if (response.status === 200 && response.result) {
                setAgendaFile(response.result);
                if (response.result.groupId) {
                    setUploadedGroupId(String(response.result.groupId));
                }
            }
        } catch (error) {
            console.error('❌ [Agenda] 회의안건 조회 실패:', error);
        } finally {
            setIsLoading(false);
        }
    }, [no]);

    useEffect(() => {
        fetchAgendaFile();
    }, [fetchAgendaFile]);

    useEffect(() => {
        if (agendaFile?.groupId) {
            setUploadedGroupId(String(agendaFile.groupId));
        }
    }, [agendaFile?.groupId]);

    const handleFileUpload = useCallback(async (fileId: string, fileName: string) => {
        // fileId를 groupId로 사용 (응답에서 groupId를 받을 수 있으면 해당 값 사용)
        setUploadedGroupId(fileId);
        // 저장 버튼 클릭 시 리스트 재조회하므로 여기서는 호출하지 않음
        console.log('📤 [Agenda] 파일 업로드 완료:', { fileId, fileName });
    }, []);

    const handleSave = () => {
        fetchAgendaFile();
    };

    const handleDelete = () => {
        setAgendaFile(null);
        setUploadedGroupId(null);
        fetchAgendaFile();
    };

    if (isLoading) {
        return <LoadingDialog isLoading={true} />;
    }

    // 파일 객체를 배열로 변환
    const agendaList = agendaFile ? [agendaFile] : [];
    const groupId = uploadedGroupId || (agendaFile?.groupId ? String(agendaFile.groupId) : '1');

    return (
        <>
            <SubTableSection
                type="agenda"
                title="회의 안건 첨부파일"
                data={agendaList}
                totalCount={agendaList.length}
                groupId={groupId}
                fileId={no}
                onFileUpload={handleFileUpload}
            />
            <BottomSection
                no={no}
                uploadedGroupId={uploadedGroupId || (agendaFile?.groupId ? String(agendaFile.groupId) : null)}
                agendaFileId={agendaFile?.fileId}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </>
    );
};

export default InternationalConferenceDetailAgenda;
