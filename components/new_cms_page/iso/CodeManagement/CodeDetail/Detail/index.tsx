'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter, useParams } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Button from '@/components/ui/new-cms/Button';
import SearchCodeGroupModalContent from './SearchCodeGroupModalContent';
import { useGetCodeDetail, insertCode, updateCode, deleteCode } from '../../api';
import { ISO } from '@/constants/routes';

const CodeManagementCodeSubDetail = () => {
    const pathname = usePathname();
    const router = useRouter();
    const params = useParams();
    const queryClient = useQueryClient();
    
    const isCreate = pathname?.split('/').pop() === 'create';
    const codeNo = params?.id as string;
    
    // codeNo가 유효한지 확인 (undefined, null, 빈 문자열, "create" 제외)
    const isValidCodeNo = codeNo && codeNo !== 'undefined' && codeNo !== 'create' && codeNo.trim() !== '';

    const [isSearchCodeGroupModalOpen, setIsSearchCodeGroupModalOpen] = useState(false);
    const [codeGroupCode, setCodeGroupCode] = useState(''); // API 전달용 (categoryCode)
    const [codeGroupName, setCodeGroupName] = useState(''); // 화면 표시용
    const [codeDetailName, setCodeDetailName] = useState('');
    const [registrationDate, setRegistrationDate] = useState('');

    const [radioItems, setRadioItems] = useState({
        state: '',
    });
    const stateRadioItems = ['사용', '미사용'];

    // 코드 상세 조회 - isValidCodeNo가 true일 때만 API 호출
    const { data: codeDetail, isLoading } = useGetCodeDetail(isValidCodeNo ? codeNo : '');

    // 데이터 로드 시 폼에 채우기
    useEffect(() => {
        if (codeDetail) {
            // categoryCode를 groupCode로 저장 (API 응답에서 categoryCode가 groupCode 역할)
            setCodeGroupCode(codeDetail.categoryCode);
            setCodeGroupName(codeDetail.categoryCode); // 일단 code로 표시 (TODO: groupName 조회 필요 시)
            setCodeDetailName(codeDetail.dataName);
            setRadioItems({ state: codeDetail.useYn === 'Y' ? '사용' : '미사용' });
            
            // 등록일 포맷: YYYY-MM-DD HH:MM:SS
            const date = new Date(codeDetail.regDate);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            const seconds = String(date.getSeconds()).padStart(2, '0');
            const formattedDate = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
            setRegistrationDate(formattedDate);
        }
    }, [codeDetail]);

    // 등록 Mutation
    const insertMutation = useMutation({
        mutationFn: insertCode,
        onSuccess: async (data) => {
            alert(data.result.resultMsg || '등록이 완료되었습니다.');
            
            // 캐시 무효화 및 즉시 리프레시
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ['codeList'] }),
                queryClient.invalidateQueries({ queryKey: ['groupCodeList'] }),
                queryClient.refetchQueries({ queryKey: ['codeList'] }), // 즉시 리프레시
            ]);
            
            // 캐시 무효화 후 목록으로 이동
            router.push(ISO.CODE_MANAGEMENT.CODE_DETAIL);
        },
        onError: (error: any) => {
            const errorMessage = error.response?.data?.result?.resultMsg || error.message || '등록 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    // 수정 Mutation
    const updateMutation = useMutation({
        mutationFn: updateCode,
        onSuccess: async (data) => {
            alert(data.result.resultMsg || '수정이 완료되었습니다.');
            queryClient.removeQueries({ queryKey: ['codeList'] });
            queryClient.removeQueries({ queryKey: ['codeDetail'] });
            queryClient.removeQueries({ queryKey: ['groupCodeList'] });
            router.push(ISO.CODE_MANAGEMENT.CODE_DETAIL);
            router.refresh();
        },
        onError: (error: any) => {
            const errorMessage = error.response?.data?.result?.resultMsg || error.message || '수정 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    // 삭제 Mutation
    const deleteMutation = useMutation({
        mutationFn: deleteCode,
        onSuccess: async (data) => {
            const resultMsg = data.result.resultMsg || '삭제가 완료되었습니다.';
            alert(resultMsg);
            
            // 모든 캐시 무효화
            await queryClient.invalidateQueries({ queryKey: ['codeList'] });
            await queryClient.invalidateQueries({ queryKey: ['codeDetail'] });
            await queryClient.invalidateQueries({ queryKey: ['groupCodeList'] });
            
            // 캐시 무효화 후 목록으로 이동
            router.push(ISO.CODE_MANAGEMENT.CODE_DETAIL);
        },
        onError: (error: any) => {
            const errorMessage = error.response?.data?.result?.resultMsg || error.message || '삭제 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    const handleCreate = () => {
        // 유효성 검사
        if (!codeGroupCode.trim()) {
            alert('코드그룹을 선택해주세요.');
            return;
        }
        if (!codeDetailName.trim()) {
            alert('코드상세명을 입력해주세요.');
            return;
        }
        if (!radioItems.state) {
            alert('사용여부를 선택해주세요.');
            return;
        }

        const confirmed = window.confirm('등록 하시겠습니까?');
        if (confirmed) {
            insertMutation.mutate({
                categoryCode: codeGroupCode, // groupCode를 categoryCode로 전달
                dataName: codeDetailName,
                useYn: radioItems.state === '사용' ? 'Y' : 'N',
            });
        }
    };

    const handleUpdate = () => {
        if (!codeDetailName.trim()) {
            alert('코드상세명을 입력해주세요.');
            return;
        }

        // codeDetail에서 실제 no 값을 가져옴
        const updateNo = codeDetail?.no?.toString() || codeNo;

        console.log('=== 코드상세 수정 ===');
        console.log('noList:', updateNo);
        console.log('dataName:', codeDetailName);
        console.log('useYn:', radioItems.state === '사용' ? 'Y' : 'N');

        const confirmed = window.confirm('수정 하시겠습니까?');
        
        if (confirmed) {
            // Swagger 확인: categoryCode 파라미터 없음 (코드그룹은 수정 불가)
            updateMutation.mutate({
                noList: updateNo,
                dataName: codeDetailName,
                useYn: radioItems.state === '사용' ? 'Y' : 'N',
            });
        }
    };

    const handleDelete = () => {
        // codeDetail에서 실제 no 값을 가져옴
        const deleteNo = codeDetail?.no?.toString() || codeNo;
        
        console.log('=== 코드상세 삭제 ===');
        console.log('삭제할 no:', deleteNo);

        const confirmed = window.confirm('삭제 하시겠습니까?');
        
        if (confirmed) {
            deleteMutation.mutate({ no: deleteNo });
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isCreate) {
            handleCreate();
        } else {
            handleUpdate();
        }
    };

    // 유효하지 않은 ID로 접근한 경우
    if (!isCreate && !isValidCodeNo) {
        return (
            <div className="mt-4 flex justify-center p-10">
                <p>잘못된 접근입니다. 올바른 코드 번호가 필요합니다.</p>
            </div>
        );
    }

    if (!isCreate && isLoading) {
        return (
            <div className="mt-4 flex justify-center p-10">
                <p>로딩 중...</p>
            </div>
        );
    }

    if (!isCreate && !isLoading && !codeDetail) {
        return (
            <div className="mt-4 flex justify-center p-10">
                <p>데이터를 찾을 수 없습니다.</p>
            </div>
        );
    }

    return (
        <>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="코드그룹명">
                    <div className="flex w-full items-center gap-[10px]">
                        <Input name="name" disabled value={codeGroupName} />
                        {isCreate && (
                            <Button type="button" width="w-[86px]" fontWeight="bold" variant="navy" onClick={() => setIsSearchCodeGroupModalOpen(true)}>
                                검색
                            </Button>
                        )}
                        {!isCreate && (
                            <p className="text-sm text-gray-500">(코드그룹은 수정할 수 없습니다)</p>
                        )}
                    </div>
                </FormField>
                <FormField label="코드상세명">
                    <Input 
                        name="codeDetailName" 
                        placeholder="코드상세명 입력란입니다." 
                        value={codeDetailName}
                        onChange={(e) => setCodeDetailName(e.target.value)}
                    />
                </FormField>
                <FormField label="사용여부">
                    <RadioBox name="state" datas={stateRadioItems} checkedValue={radioItems.state} onChange={(e) => setRadioItems({ ...radioItems, state: e.target.value })} />
                </FormField>
                {!isCreate && (
                    <FormField label="등록일">
                        <p className="p-[10px]">{registrationDate || 'YYYY-MM-DD HH:MM:SS'}</p>
                    </FormField>
                )}
            </form>

            <BottomSection 
                isCreate={isCreate}
                onCreate={handleCreate}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
            />
            <SearchCodeGroupModalContent 
                isOpen={isSearchCodeGroupModalOpen} 
                onClose={() => setIsSearchCodeGroupModalOpen(false)} 
                setCodeGroupCode={setCodeGroupCode}
                setCodeGroupName={setCodeGroupName}
            />
        </>
    );
};

export default CodeManagementCodeSubDetail;
