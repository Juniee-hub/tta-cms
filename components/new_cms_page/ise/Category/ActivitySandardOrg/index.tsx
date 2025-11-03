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
import { StandardOrg } from '../api/codeManagement';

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
    const [selectedOrg, setSelectedOrg] = useState<StandardOrg | null>(null);
    const [sortedOrgs, setSortedOrgs] = useState<StandardOrg[]>([]);
    const [originalOrgs, setOriginalOrgs] = useState<StandardOrg[]>([]);

    const searchParams = useSearchParams();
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
        router.push(`${ISE.CATEGORY.ACTIVITY_STANDARD_ORG}?page=${pageNumber}`);
    };

    const onClickCreate = () => {
        setModalState({ ...modalState, create: true });
    };

    const onClickEdit = (org: StandardOrg) => {
        setSelectedOrg(org);
        setModalState({ ...modalState, edit: true });
    };

    const onClose = ({ modal }: { modal: 'create' | 'edit' }) => {
        setModalState({ ...modalState, [modal]: false });
        if (modal === 'edit') {
            setSelectedOrg(null);
        }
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

    const handleOrderChange = (newSortedOrgs: StandardOrg[], originalData: StandardOrg[]) => {
        setSortedOrgs(newSortedOrgs);
        setOriginalOrgs(originalData);
    };

    const handleResetOrder = () => {
        setSortedOrgs(originalOrgs);
    };

    return (
        <>
            <Title>활동표준화기구</Title>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} onStartDateChange={onStartDateChange} onEndDateChange={onEndDateChange} />
            <TableSection 
                page={currentPage} 
                size={pageSize} 
                onClickEdit={onClickEdit} 
                onOrderChange={handleOrderChange}
                externalSortedOrgs={sortedOrgs}
            />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                onClickCreate={onClickCreate}
                sortedOrgs={sortedOrgs}
                onResetOrder={handleResetOrder}
            />
            <ModalLayout title="신규 등록" isOpen={modalState.create} onClose={() => onClose({ modal: 'create' })}>
                <CreateModalContent onClose={() => onClose({ modal: 'create' })} />
            </ModalLayout>
            <ModalLayout title="활동표준화기구 수정" isOpen={modalState.edit} onClose={() => onClose({ modal: 'edit' })}>
                {selectedOrg && <EditModalContent org={selectedOrg} onClose={() => onClose({ modal: 'edit' })} />}
            </ModalLayout>
        </>
    );
};

export default ActivitySandardOrg;
