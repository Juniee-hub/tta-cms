'use client';

import { useEffect, useState } from 'react';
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
    const fetchAgendaFile = async () => {
        if (!no || no === 'create') return;

        setIsLoading(true);
        try {
            const response = await getMeetingAgenda(Number(no));
            if (response.status === 200 && response.result) {
                setAgendaFile(response.result);
                if (response.result.groupId) {
                    setUploadedGroupId(String(response.result.groupId));
                }
            }
        } catch (error) {
            console.error('회의안건 조회 실패:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAgendaFile();
    }, [no]);

    useEffect(() => {
        if (agendaFile?.groupId) {
            setUploadedGroupId(String(agendaFile.groupId));
        }
    }, [agendaFile?.groupId]);

    const handleFileUpload = (fileInfo: { fileId: string; groupId?: string }) => {
        setUploadedGroupId(fileInfo.groupId ?? fileInfo.fileId ?? null);
        // 파일 업로드 후 회의 안건 데이터 다시 조회
        if (no) {
            fetchAgendaFile();
        }
    };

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
