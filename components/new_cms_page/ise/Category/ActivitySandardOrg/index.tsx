'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { ISE } from '@/constants/routes';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import CreateModalContent from './CreateModalContent';
import EditModalContent from './EditModalContent';

export interface SearchType {
    searchValue: string;
}

const ActivitySandardOrg = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [modalState, setModalState] = useState({
        create: false,
        edit: false,
    });
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        router.push(`${ISE.CATEGORY.ACTIVITY_STANDARD_ORG}?page=${pageNumber}`);
    };

    const onClickCreate = () => {
        setModalState({ ...modalState, create: true });
    };

    const onClickEdit = () => {
        setModalState({ ...modalState, edit: true });
    };

    const onClose = ({ modal }: { modal: 'create' | 'edit' }) => {
        setModalState({ ...modalState, [modal]: false });
    };

    const onStartDateChange = (value: Date) => {
        setStartDate(value);
    };

    const onEndDateChange = (value: Date) => {
        setEndDate(value);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    return (
        <>
            <Title>활동표준화기구</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} onStartDateChange={onStartDateChange} onEndDateChange={onEndDateChange} />
            <TableSection totalCount={10} onClickEdit={onClickEdit} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} onClickCreate={onClickCreate} />
            <ModalLayout title="신규 등록" isOpen={modalState.create} onClose={() => onClose({ modal: 'create' })}>
                <CreateModalContent onClose={() => onClose({ modal: 'create' })} />
            </ModalLayout>
            <ModalLayout title="활동표준화기구" isOpen={modalState.edit} onClose={() => onClose({ modal: 'edit' })}>
                <EditModalContent onClose={() => onClose({ modal: 'edit' })} />
            </ModalLayout>
        </>
    );
};

export default ActivitySandardOrg;
