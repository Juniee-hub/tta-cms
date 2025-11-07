'use client';
import NewCmsIconXml from '@/components/icon/new_cms/icon-xml';
import NewCmsIconZip from '@/components/icon/new_cms/icon-zip';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import UploadHuge from '@/components/new_cms_page/3gpp/TechDocument/Document/UploadHuge';
import Button from '@/components/ui/new-cms/Button';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const baseData = {
    id: '00',
    documentNumber: 'C1-241853',
    techDocumentCode: 'Contribution',
    techDocumentDetailCode: 'CR',
    techDocumentNumber: '24.501',
    techDocumentVersion: '18.5.0',
    title: 'Clarifications on Network slice replacement',
    author: 'ZTE',
    publishDate: '2025.06.01',
    registerDate: '2025.06.01',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseData,
    id: '0' + i,
}));

const columns = [
    { key: 'id', label: 'No.', width: 'w-[120px]' },
    { key: 'docNum', label: '문헌 번호', width: 'w-[140px]' },
    { key: 'typeName', label: '기술문헌 종류', width: 'w-[120px]' },
    { key: 'subTypeName', label: '하위 유형', width: 'w-[120px]' },
    { key: 'specNum', label: '기술 문헌 번호', width: 'w-[140px]' },
    { key: 'version', label: '버전명', width: 'w-[120px]' },
    { key: 'title', label: '문헌명', width: 'w-full' },
    { key: 'source', label: '출처/저자', width: 'w-[200px]' },
    { key: 'publishedAt', label: '공개일자', width: 'w-[160px]' },
    { key: 'createdDate', label: '등록일', width: 'w-[160px]' },
];

interface Props {
    totalCount: number;
    listData?: Array<{
        id: string;
        [key: string]: any;
    }>;
}

const TableSection = ({ totalCount, listData = mockData }: Props) => {
    const path = usePathname();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedData, setSelectedData] = useState<any>(null);
    const [modalTitle, setModalTitle] = useState<string>();
    const [uploadType, setUploadType] = useState<string>('zip');

    const handleCancel = () => {
        setSelectedData(null);
        setIsModalOpen(false);
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
                <div className="flex gap-[10px]">
                    <Button
                        leftIcon={<NewCmsIconZip />}
                        width="w-[140px]"
                        fontWeight="bold"
                        onClick={() => {
                            setModalTitle('압축파일 등록');
                            setIsModalOpen(true);
                            setUploadType('zip');
                        }}
                    >
                        압축파일 등록
                    </Button>
                    <Button
                        leftIcon={<NewCmsIconXml />}
                        width="w-[140px]"
                        fontWeight="bold"
                        onClick={() => {
                            setModalTitle('XML파일 등록');
                            setIsModalOpen(true);
                            setUploadType('xml');
                        }}
                    >
                        XML 파일 등록
                    </Button>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => (
                            <TableHeaderCell key={column.key} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {listData?.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${path}/${data.docSeq}`} />
                    ))}
                </tbody>
            </table>
            <ModalLayout isOpen={isModalOpen} onClose={() => handleCancel()} title={modalTitle}>
                <UploadHuge onClose={() => handleCancel()} uploadType={uploadType} />
            </ModalLayout>
        </section>
    );
};

export default TableSection;
