'use client';

import React, { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import TdocSearchKeywordModalContent from '@/components/new_cms_page/3gpp/TDOC/TdocSearchKeywordModalContent';

const columns = [
    { key: 'id', label: 'No.', width: 'w-[100px]' },
    { key: 'title', label: '키워드명(인풋)', width: 'w-full' },
    { key: 'useState', label: '사용 여부', width: 'w-[200px]' },
    // { key: 'isSave', label: '저장 여부', width: 'w-[200px]' },
    // { key: 'dragId', label: '순서', width: 'w-[200px]' },
];

interface Props {
    listData: Array<{
        id: string;
        [key: string]: any;
    }>;
}

const TableSection = ({ listData }: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedData, setSelectedData] = useState<any>(null);

    const handleCancel = () => {
        setSelectedData(null);
        setIsModalOpen(false);
    };
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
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
                        <TableRowCell
                            key={data.id}
                            data={data}
                            columns={columns}
                            onClick={() => {
                                console.log('click! : ', data);
                                setIsModalOpen(true);
                                setSelectedData(data);
                            }}
                        />
                    ))}
                    <ModalLayout isOpen={isModalOpen} onClose={() => handleCancel()} title={'키워드 수정'} width={'w-750px'}>
                        <TdocSearchKeywordModalContent data={selectedData} handleCancel={handleCancel} />
                    </ModalLayout>
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
