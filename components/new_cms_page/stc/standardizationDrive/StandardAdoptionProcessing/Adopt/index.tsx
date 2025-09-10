'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import SearchSection from './SearchSection';
import TaskTableSection from './TaskTableSection';
import StandardAdoptTableSection from './StandardAdoptTableSection';
import MeetingScheduleTableSection from './MeetingScheduleTableSection';
import ResultSection from './ResultSection';
import BottomSection from './BottomSection';

export interface SearchType {
    adoptionCommitteeNum: string;
    adoptionCommitteeCate: string;
    standardAnnouncementStartDate?: Date;
    standardAnnouncementEndDate?: Date;
    enactmentDate?: Date;
    announcementMedia: string;
    announcementMediaDate?: Date;
}

const TITLE = `표준채택처리`;

const StandardAdoptionProcessingAdopt = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        adoptionCommitteeNum: ``,
        adoptionCommitteeCate: `표준총회`,
        standardAnnouncementStartDate: undefined,
        standardAnnouncementEndDate: undefined,
        enactmentDate: undefined,
        announcementMedia: ``,
        announcementMediaDate: undefined,
    });

    const handleSearchChange = (key: keyof SearchType, value: any) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onSubmit = () => {
        // TODO: 추후 검색 기능 추가 시 사용
    };

    return (
        <>
            <Title>{TITLE}</Title>
            <div className="flex flex-col gap-[24px]">
                <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
                <TaskTableSection />
                <StandardAdoptTableSection />
                <MeetingScheduleTableSection />
                <ResultSection />
            </div>
            <BottomSection />
        </>
    );
};

export default StandardAdoptionProcessingAdopt;
