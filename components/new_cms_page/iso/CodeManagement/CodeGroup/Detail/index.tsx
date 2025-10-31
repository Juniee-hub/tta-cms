'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter, useParams } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import BottomSection from './BottomSection';
import RadioBox from '@/components/new_cms/common/RadioBox';
import { useGetGroupCodeDetail, insertGroupCode, updateGroupCode, deleteGroupCode } from '../../api';
import { ISO } from '@/constants/routes';

const CodeGroupDetail = () => {
    const pathname = usePathname();
    const router = useRouter();
    const params = useParams();
    const queryClient = useQueryClient();

    const isCreate = pathname?.split('/').pop() === 'create';
    const groupCodeId = params?.id as string;

    // groupCodeId가 유효한지 확인
    const isValidGroupCode = groupCodeId && groupCodeId !== 'undefined' && groupCodeId !== 'create' && groupCodeId.trim() !== '';

    const [groupCode, setGroupCode] = useState('');
    const [groupName, setGroupName] = useState('');
    const [registrationDate, setRegistrationDate] = useState('');

    const [radioItems, setRadioItems] = useState({
        state: '',
    });
    const stateRadioItems = ['사용', '미사용'];

    // 코드 그룹 조회
    const { data: groupCodeDetail, isLoading } = useGetGroupCodeDetail(isValidGroupCode ? groupCodeId : '');

    // 데이터 로드 시 폼에 채우기
    useEffect(() => {
        if (groupCodeDetail) {
            setGroupCode(groupCodeDetail.groupCode);
            setGroupName(groupCodeDetail.groupName);
            setRadioItems({ state: groupCodeDetail.useYn === 'Y' ? '사용' : '미사용' });

            // 등록일 포맷: YYYY-MM-DD HH:MM:SS
            const date = new Date(groupCodeDetail.regDate);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            const seconds = String(date.getSeconds()).padStart(2, '0');
            const formattedDate = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
            setRegistrationDate(formattedDate);
        }
    }, [groupCodeDetail]);

    // 등록 Mutation
    const insertMutation = useMutation({
        mutationFn: insertGroupCode,
        onSuccess: async (data) => {
            alert(data.result.resultMsg || '등록이 완료되었습니다.');
            queryClient.removeQueries({ queryKey: ['groupCodeList'] });
            router.push(ISO.CODE_MANAGEMENT.CODE_GROUP);
        },
        onError: (error: any) => {
            const errorMessage = error.response?.data?.result?.resultMsg || error.message || '등록 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    // 수정 Mutation
    const updateMutation = useMutation({
        mutationFn: updateGroupCode,
        onSuccess: async (data) => {
            alert(data.result.resultMsg || '수정이 완료되었습니다.');
            queryClient.removeQueries({ queryKey: ['groupCodeList'] });
            queryClient.removeQueries({ queryKey: ['groupCodeDetail'] });
            queryClient.removeQueries({ queryKey: ['codeList'] });
            router.push(ISO.CODE_MANAGEMENT.CODE_GROUP);
            router.refresh();
        },
        onError: (error: any) => {
            const errorMessage = error.response?.data?.result?.resultMsg || error.message || '수정 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    // 삭제 Mutation
    const deleteMutation = useMutation({
        mutationFn: deleteGroupCode,
        onSuccess: async (data) => {
            const resultMsg = data.result.resultMsg || '삭제가 완료되었습니다.';
            alert(resultMsg);
            queryClient.removeQueries({ queryKey: ['groupCodeList'] });
            queryClient.removeQueries({ queryKey: ['groupCodeDetail'] });
            queryClient.removeQueries({ queryKey: ['codeList'] });
            router.push(ISO.CODE_MANAGEMENT.CODE_GROUP);
        },
        onError: (error: any) => {
            const errorMessage = error.response?.data?.result?.resultMsg || error.message || '삭제 중 오류가 발생했습니다.';
            alert(errorMessage);
        },
    });

    const handleCreate = () => {
        if (!groupCode.trim()) {
            alert('코드그룹 코드를 입력해주세요.');
            return;
        }
        if (!groupName.trim()) {
            alert('코드그룹명을 입력해주세요.');
            return;
        }
        if (!radioItems.state) {
            alert('사용여부를 선택해주세요.');
            return;
        }

        const confirmed = window.confirm('등록 하시겠습니까?');
        if (confirmed) {
            insertMutation.mutate({
                categoryCode: groupCode,
                categoryName: groupName,
                useYn: radioItems.state === '사용' ? 'Y' : 'N',
            });
        }
    };

    const handleUpdate = () => {
        if (!groupName.trim()) {
            alert('코드그룹명을 입력해주세요.');
            return;
        }

        const updateGroupCodeId = groupCodeDetail?.groupCode || groupCodeId;
        const confirmed = window.confirm('수정 하시겠습니까?');
        
        if (confirmed) {
            updateMutation.mutate({
                categoryCodes: updateGroupCodeId,
                categoryName: groupName,
                useYn: radioItems.state === '사용' ? 'Y' : 'N',
            });
        }
    };

    const handleDelete = () => {
        const deleteGroupCodeId = groupCodeDetail?.groupCode || groupCodeId;
        const confirmed = window.confirm('삭제 하시겠습니까?');
        
        if (confirmed) {
            deleteMutation.mutate({ categoryCodes: deleteGroupCodeId });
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
    if (!isCreate && !isValidGroupCode) {
        return (
            <div className="mt-4 flex justify-center p-10">
                <p>잘못된 접근입니다. 올바른 코드그룹이 필요합니다.</p>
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

    if (!isCreate && !isLoading && !groupCodeDetail) {
        return (
            <div className="mt-4 flex justify-center p-10">
                <p>데이터를 찾을 수 없습니다.</p>
            </div>
        );
    }

    return (
        <>
            <form className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
                <FormField label="코드그룹코드">
                    <Input 
                        name="groupCode" 
                        placeholder="코드그룹코드 입력란입니다." 
                        value={groupCode}
                        onChange={(e) => setGroupCode(e.target.value)}
                        disabled={!isCreate}
                    />
                </FormField>
                <FormField label="코드그룹명">
                    <Input 
                        name="name" 
                        placeholder="코드그룹명 입력란입니다." 
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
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
        </>
    );
};

export default CodeGroupDetail;
