'use client';
import { cn } from '@/lib/utils';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { TitleLeftTable, DataContent } from '@/components/new_cms/stc/table';
import Input from '@/components/ui/new-cms/Input';
import { SingleFileInput } from '@/components/new_cms/stc/input';
import { SectionTitle } from '@/components/new_cms/stc/text';
import Textarea from '@/components/ui/new-cms/Textarea';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';

interface Props {
    ideaNo: string;
    choanNo: string;
    choanData?: any;
}

export default function SideTableSection({ ideaNo, choanNo, choanData }: Props) {
    const router = useRouter();
    const styles = { ctn: `w-full h-auto self-start bg-white p-5 rounded-[10px] shadow-lg` };
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        opinionItem: '', // 의견항목
        originText: '', // 원안
        objectText: '', // 대안
        reason: '', // 사유
        name: '', // 성명
        org: '', // 소속
        email: '', // 이메일
        phone: '', // 휴대전화
        companyName: '', // 회사명
        capName: '', // 대표자명
    });
    const [file, setFile] = useState<File | null>(null);

    // choanData가 변경되면 폼 데이터 초기화
    useEffect(() => {
        if (choanData) {
            setFormData((prev) => ({
                ...prev,
                name: choanData.userName || '',
                org: choanData.userDept || '',
                email: choanData.userEmail || '',
                phone: choanData.userTel || '',
            }));
        }
    }, [choanData]);

    const onChangeFormData = useCallback((key: string, value: string) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    }, []);

    const handleFileChange = useCallback((selectedFile: File) => {
        setFile(selectedFile);
    }, []);

    const TABLE_DATA = useMemo(() => [
        {
            title: { width: 'w-[200px]', title: `과제(초안)번호`, className: `font-semibold` },
            content: <DataContent>{choanData?.taskNo || choanData?.choanNo || ''}</DataContent>,
        },
        {
            title: { width: 'w-[200px]', title: `의견항목`, className: `font-semibold` },
            content: <Input key="opinionItem" name="의견항목" value={formData.opinionItem} onChange={(e) => onChangeFormData('opinionItem', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[200px]', title: `원안`, className: `font-semibold` },
            content: <Textarea key="originText" height="h-[80px]" name="원안" value={formData.originText} onChange={(e) => onChangeFormData('originText', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[200px]', title: `대안`, className: `font-semibold` },
            content: <Textarea key="objectText" height="h-[80px]" name="대안" value={formData.objectText} onChange={(e) => onChangeFormData('objectText', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[200px]', title: `사유`, className: `font-semibold` },
            content: <Textarea key="reason" height="h-[80px]" name="사유" value={formData.reason} onChange={(e) => onChangeFormData('reason', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[200px] shrink-0 min-w-[200px]', title: `관련문서첨부`, className: `font-semibold` },
            content: (
                <div key="fileInput">
                    <SingleFileInput height="h-[44px]" onFileChange={handleFileChange} />
                </div>
            ),
        },
        {
            title: { width: 'w-[200px]', title: `성명`, className: `font-semibold` },
            content: <Input key="name" name="성명" value={formData.name} onChange={(e) => onChangeFormData('name', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[200px]', title: `소속`, className: `font-semibold` },
            content: <Input key="org" name="소속" value={formData.org} onChange={(e) => onChangeFormData('org', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[200px]', title: `이메일`, className: `font-semibold` },
            content: <Input key="email" name="이메일" value={formData.email} onChange={(e) => onChangeFormData('email', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[200px]', title: `휴대전화`, className: `font-semibold` },
            content: <Input key="phone" name="휴대전화" value={formData.phone} onChange={(e) => onChangeFormData('phone', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[200px]', title: `회사명`, className: `font-semibold` },
            content: <Input key="companyName" name="회사명" value={formData.companyName} onChange={(e) => onChangeFormData('companyName', e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[200px]', title: `대표자명`, className: `font-semibold` },
            content: <Input key="capName" name="대표자명" value={formData.capName} onChange={(e) => onChangeFormData('capName', e.currentTarget.value)} />,
        },
    ], [formData, choanData, handleFileChange]);

    const BottomSection = () => {
        const onClickBackButton = () => {
            router.back();
        };
        const onClickSaveButton = async () => {
            if (!window.confirm('저장 하시겠습니까?')) {
                return;
            }

            if (!ideaNo || !choanNo) {
                alert('필수 정보가 없습니다.');
                return;
            }

            setIsSubmitting(true);
            try {
                const formDataToSend = new FormData();

                // regCollectFeedbackIdeaWrite 객체 생성 (스웨거 스펙에 맞춰 필드명 수정)
                const regCollectFeedbackIdeaWrite = {
                    ideaNo,
                    choanNo,
                    CompanyName: formData.companyName, // 대문자 C
                    capName: formData.capName,
                    subject: formData.opinionItem,
                    originText: formData.originText,
                    objectText: formData.objectText,
                    reason: formData.reason,
                    fileName: file?.name || '',
                    iName: formData.name,
                    iPecode: '',
                    userName: formData.name,
                    userDept: formData.org,
                    userEmail: formData.email,
                    userTel: formData.phone,
                    ipecode: '',
                    iname: formData.name,
                };

                // FormData에 객체 추가 (JSON 문자열로 Blob에 담아서 전송)
                formDataToSend.append('regCollectFeedbackIdeaWrite', new Blob([JSON.stringify(regCollectFeedbackIdeaWrite)], { type: 'application/json' }));

                // 파일 추가 (스웨거에서 file은 배열이므로 배열로 전송)
                // 파일이 없어도 빈 배열로 전송 (서버가 기다리지 않도록)
                if (file) {
                    formDataToSend.append('file', file);
                } else {
                    // 빈 파일을 보내지 않음 (스웨거에서 선택적일 수 있음)
                }

                const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/collect-feedback/dtl/idea-write/insert`;

                // 타임아웃 설정 추가 및 FormData 전송
                const response = await axios.post(apiUrl, formDataToSend, {
                    timeout: 120000, // 120초 타임아웃 (파일 업로드 고려)
                    onUploadProgress: (progressEvent) => {
                        if (progressEvent.total) {
                            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                            console.log(`업로드 진행률: ${percentCompleted}%`);
                        }
                    },
                });

                if (response.data) {
                    alert('저장되었습니다.');
                    router.back();
                } else {
                    alert('저장에 실패했습니다.');
                }
            } catch (error: any) {
                console.error('저장 실패:', error);
                alert(error.response?.data?.message || '저장 중 오류가 발생했습니다.');
            } finally {
                setIsSubmitting(false);
            }
        };

        const styles = { ctn: `flex justify-center items-center gap-2.5 mt-[34px]` };
        return (
            <div className={cn(styles.ctn)}>
                <Button width="w-[108px]" fontWeight="bold" variant="default" onClick={onClickBackButton} disabled={isSubmitting}>
                    이전
                </Button>

                <Button width="w-[108px]" fontWeight="bold" variant="navy" onClick={onClickSaveButton} disabled={isSubmitting}>
                    {isSubmitting ? '저장 중...' : '저장'}
                </Button>
            </div>
        );
    };

    return (
        <div className={styles.ctn}>
            <SectionTitle>표준초안에 관한 의견서(개인 회사대표)</SectionTitle>
            <TitleLeftTable data={TABLE_DATA} variant="gray" className="h-auto" />
            <BottomSection />
        </div>
    );
}
