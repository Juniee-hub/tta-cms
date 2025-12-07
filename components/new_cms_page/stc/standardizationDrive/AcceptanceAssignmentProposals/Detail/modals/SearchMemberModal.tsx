import React, { SetStateAction, useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import { Modal } from '@/components/new_cms/stc/modal';

interface MemberData {
    rn?: number;
    totalCnt?: number;
    peCode: string;
    perKorName: string;
    comKorName: string;
    dept: string;
    position: string;
    tel: string | null;
    address: string;
    email: string;
    note: string | null;
    pk?: string;
}

interface Data {
    id: string;
    org: string;
    clickable: {
        text: string;
        onClick: () => void;
    };
    memberData?: MemberData;
}
interface Props {
    onClose: React.Dispatch<SetStateAction<boolean>>;
    setData: React.Dispatch<SetStateAction<MemberData | null>>;
    datas?: Data[];
}

export default function SearchMemberModal({ onClose, setData, datas = [] }: Props) {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchKeyword, setSearchKeyword] = useState('');
    const [searchValue, setSearchValue] = useState('');

    let pageSize = 10;

    const {
        data: members = [],
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['standard', 'submit-proposal', 'detail', 'desc', 'print', 'memberSearch', pageSize, currentPage, searchKeyword, searchValue],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/dtl/desc/print/memberSearch`;
            const response = await axios.post(apiUrl, {
                pageSize,
                currentPage,
                searchKeyword
            });

            return response.data.body;
        },
        select: (data) => data.list.map((item) => ({
            ...item,
            clickable: {
                text: item.perKorName,
                onClick: () => {
                    const memberData: MemberData = {
                        rn: item.rn,
                        totalCnt: item.totalCnt,
                        peCode: item.peCode,
                        perKorName: item.perKorName,
                        comKorName: item.comKorName,
                        dept: item.dept,
                        position: item.position,
                        tel: item.tel,
                        address: item.address,
                        email: item.email,
                        note: item.note,
                    };
                    setData(memberData);
                    onClose(false);
                },
            },
            org: item.comKorName,
            id: item.pk || item.peCode,
            memberData: item
        })),
    });


    const columns = [
        { key: 'org', label: '소속', width: 'w-full', className: `text-center` },
        { key: 'clickable', label: '성명', width: 'w-full', className: `text-center` },
    ];


    const handleSubmit = () => {
        setSearchKeyword(searchValue);
        refetch();
    };

    const Content = () => {
        return (
            <div className="flex flex-col gap-[24px]">
                <div className="flex items-center gap-[12px] self-stretch bg-[#ecf2fe] px-[34px] py-4">
                    <div className="flex h-[44px] items-center gap-2.5">
                        <input
                            type="text"
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            placeholder="검색어를 입력해주세요."
                            className="flex w-[342px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                        />

                        <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={handleSubmit}>
                            검색
                        </button>
                    </div>
                </div>
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] ">
                        <tr>
                            {columns.map((column) => (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                    {column.label}
                                </TitleTopHeadTableCell>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {members.map((data, idx) => {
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
