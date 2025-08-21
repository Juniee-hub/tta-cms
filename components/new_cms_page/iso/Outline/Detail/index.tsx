'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import TabSection from './TabSection';
import { TapType } from '..';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import FormField from '@/components/new_cms/common/form/FormField';
import BottomSection from './BottomSection';
import { FormField as ExistingFormField } from '@/components/common/form/FormField';

const mockData = {
    secretary: {
        id: '000',
        country: '국가',
        affiliation: '소속',
        name: '성명',
    },
    chairman: {
        id: '000',
        country: '국가',
        affiliation: '소속',
        name: '성명',
        termDate: 'YYYY-MM-DD ~ YYYY-MM-DD',
    },
    WG: {
        id: '000',
        abbreviation: 'WG11',
        nameKo: '스마트시티',
        nameEn: 'Smart City',
        country: '중국',
        name: '성명',
        termDate: 'YYYY-MM-DD ~ YYYY-MM-DD',
    },
};

const columns = {
    secretary: [
        { key: 'id', label: 'No', width: 'w-[180px]' },
        { key: 'country', label: '국가', width: 'flex-[1_0_0]' },
        { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
        { key: 'name', label: '성명', width: 'flex-[1_0_0]' },
    ],
    chairman: [
        { key: 'id', label: 'No', width: 'w-[180px]' },
        { key: 'country', label: '국가', width: 'flex-[1_0_0]' },
        { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
        { key: 'name', label: '성명', width: 'flex-[1_0_0]' },
        { key: 'termDate', label: '임기일', width: 'flex-[1_0_0]' },
    ],
    WG: [
        { key: 'id', label: 'No', width: 'w-[180px]' },
        { key: 'abbreviation', label: 'WG약어', width: 'flex-[1_0_0]' },
        { key: 'nameKo', label: 'WG국문', width: 'flex-[1_0_0]' },
        { key: 'nameEn', label: 'WG영문', width: 'flex-[1_0_0]' },
        { key: 'country', label: '국가', width: 'w-[180px]' },
        { key: 'name', label: '성명', width: 'w-[180px]' },
        { key: 'termDate', label: '임기일', width: 'flex-[1_0_0]' },
    ],
};

const OutlineDetail = () => {
    const [currentTap, setCurrentTap] = useState<TapType>('JTC1');
    const editFormData = {
        content: '',
    };

    const ExtraInfoSection = ({ type, title }: { type: string; title: string }) => {
        return (
            <>
                <SubTitle>{title}</SubTitle>
                <section className="mt-6 flex flex-col gap-[10px] self-stretch">
                    <table className="w-full table-fixed">
                        <thead className="h-12 border-t border-[#052561]">
                            <tr>
                                {columns[type].map((column) => (
                                    <th key={column.key} className={`${column.width} border-r border-[#E6E8EA] bg-[#ECF2FE] text-[15px] font-semibold text-[#052561] last:border-r-0`}>
                                        {column.label}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                {columns[type].map((column) => (
                                    <td key={column.key} className="border-r border-[#E6E8EA] text-center text-[15px] last:border-r-0">
                                        {mockData[type][column.key]}
                                    </td>
                                ))}
                            </tr>
                        </tbody>
                    </table>
                </section>
            </>
        );
    };

    return (
        <>
            <Title>개요 관리</Title>
            <TabSection currentTap={currentTap} onTapChange={setCurrentTap} />

            <section>
                <SubTitle>등록/수정정보</SubTitle>
                <div className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField label="등록자" isFullWidth={false} labelColor="bg-[#ECF2FE]">
                        등록자
                    </FormField>
                    <FormField label="등록일" isFullWidth={false} labelColor="bg-[#ECF2FE]">
                        YYYY-MM-DD
                    </FormField>
                    <FormField label="수정자" isFullWidth={false} labelColor="bg-[#ECF2FE]">
                        등록자
                    </FormField>
                    <FormField label="수정일" isFullWidth={false} labelColor="bg-[#ECF2FE]">
                        YYYY-MM-DD
                    </FormField>
                </div>
            </section>

            <section>
                <SubTitle>개요내용</SubTitle>
                <ExistingFormField.WebEditor
                    label=""
                    site="newCms"
                    minWidth=""
                    value={editFormData.content || ''}
                    editorConfig={{
                        id: 'OutlineDetailContent',
                        initData: editFormData.content || '',
                    }}
                    newCmsConfig={{
                        Height: '700px',
                    }}
                    className="mt-5 w-full"
                />
            </section>

            <ExtraInfoSection type="secretary" title="간사" />
            <ExtraInfoSection type="chairman" title="의장" />
            <ExtraInfoSection type="WG" title="WG" />
            <BottomSection />
        </>
    );
};

export default OutlineDetail;
