'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { GD } from '@/lib/data/iso/dropdown';
import axiosInstance from '@/services/axiosInstance';

interface MemberInfo {
    loginId: string;
    gdName: string;
    gdContact: string;
    gdRepMail: string;
    gdDepartmentKor: string;
    gdJobPosition: string;
    tbExpCmtRefArr: string;
    cmtTypeArr: string;
    cmtNameArr: string;
    teamFieldName: string;
}

interface MemberListItem {
    no: number;
    id: string;
    name: string;
    contact: string;
    repEmail: string;
    departmentKor: string;
    jobPosition: string;
    cmtTypeArr: string;
    cmtNameArr: string;
    teamFieldName: string;
}

const columns = [
    { key: 'rowNum', label: 'No', width: 'w-[60px]' },
    { key: 'name', label: '회원명', width: 'flex-[1_0_0]' },
    { key: 'cmtNameArr', label: '전문위원회', width: 'w-[160px]' },
    { key: 'teamFieldName', label: 'WG', width: 'w-[120px]' },
    { key: 'jobPosition', label: '회원구분', width: 'w-[140px]' },
    { key: 'departmentKor', label: '소속', width: 'w-[160px]' },
    { key: 'id', label: '아이디', width: 'w-[160px]' },
    { key: 'repEmail', label: 'E-Mail', width: 'flex-[1_0_0]' },
];

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSelectMember: (member: MemberInfo) => void;
}

const MemberSearchModalContent = ({ isOpen, onClose, onSelectMember }: Props) => {
    const [searchKeyword, setSearchKeyword] = useState('전체');
    const [searchValue, setSearchValue] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [isSearched, setIsSearched] = useState(false);
    const renderCount = 10;

    // 회원 목록 조회 API
    const { data, isLoading, refetch } = useQuery({
        queryKey: ['memberSearch', currentPage, searchValue, searchKeyword],
        queryFn: async () => {
            // CORS 문제 해결을 위해 Next.js 프록시 사용
            const endpoint = `/api/iso/memberManage/GetMemberList`;

            const params: any = {
                page: currentPage - 1,
                size: renderCount,
            };

            // 검색어가 있는 경우에만 추가
            if (searchValue) {
                params.q = searchValue;
            }

            console.log('🔍 [Member Search] 요청:', params);

            const response = await axiosInstance.get(endpoint, { params });

            console.log('✅ [Member Search] 응답 전체:', response.data);
            console.log('✅ [Member Search] memberList:', response.data?.result?.memberList);
            
            // contact와 repEmail 값 상세 로그
            const memberList = response.data?.result?.memberList;
            const content = memberList?.content || [];
            const firstMember = content[0];
            
            console.log('✅ [Member Search] content 배열 길이:', content.length);
            console.log('✅ [Member Search] content 전체:', content);
            console.log('✅ [Member Search] firstMember:', firstMember);
            
            // 🔥 무조건 ALERT로 확인
            alert(`검색 결과: ${content.length}개\n\n첫번째 회원: ${firstMember ? JSON.stringify(firstMember) : '없음'}`);
            
            if (firstMember) {
                console.log('📧 [Member Search] 첫번째 회원 contact:', firstMember.contact);
                console.log('📧 [Member Search] 첫번째 회원 repEmail:', firstMember.repEmail);
                console.log('📧 [Member Search] 첫번째 회원 no:', firstMember.no);
                console.log('📧 [Member Search] 전체 필드명:', Object.keys(firstMember));
            } else {
                console.log('⚠️ [Member Search] 검색 결과가 없습니다');
            }

            return response.data?.result?.memberList || { content: [], totalElements: 0 };
        },
        enabled: isSearched, // 검색 버튼을 클릭했을 때만 실행
    });

    const memberList = data?.content || [];
    const totalCount = data?.totalElements || 0;

    const handleSelectClick = (data: MemberListItem) => {
        console.log('👤 [Member Select] 선택된 회원 원본 데이터 JSON:', JSON.stringify(data, null, 2));
        
        const memberInfo: MemberInfo = {
            loginId: data.id,
            gdName: data.name,
            gdContact: data.contact,
            gdRepMail: data.repEmail,
            gdDepartmentKor: data.departmentKor,
            gdJobPosition: data.jobPosition,
            tbExpCmtRefArr: String(data.no), // 회원 고유번호
            cmtTypeArr: data.cmtTypeArr,
            cmtNameArr: data.cmtNameArr,
            teamFieldName: data.teamFieldName,
        };
        
        console.log('👤 [Member Select] 변환된 회원 정보 JSON:', JSON.stringify(memberInfo, null, 2));
        console.log('👤 [Member Select] contact:', memberInfo.gdContact);
        console.log('👤 [Member Select] repMail:', memberInfo.gdRepMail);
        console.log('👤 [Member Select] cmtTypeArr:', memberInfo.cmtTypeArr);
        console.log('👤 [Member Select] cmtNameArr:', memberInfo.cmtNameArr);
        console.log('👤 [Member Select] teamFieldName:', memberInfo.teamFieldName);
        
        onSelectMember(memberInfo);
        onClose();
    };

    // 모달이 열릴 때 자동으로 전체 목록 조회
    useEffect(() => {
        if (isOpen && !isSearched) {
            console.log('🔄 [Member Search] 모달 열림 - 자동 검색 시작');
            setIsSearched(true);
        }
    }, [isOpen]);

    const handleSearch = () => {
        setCurrentPage(1);
        setIsSearched(true);
        refetch();
    };

    const onPageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
    };

    return (
        <ModalLayout isOpen={isOpen} onClose={onClose} title="회원찾기">
            <section className="flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex w-[1228px] items-center ">
                    <Dropdown label={searchKeyword} width="w-[150px]" items={GD.SEARCH_KEYWORD} currentValue={searchKeyword} onChangeValue={(value) => setSearchKeyword(value)} />
                    <Input
                        name="searchValue"
                        placeholder="검색어를 입력하세요."
                        className="flex w-[360px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                    />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={handleSearch}>
                        검색
                    </Button>
                </div>
            </section>

            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <table className="w-[1300px] table-fixed">
                    <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                        <tr>
                            {columns.map((column) => {
                                return (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        {column.label}
                                    </TableHeaderCell>
                                );
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={columns.length} className="h-[200px] text-center">
                                    로딩중...
                                </td>
                            </tr>
                        ) : memberList.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="h-[200px] text-center">
                                    {isSearched ? '검색 결과가 없습니다.' : '검색 버튼을 클릭하여 회원을 검색하세요.'}
                                </td>
                            </tr>
                        ) : (
                            memberList.map((member: MemberListItem, index: number) => {
                                const displayData = {
                                    rowNum: totalCount - (currentPage - 1) * renderCount - index,
                                    ...member,
                                };
                                return (
                                    <TableRowCell 
                                        key={member.no} 
                                        data={displayData} 
                                        columns={columns} 
                                        onClick={() => handleSelectClick(member)} 
                                    />
                                );
                            })
                        )}
                    </tbody>
                </table>
            </section>

            <section className="mt-6 flex items-center justify-between">
                <div className="w-[120px]" />
                <Pagination 
                    totalPage={Math.ceil(totalCount / renderCount)} 
                    currentPage={currentPage} 
                    onPageChange={onPageChange} 
                    renderCount={renderCount} 
                />
                <Button width="w-[120px]" fontWeight="bold" onClick={onClose}>
                    닫기
                </Button>
            </section>
        </ModalLayout>
    );
};

export default MemberSearchModalContent;
