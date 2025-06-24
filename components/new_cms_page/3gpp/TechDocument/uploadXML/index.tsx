'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import UploadXMLSection from './UploadXMLSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { THREE_GPP } from '@/constants/routes';

const TechDocumentUploadXML = () => {
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onPageChange = (pageNumber: number) => {
        router.push(`${THREE_GPP.TECH_DOCUMENT.UPLOAD_XML}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>3GPP 기술문서</Title>
            <UploadXMLSection />
            <TableSection totalCount={10} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} />
        </>
    );
};

export default TechDocumentUploadXML;
