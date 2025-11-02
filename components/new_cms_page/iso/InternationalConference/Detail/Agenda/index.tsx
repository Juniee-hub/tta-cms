'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import SubTableSection from '../SubTableSection';
import BottomSection from './BottomSection';
import { getMeetingAgenda, MeetingAgenda } from '@/services/iso';
import LoadingDialog from '@/components/common/form/Loading';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';

const InternationalConferenceDetailAgenda = () => {
    const pathname = usePathname();
    const pathParts = pathname.split('/');
    const meetingNo = pathParts[pathParts.length - 1];
    const { getFileList } = useIsoCmsCommonApi();
    
    const [agendaFile, setAgendaFile] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [fileList, setFileList] = useState<FileInfo[]>([]);

    // 회의안건 조회 (단일 파일 반환)
    const fetchAgendaFile = async () => {
        if (!meetingNo || meetingNo === 'create') return;
        
        setIsLoading(true);
        try {
            const response = await getMeetingAgenda(Number(meetingNo));
            if (response.status === 200 && response.result) {
                setAgendaFile(response.result);
            }
        } catch (error) {
            console.error('회의안건 조회 실패:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // 파일 목록 조회
    const fetchFileList = async () => {
        if (!meetingNo || meetingNo === 'create') return;
        
        try {
            const result = await getFileList({
                groupId: '1', // TODO: 실제 그룹 ID로 교체 필요
                fileId: meetingNo,
            });
            if (result.files) {
                setFileList(result.files);
            }
        } catch (error) {
            console.error('파일 목록 조회 실패:', error);
        }
    };

    useEffect(() => {
        fetchAgendaFile();
        fetchFileList();
    }, [meetingNo]);

    if (isLoading) {
        return <LoadingDialog isLoading={true} />;
    }

    // 파일 객체를 배열로 변환
    const agendaList = agendaFile ? [agendaFile] : [];

    return (
        <>
            <SubTableSection 
                type="agenda" 
                title="회의 안건 첨부파일" 
                data={agendaList}
                totalCount={agendaList.length}
                groupId="1"
                fileId={meetingNo}
                onFileUpload={(fileId, fileName) => {
                    console.log('회의 안건 파일 업로드 완료:', { fileId, fileName });
                    // 파일 목록 새로고침
                    fetchAgendaFile();
                }}
            />
            <BottomSection />
        </>
    );
};

export default InternationalConferenceDetailAgenda;
