'use client';

import Button from '@/components/ui/new-cms/Button';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';
import { useMemo, useState } from 'react';
import { Button as ButtonAnt, Modal } from 'antd';

interface Props {
    onClose: () => void;
    applySeq: number | null;
    messageApi: any;
}

const keyMappingData = {
    name: '위원명',
    affiliation: '소속',
    department: '부서',
    position: '직책',
    expertise: '전문분야',
    career: '경력',
    phone: '전화번호',
    email: '이메일',
    status: '처리상태',
};

const ALERT_MESSAGE = {
    create: '정말로 등록하시겠습니까?',
    delete: '정말로 삭제하시겠습니까?',
    cancel: '정말로 사용 중지 하시겠습니까?',
};

const CommitteeMemberManagementModalContent = ({ applySeq, onClose, messageApi }: Props) => {
    //NEW
    const [isModalOpen, setIsModalOpen] = useState(false);
    const queryClient = useQueryClient();

    const { data: apiData, isLoading } = useQuery({
        queryKey: ['ffg-applys', applySeq],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/member-applys/${applySeq}`;
            const response = await axios.get(apiUrl);

            return response.data;
        },
        enabled: !!applySeq,
        select: (response) => response.data,
    });

    const statusMapper = (status: string) => {
        let statusNm = '';
        switch (status) {
            case 'F1':
                statusNm = '대기';
                break;
            case 'F2':
                statusNm = '승인';
                break;
            case 'F3':
                statusNm = '반려';
                break;
            case 'F4':
                statusNm = '사용 중지';
                break;
            default:
        }
        return statusNm;
    };

    const mappedData = useMemo(() => {
        return {
            name: apiData?.korName || '',
            affiliation: apiData?.comKorName || '',
            department: apiData?.dept || '',
            position: apiData?.position || '',
            expertise: apiData?.subjectPart || '',
            career: apiData?.career || '',
            phone: apiData?.phone || '',
            email: apiData?.email || '',
            status: apiData ? statusMapper(apiData.status) : '',
        };
    }, [apiData]);

    const modalData = Object.entries({ ...mappedData }).map(([key, value]) => ({
        label: keyMappingData[key as keyof typeof keyMappingData],
        value: String(value),
    }));

    const handleCancel = async () => {
        try {
            messageApi.open({
                type: 'loading',
                content: '처리중입니다.',
                key: 'msg',
                duration: 0,
            });

            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/member-applys/ffg/disable`;
            const response = await axios.post(apiUrl, {
                applySeq: applySeq,
            });

            messageApi.open({
                type: 'success',
                content: '사용 중지 처리 완료',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    console.log('onClose 호출됨');
                    queryClient.invalidateQueries({ queryKey: ['ffg-applys'] });
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({
                type: 'error',
                content: '사용 중지 처리 중 오류가 발생했습니다.',
                key: 'msg',
                duration: 1,
            });
        }
        setIsModalOpen(false);
        onClose();
    };

    if (isLoading) return <LoadingDialog isLoading={true}></LoadingDialog>;

    return (
        <>
            <div className=" border-t border-[#052561]" />
            {modalData.map(({ label, value }) => (
                <div className="flex border-b border-[#CDD1D0] text-[15px] *:px-6 *:py-[10px]" key={label}>
                    <h3 className="w-[180px] bg-[#ECF2FE] font-semibold text-[#052561]">{label}</h3>
                    <p className="flex-[1_0_0] font-medium">{String(value)}</p>
                </div>
            ))}
            <div className="flex justify-center gap-[10px] pt-6">
                <Modal
                    title={'사용 중지 확인'}
                    open={isModalOpen}
                    onCancel={() => setIsModalOpen(false)}
                    footer={[
                        <ButtonAnt key={'cancel'} onClick={() => setIsModalOpen(false)}>
                            취소
                        </ButtonAnt>,
                        <ButtonAnt
                            key={'confirm'}
                            danger
                            type={'primary'}
                            onClick={() => {
                                handleCancel();
                            }}
                        >
                            사용 중지
                        </ButtonAnt>,
                    ]}
                >
                    <p>{ALERT_MESSAGE.cancel}</p>
                </Modal>
                {apiData.status === 'F2' && (
                    <Button width="w-[108px]" fontWeight="bold" variant="red" onClick={() => setIsModalOpen(true)}>
                        사용중지
                    </Button>
                )}
                <Button width="w-[108px]" fontWeight="bold" variant="navy" onClick={onClose}>
                    닫기
                </Button>
            </div>
        </>
    );
};

export default CommitteeMemberManagementModalContent;
