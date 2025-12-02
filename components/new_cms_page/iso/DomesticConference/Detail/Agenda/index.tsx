'use client';

import { useEffect, useState, useCallback } from 'react';
import SubTableSection from '../SubTableSection';
import BottomSection from './BottomSection';
import { domesticConferenceApi } from '../../api/domesticConference';
import LoadingDialog from '@/components/common/form/Loading';
import { useIsoCmsCommonApi } from '@/components/new_cms_page/iso/common/api';

interface Props {
    no?: string;
}

const DomesticConferenceDetailAgenda = ({ no }: Props) => {
    const { getFileList } = useIsoCmsCommonApi();

    const [agendaFile, setAgendaFile] = useState<any | null>(null);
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
            const response = await domesticConferenceApi.getMeetingAgenda(Number(no));
            console.log('✅ [Agenda] 회의안건 조회 성공:', response);
            if (response) {
                setAgendaFile(response);
                if (response.groupId) {
                    setUploadedGroupId(String(response.groupId));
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

    const handleFileUpload = useCallback(async (fileInfo: { fileId: string; groupId?: string; fileName?: string }) => {
        console.log('📤 [Agenda] 파일 업로드 완료:', fileInfo);

        // groupId를 우선 사용, 없으면 fileId 사용
        const targetGroupId = fileInfo.groupId || fileInfo.fileId;
        if (targetGroupId) {
            setUploadedGroupId(targetGroupId);
        }

        // 파일 업로드 후 회의 안건 데이터 다시 조회 (create 모드가 아닐 때만)
        if (no && no !== 'create') {
            console.log('📋 [Agenda] 파일 업로드 후 회의안건 조회 시작 - no:', no);
            await fetchAgendaFile();
        }
    }, [no, fetchAgendaFile]);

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

export default DomesticConferenceDetailAgenda;
