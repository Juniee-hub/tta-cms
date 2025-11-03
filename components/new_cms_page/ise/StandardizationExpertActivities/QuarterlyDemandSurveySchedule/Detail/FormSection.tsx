'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Button from '@/components/ui/new-cms/Button';
import { STANDARDIZATION_EXPERT_ACTIVITIES } from '@/lib/data/ise/dropdown';
import { useInsertDemandSurveyScheduleMng, useUpdateDemandSurveyScheduleMng } from '../../hooks/useAdditionalActivitiesQueries';
import { useToast } from '@/hooks/use-toast';
import { ISE } from '@/constants/routes';
import type { DemandSurveyScheduleMngDetail } from '../../api/additionalActivities';

interface Props {
    detailData?: DemandSurveyScheduleMngDetail;
    isCreatePage: boolean;
    dmdReshSsnSeq?: string;
}

const DATE_HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const DATE_MINUTE_OPTIONS = ['00', '10', '20', '30', '40', '50'];

// 상태 코드 매핑 (한글 -> 코드)
const STATUS_MAP: Record<string, string> = {
    '진행전': '01',
    '수요조사이메일발송': '02',
    '진행중': '03',
    '접수시작': '04',
    '접수완료': '05',
    '평가시작': '06',
    '평가완료': '07',
    '선정시작': '08',
    '선정마감': '09',
    '결과메일발송': '10',
};

// 역 매핑 (코드 -> 한글)
const REVERSE_STATUS_MAP: Record<string, string> = {
    '01': '진행전',
    '02': '수요조사이메일발송',
    '03': '진행중',
    '04': '접수시작',
    '05': '접수완료',
    '06': '평가시작',
    '07': '평가완료',
    '08': '선정시작',
    '09': '선정마감',
    '10': '결과메일발송',
};

const FormSection = ({ detailData, isCreatePage, dmdReshSsnSeq }: Props) => {
    const [surveyName, setSurveyName] = useState('');
    const [startDate, setStartDate] = useState<Date | undefined>();
    const [endDate, setEndDate] = useState<Date | undefined>();
    const [statusDropdown, setStatusDropdown] = useState('선택');
    
    const { toast } = useToast();
    const router = useRouter();
    
    // 삽입/수정 Mutation
    const insertMutation = useInsertDemandSurveyScheduleMng();
    const updateMutation = useUpdateDemandSurveyScheduleMng();

    // 로그인한 사용자 ID 가져오기
    const getUserId = () => {
        if (typeof window !== 'undefined') {
            const userStr = localStorage.getItem('user');
            if (userStr) {
                try {
                    const user = JSON.parse(userStr);
                    return user.username || 'admin';
                } catch (e) {
                    return 'admin';
                }
            }
        }
        return 'admin';
    };

    // 디버깅용 로그
    console.log('🔍 FormSection - isCreatePage:', isCreatePage, 'dmdReshSsnSeq:', dmdReshSsnSeq);

    // 조회된 데이터로 폼 초기화 (수정 모드)
    useEffect(() => {
        if (detailData && !isCreatePage) {
            setSurveyName(detailData.dmdReshNm || '');
            setStartDate(detailData.perdDd1 ? new Date(detailData.perdDd1) : undefined);
            setEndDate(detailData.perdDd2 ? new Date(detailData.perdDd2) : undefined);
            setStatusDropdown(REVERSE_STATUS_MAP[detailData.stu] || '선택');
        }
    }, [detailData, isCreatePage]);

    // Date 객체를 "YYYY-MM-DD" 형식으로 변환
    const formatDateToAPI = (date?: Date): string => {
        if (!date) return '';
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!surveyName.trim()) {
            toast({
                title: '오류',
                description: '수요 조사명을 입력해주세요.',
                variant: 'destructive',
            });
            return;
        }

        if (!startDate || !endDate) {
            toast({
                title: '오류',
                description: '수요 조사 기간을 입력해주세요.',
                variant: 'destructive',
            });
            return;
        }

        const statusCode = STATUS_MAP[statusDropdown] || '01';

        const isConfirmed = window.confirm(isCreatePage ? '등록하시겠습니까?' : '수정하시겠습니까?');
        if (!isConfirmed) return;

        try {
            if (isCreatePage) {
                // 신규 등록
                const result = await insertMutation.mutateAsync({
                    dmdReshNm: surveyName,
                    perdDd1: formatDateToAPI(startDate),
                    perdDd2: formatDateToAPI(endDate),
                    stu: statusCode,
                });

                toast({
                    title: '성공',
                    description: result.resultMsg,
                    variant: 'default',
                });

                router.push(ISE.STANDARDIZATION_EXPERT_ACTIVITIES.QUARTERLY_DEMAND_SURVEY_SCHEDULE);
            } else {
                // 수정
                if (!dmdReshSsnSeq) {
                    toast({
                        title: '오류',
                        description: '수정할 항목을 찾을 수 없습니다.',
                        variant: 'destructive',
                    });
                    return;
                }

                const result = await updateMutation.mutateAsync({
                    perdDd1: formatDateToAPI(startDate),
                    perdDd2: formatDateToAPI(endDate),
                    stu: statusCode,
                    dmdReshSsnSeq: dmdReshSsnSeq,
                    userId: getUserId(),
                });

                toast({
                    title: '성공',
                    description: result.resultMsg,
                    variant: 'default',
                });
            }
        } catch (error) {
            console.error('저장 실패:', error);
        }
    };

    return (
        <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <FormField label="수요 조사명" isRequired>
                    <Input 
                        name="name" 
                        placeholder="수요 조사명 입력란입니다." 
                        className="w-[654px]" 
                        value={surveyName}
                        onChange={(e) => setSurveyName(e.target.value)}
                    />
                </FormField>
                <FormField label="수요 조사 기간">
                    <div className="flex items-center gap-3">
                        <InputCalendar 
                            name="startDate" 
                            width="w-[245px]" 
                            value={startDate?.toISOString()}
                            onChange={(date) => setStartDate(date)}
                        />
                        ~
                        <InputCalendar 
                            name="endDate" 
                            width="w-[245px]" 
                            value={endDate?.toISOString()}
                            onChange={(date) => setEndDate(date)}
                        />
                    </div>
                </FormField>
                <FormField label="처리상태">
                    <Dropdown
                        label={statusDropdown}
                        items={STANDARDIZATION_EXPERT_ACTIVITIES.QUARTERLY_DEMAND_SURVEY_SCHEDULE.STATE}
                        currentValue={statusDropdown}
                        width="w-[654px]"
                        onChangeValue={(value) => setStatusDropdown(value)}
                    />
                </FormField>
            </section>
            <section className="flex justify-end gap-3">
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    type="submit"
                    disabled={insertMutation.isPending || updateMutation.isPending}
                >
                    {insertMutation.isPending || updateMutation.isPending ? '저장 중...' : '저장'}
                </Button>
            </section>
        </form>
    );
};

export default FormSection;
