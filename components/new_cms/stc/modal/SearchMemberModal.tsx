import React, { SetStateAction } from 'react';
import Modal from '.';
import Button from '@/components/ui/new-cms/Button';
import TitleTopHeadTableCell from '../table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '../table/titleTopTable/TitleTopTableRowCell';

interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
    setData: React.Dispatch<SetStateAction<string>>;
}

export default function SearchMemberModal({ onClose, setData }: Props) {
    const columns = [
        { key: 'org', label: '소속', width: 'w-full', className: `text-center` },
        { key: 'clickable', label: '성명', width: 'w-full', className: `text-center` },
    ];

    const mockData = [
        {
            org: '(사)한국선',
            clickable: {
                text: '김준식',
                onClick: () => {
                    setData('김준식');
                },
            },
        },
        {
            org: '(사)한국통신학회',
            clickable: {
                text: '이해용',
                onClick: () => {
                    setData('이해용');
                },
            },
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    const handleSubmit = () => {
        //TODO: 검색 이벤트 추가
    };

    const Content = () => {
        return (
            <div className="flex flex-col gap-[24px]">
                <div className="flex items-center gap-[12px] self-stretch bg-[#ecf2fe] px-[34px] py-4">
                    <div className="flex h-[44px] items-center gap-2.5">
                        <input
                            type="text"
                            placeholder="검색어를 입력해주세요."
                            className="flex w-[342px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                        />

                        <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={handleSubmit}>
                            검색
                        </button>
                    </div>
                </div>
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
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
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="default"
                    onClick={() => {
                        onClose(false);
                    }}
                >
                    닫기
                </Button>
            </>
        );
    };
    return <Modal title="회원 검색" onClose={onClose} width="w-[548px]" content={<Content />} bottom={<Bottom />} />;
}
