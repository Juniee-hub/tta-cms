import React, { useState } from 'react';
import Modal from './Modal';
import Button from '@/components/ui/new-cms/Button';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table';

interface Props {
    onBack: () => void;
    onSave: (names: string[]) => void;
    onClose: () => void;
}

export default function SearchRelatedCommitteeModal({ onBack, onSave, onClose }: Props) {
    const [names, setNames] = useState<string[]>([]);

    const columns = [
        { key: 'NoWithCheckbox', label: 'No', width: 'w-[100px]', className: `text-center` },
        { key: '위원회코드', label: '위원회코드', width: 'w-[140px]', className: `text-center` },
        { key: '위원회명(국문)', label: '위원회명(국문)', width: 'w-[200px]', className: `text-center` },
        { key: '위원회명(영문)', label: '위원회명(영문)', width: 'w-[400px]', className: `text-center` },
        { key: '담당자명', label: '담당자명', width: 'w-[140px]', className: `text-center` },
    ];
    function handleChangeNames(name: string, checked: boolean) {
        setNames((prev) => {
            if (checked) return prev.includes(name) ? prev : [...prev, name];
            return prev.filter((n) => n !== name);
        });
    }

    console.log(names);

    const mockData = [
        {
            NoWithCheckbox: { idx: '1', isInclued: names.includes('3GGP’s 실무반'), onClick: (checked: boolean) => handleChangeNames('3GGP’s 실무반', checked), label: `3GGP’s 실무반` },
            위원회코드: `WG0000`,
            '위원회명(국문)': `3GGP’s 실무반`,
            '위원회명(영문)': `3GPP’s Working Group`,
            담당자명: `홍길동`,
        },
        {
            NoWithCheckbox: { idx: '2', isInclued: names.includes('기술 개발팀'), onClick: (checked: boolean) => handleChangeNames('기술 개발팀', checked), label: `기술 개발팀` },
            위원회코드: `WG0001`,
            '위원회명(국문)': `기술 개발팀`,
            '위원회명(영문)': `Technology Development Team`,
            담당자명: `김영희`,
        },
        {
            NoWithCheckbox: { idx: '3', isInclued: names.includes('연구 및 분석부'), onClick: (checked: boolean) => handleChangeNames('연구 및 분석부', checked), label: `연구 및 분석부` },
            위원회코드: `WG0002`,
            '위원회명(국문)': `연구 및 분석부`,
            '위원회명(영문)': `Research and Analysis Department`,
            담당자명: `이철수`,
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    const Content = () => {
        return (
            <div className="flex flex-col gap-[15px]">
                <div className="flex items-end justify-between self-stretch text-[15px]">
                    <h3 className="font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">03</span>개
                    </h3>
                </div>
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561]">
                        <tr>
                            {columns.map((column) => (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                    {column.label}
                                </TitleTopHeadTableCell>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {mockDataWithId.map((data, idx) => {
                            return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                        })}
                    </tbody>
                </table>
            </div>
        );
    };

    const Bottom = () => {
        return (
            <>
                <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onBack}>
                    돌아가기
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={() => onSave(names)}>
                    확인
                </Button>
            </>
        );
    };
    return <Modal title="관련위원회 검색" onClose={onClose} width="w-[1020px]" content={<Content />} bottom={<Bottom />} />;
}
