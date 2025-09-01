'use client';

import Title from '@/components/ui/new-cms/Title';
import axios from '@/lib/axios';
import { useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useRouter } from 'next/navigation';
import BottomSection from './BottomSection';
import TableSection from './TableSection';

export interface SearchType {
    range: string;
    searchValue: string;
}

type Props = {
    boardType: string;
    id?: string;
};
const ReferencePostRegister = ({ boardType, id }: Props) => {
    const urlBase = `${process.env.NEXT_PUBLIC_BPT_API_URL}/article/${boardType.toUpperCase()}`;
    const url = id ? `${urlBase}/${id}` : urlBase;
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter(); // ✅
    const queryClient = useQueryClient();

    const handleDelete = async () => {
        messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'msg' });
        try {
            await axios.delete(url);
            messageApi.open({
                type: 'success',
                content: '처리가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['board']);
                    router.back(); // ✅ App Router 네비게이션
                },
            });
        } catch (error) {
            messageApi.open({
                type: 'error',
                content: '처리 중 오류가 발생했습니다.',
                key: 'msg',
                duration: 1,
            });
        }
    };

    return (
        <>
            {contextHolder}
            <Title>게시글 {id ? '수정' : '등록'}</Title>
            <TableSection boardType={boardType} id={id} />
            <BottomSection onDelete={handleDelete} />
        </>
    );
};

// @ts-ignore
export default ReferencePostRegister;
