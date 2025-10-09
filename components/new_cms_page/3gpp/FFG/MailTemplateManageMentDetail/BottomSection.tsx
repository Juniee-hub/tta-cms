'use client';

import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useQueryClient } from '@tanstack/react-query';
import { message, Modal } from 'antd';
import { usePathname, useRouter } from 'next/navigation';

type Props = {
    onSubmitClick: () => Promise<void>; // 상위에서 넘겨받을 제출 함수
};

const BottomSection = ({ onSubmitClick }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const queryClient = useQueryClient();
    const router = useRouter();
    const usePath = usePathname();
    const templateId = usePath?.split('/').slice(-1)[0];

    const dataFetchEnable = !!templateId && !isNaN(Number(templateId));
    // const { data: rawData, isLoading } = useQuery({
    //     queryKey: ['mail-template', templateId],
    //     queryFn: async () => {
    //         const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/mail/template/${templateId}`);
    //         return data.result;
    //     },
    //     enabled: dataFetchEnable,
    // });

    const onRegisterTemplate = () => {
        Modal.confirm({
            title: '저장',
            content: '저장 하시겠습니까?',
            okText: '확인',
            cancelText: '취소',
            onOk: async () => {
                messageApi.open({ type: 'loading', content: '처리중입니다...', duration: 0, key: 'msg' });
                try {
                    // RHF 검증 + onSubmit까지 직접 실행
                    await onSubmitClick();

                    messageApi.open({
                        type: 'success',
                        content: '처리가 완료되었습니다.',
                        key: 'msg',
                        duration: 1,
                        onClose: () => {
                            // @ts-ignore
                            queryClient.invalidateQueries(['mail-template']);
                            router.back();
                        },
                    });
                } catch (error: any) {
                    messageApi.open({
                        type: 'error',
                        content: error?.message || '처리 중 오류가 발생했습니다.',
                        key: 'msg',
                        duration: 1,
                    });
                    // throw를 유지하면 모달이 닫히지 않음(antd confirm 규칙)
                    return Promise.reject();
                }
            },
        });
    };

    const onCancelRegister = () => {
        router.back();
    };

    const onDeleteTemplate = () => {
        Modal.warning({
            title: '삭제',
            content: '정말 삭제 하시겠습니까?',
            okText: '삭제',
            onOk: async () => {
                messageApi.warning({
                    type: 'error',
                    content: '준비 중 입니다.',
                    key: 'msg',
                    duration: 1,
                });

                try {
                    const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}/mail/template/${templateId}`;
                    const response = await axios.delete(apiUrl);

                    messageApi.open({
                        type: 'success',
                        content: '처리가 완료되었습니다.',
                        key: 'msg',
                        duration: 1,
                        onClose: () => {
                            // @ts-ignore
                            queryClient.invalidateQueries(['mail-template']);
                            router.back();
                        },
                    });
                } catch (error: any) {
                    messageApi.open({
                        type: 'error',
                        content: error?.message || '처리 중 오류가 발생했습니다.',
                        key: 'msg',
                        duration: 1,
                    });
                    // throw를 유지하면 모달이 닫히지 않음(antd confirm 규칙)
                    return Promise.reject();
                }
            },
        });
    };

    return (
        <section className="mt-[34px] flex items-center justify-between gap-3 self-stretch">
            {contextHolder}
            <Button width="w-[140px]" fontWeight="bold" variant="default" onClick={onCancelRegister}>
                목록
            </Button>
            <div className="flex h-[44px] items-center justify-end gap-3">
                {dataFetchEnable && (
                    <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={onDeleteTemplate}>
                        삭제
                    </Button>
                )}

                <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onRegisterTemplate}>
                    {dataFetchEnable ? '수정' : '등록'}
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
