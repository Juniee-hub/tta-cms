'use client';

import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { ISO } from '@/constants/routes';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { updateAffiliationChangeRequest, AffiliationChangeRequestDetail } from '../api';
import { useQueryClient } from '@tanstack/react-query';
import { AffiliationChangeRequestFormValues } from './types';

interface Props {
    status: string;
    data: AffiliationChangeRequestDetail | null | undefined;
    formValues: AffiliationChangeRequestFormValues;
}

// 상태 코드를 텍스트로 변환
const getStatusText = (status: string) => {
    const statusMap: { [key: string]: string } = {
        '0': '승인대기',
        '1': '승인',
        '2': '미승인',
        '3': '반려',
        '4': '탈퇴',
        '5': '정지',
    };
    return statusMap[status] || status;
};

const BottomSection = ({ status, data, formValues }: Props) => {
    const statusText = getStatusText(status);
    const isEditable = statusText === '승인대기' || statusText === '미승인';
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const params = useParams();
    const searchParams = useSearchParams();
    const userId = ((params?.id as string) || searchParams?.get('userId') || '') as string;
    const queryClient = useQueryClient();

    const onRedirect = () => {
        router.push(ISO.AFFILIATION_CHANGE_REQUEST);
    };

    const buildEmailValue = () => {
        const emailFront = formValues.emailFront.trim();
        const emailDomain = (formValues.emailDomain === '직접입력' ? formValues.emailBack : formValues.emailDomain).trim();

        if (!emailFront || !emailDomain) {
            return '';
        }

        return `${emailFront}@${emailDomain}`;
    };

    const contactValue = formValues.afterContact.trim();

    // 승인 처리
    const handleApprove = async () => {
        if (!window.confirm('승인하시겠습니까?')) {
            return;
        }

        if (!data) {
            alert('데이터를 불러오는 중입니다.');
            return;
        }

        if (!contactValue) {
            alert('연락처를 입력해주세요.');
            return;
        }

        const repEmail = buildEmailValue();
        if (!repEmail) {
            alert('이메일을 올바르게 입력해주세요.');
            return;
        }

        setIsLoading(true);
        try {
            const response = await updateAffiliationChangeRequest({
                userId: userId,
                contact: contactValue,
                repEmail,
                status: '1', // 승인
            });

            if (response.status === 200) {
                alert(response.result.resultMsg || '승인이 완료되었습니다.');
                // 캐시 무효화 및 목록으로 이동
                queryClient.invalidateQueries({ queryKey: ['AffiliationChangeRequestList'] });
                queryClient.invalidateQueries({ queryKey: ['AffiliationChangeRequestDetail', userId] });
                onRedirect();
            } else {
                alert(response.result.resultMsg || '승인 처리 중 오류가 발생했습니다.');
            }
        } catch (error) {
            console.error('승인 처리 오류:', error);
            alert('승인 처리 중 오류가 발생했습니다.');
        } finally {
            setIsLoading(false);
        }
    };

    // 반려 처리
    const handleReject = async (rejectReason: string) => {
        if (!rejectReason.trim()) {
            alert('반려사유를 입력해주세요.');
            return;
        }

        if (!data) {
            alert('데이터를 불러오는 중입니다.');
            return;
        }

        if (!contactValue) {
            alert('연락처를 입력해주세요.');
            return;
        }

        const repEmail = buildEmailValue();
        if (!repEmail) {
            alert('이메일을 올바르게 입력해주세요.');
            return;
        }

        setIsLoading(true);
        try {
            const response = await updateAffiliationChangeRequest({
                userId: userId,
                contact: contactValue,
                repEmail,
                status: '3', // 반려
                rejectReason: rejectReason,
            });

            if (response.status === 200) {
                alert(response.result.resultMsg || '반려 처리가 완료되었습니다.');
                setIsRejectModalOpen(false);
                // 캐시 무효화 및 목록으로 이동
                queryClient.invalidateQueries({ queryKey: ['AffiliationChangeRequestList'] });
                queryClient.invalidateQueries({ queryKey: ['AffiliationChangeRequestDetail', userId] });
                onRedirect();
            } else {
                alert(response.result.resultMsg || '반려 처리 중 오류가 발생했습니다.');
            }
        } catch (error) {
            console.error('반려 처리 오류:', error);
            alert('반려 처리 중 오류가 발생했습니다.');
        } finally {
            setIsLoading(false);
        }
    };

    const renderButtons = () => {
        if (isEditable) {
            return (
                <div className="flex gap-3">
                    <Button width="w-[120px]" fontWeight="bold" onClick={() => setIsRejectModalOpen(true)} disabled={isLoading}>
                        반려
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleApprove} disabled={isLoading}>
                        {isLoading ? '처리중...' : '승인'}
                    </Button>
                </div>
            );
        }
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.AFFILIATION_CHANGE_REQUEST}>
                    목록
                </LinkButton>
            </div>
            {renderButtons()}
            <ReasonInputModal isOpen={isRejectModalOpen} onClose={() => setIsRejectModalOpen(false)} onSave={handleReject} />
        </section>
    );
};

export default BottomSection;
