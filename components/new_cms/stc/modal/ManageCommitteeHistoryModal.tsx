import React from 'react';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import TitleTopHeadTableCell from '../table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '../table/titleTopTable/TitleTopTableRowCell';

interface Props {
    onBack: () => void;

    onClose: () => void;
}

export default function ManageCommitteeHistoryModal({ onBack, onClose }: Props) {
    const columns = [
        { key: 'NoWithCheckbox', label: 'No', width: 'w-[100px]', className: `text-center` },
        { key: '변경일', label: '변경일', width: 'w-[300px]', className: `text-center` },
        { key: '변경사유', label: '변경사유', width: 'w-[530px]', className: `text-center` },
    ];

    const mockData = [
        {
            NoWithCheckbox: { idx: '1' },
            변경일: `YYYY-MM-DD HH:MM:SS`,
            변경사유: `ToR: 국가표준 건의 -> 국가표준 제안 대상 선정`,
        },
        {
            NoWithCheckbox: { idx: '2' },
            변경일: `YYYY-MM-DD HH:MM:SS`,
            변경사유: `인사이동 및 총회의장 공석`,
        },
        {
            NoWithCheckbox: { idx: '3' },
            변경일: `YYYY-MM-DD HH:MM:SS`,
            변경사유: `제000차 표준총회에서 KT 오승필 부사장 선출로 사진 업로드`,
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    const totalCount = mockData.length;

    const Content = () => {
        return (
            <div className="flex flex-col gap-[15px]">
                <div className="flex h-12 grow items-center justify-center bg-[#ecf2fe]">
                    <p className="text-center text-[15px] font-bold  text-[#052561]">표준총회</p>
                </div>
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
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
        function handleDelete() {
            if (window.confirm('삭제 하시겠습니까?')) {
                //TODO: 체크된 이력 삭제
            }
        }
        return (
            <>
                <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onBack}>
                    돌아가기
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={handleDelete}>
                    삭제
                </Button>
            </>
        );
    };
    return <Modal title="위원회/위원관리 > 위원회이력관리" onClose={onClose} width="w-[970px]" content={<Content />} bottom={<Bottom />} />;
}
