'use client';

import { useState } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import CreateModalContent from './CreateModalContent';
import EditModalContent from './EditModalContent';

export interface SearchType {
    searchValue: string;
}

const CodeDetail = () => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [submittedSearch, setSubmittedSearch] = useState<string>('');
    const [modalState, setModalState] = useState({
        create: false,
        edit: false,
    });
    const [editCdSeq, setEditCdSeq] = useState<number | null>(null);

    const currentPage = Number(searchParams?.get('page')) || 0; // 0-based
    const pageSize = 20;
    const router = useRouter();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        const nextParams = new URLSearchParams(searchParams?.toString());
        nextParams.set('page', pageNumber.toString());
        router.push(`${pathname}?${nextParams.toString()}`);
    };

    const onClickCreate = () => {
        setModalState({ ...modalState, create: true });
    };

    const onClickEdit = (cdSeq: number) => {
        setEditCdSeq(cdSeq);
        setModalState({ ...modalState, edit: true });
    };

    const onClose = ({ modal }: { modal: 'create' | 'edit' }) => {
        setModalState({ ...modalState, [modal]: false });
        if (modal === 'edit') {
            setEditCdSeq(null);
        }
    };

    const onSubmit = () => {
        const trimmedValue = searchState.searchValue.trim();
        setSubmittedSearch(trimmedValue);
        router.push(`${pathname}?page=0`);
    };

    return (
        <>
            <Title>코드상세</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection
                page={currentPage}
                size={pageSize}
                searchValue={submittedSearch.trim()}
                onPageChange={onPageChange}
                onClickEdit={onClickEdit}
                onClickCreate={onClickCreate}
            />
            <ModalLayout isOpen={modalState.create} onClose={() => onClose({ modal: 'create' })} title="신규 등록">
                <CreateModalContent onClose={() => onClose({ modal: 'create' })} />
            </ModalLayout>
            <ModalLayout isOpen={modalState.edit} onClose={() => onClose({ modal: 'edit' })} title="코드 상세">
                <EditModalContent cdSeq={editCdSeq} onClose={() => onClose({ modal: 'edit' })} />
            </ModalLayout>
        </>
    );
};

export default CodeDetail;
