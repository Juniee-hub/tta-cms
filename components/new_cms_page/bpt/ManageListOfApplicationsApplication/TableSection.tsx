'use client';

import LoadingDialog from '@/components/common/form/Loading';
import Modal from '@/components/new_cms/bpt/modal';
import EmailModal from '@/components/new_cms/bpt/modal/EmailModal';
import PrintModal from '@/components/new_cms/bpt/modal/PrintModal';
import TableTitle from '@/components/new_cms/bpt/table/tableA/TableTitle';
import Content from '@/components/new_cms/bpt/table/tableC/Content';
import Label from '@/components/new_cms/bpt/table/tableC/Label';
import PriceContent from '@/components/new_cms/bpt/table/tableC/PriceContent';
import TitleCell from '@/components/new_cms/bpt/table/tableC/TitleCell';
import TitleCellD from '@/components/new_cms/bpt/table/tableD/TitleCellD';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Checkbox from '@/components/new_cms/common/form/Checkbox';
import FileDownload from '@/components/new_cms/common/form/FileDownload';
import GrayLabel from '@/components/new_cms/common/form/GrayLabel';
import Input from '@/components/new_cms/common/form/Input';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Modal as ModalAntd } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';

export default function ParticipantForm() {
    const router = useRouter();
    const printRef = useRef<HTMLDivElement>(null);
    const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [businessStatusClassification, setBusinessStatusClassification] = useState('선택');
    const usePath = usePathname();
    const participantId = usePath?.split('/').slice(-1)[0];
    const queryClient = useQueryClient();
    const [messageApi, contextHolder] = message.useMessage();
    const [attachFile, setAttachFile] = useState();

    const dataFetchEnable = !!participantId && !isNaN(Number(participantId));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['participation', 'detail', participantId],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BPT_API_URL}/participant-form/${participantId}`);
            return data.result;
        },
        enabled: dataFetchEnable,
    });

    useEffect(() => {
        if (rawData?.bizLicUrl) {
            makeFileToBlob(rawData.bizLicUrl);
        }
    }, [rawData]);

    const makeFileToBlob = async (url: string) => {
        const apiUrl = `${process.env.NEXT_PUBLIC_BPT_API_URL}${url}`.replace('/api-admin/v1', '');
        const response = await axios.get(apiUrl, {
            responseType: 'blob',
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true,
        });
        // @ts-ignore
        setAttachFile(response);
    };

    const onMoveList = () => {
        router.push('/bpt/manage/list-of-applications');
    };

    const onOpenRejectModal = () => {
        setIsRejectModalOpen(true);
    };

    const onPrintApplication = () => {
        setIsPrintModalOpen(true);
        //TODO: 프린트 이벤트 추가
    };

    const onRejectApplication = () => {
        ModalAntd.confirm({
            title: '알림',
            content: '반려 하시겠습니까?',
            onOk: () => {
                onOpenRejectModal();
            },
            okText: '반려',
            cancelText: '취소',
        });
    };

    const handleReject = async () => {
        try {
            await axios.post(`${process.env.NEXT_PUBLIC_BPT_API_URL}/participant-form/${participantId}/reject`);
            messageApi.open({
                type: 'success',
                content: '처리가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    //@ts-ignore
                    queryClient.invalidateQueries(['participant-form']);
                    router.back();
                },
            });
        } catch (error) {
            messageApi.open({ type: 'error', content: '다운로드 중 오류가 발생했습니다.', key: 'msg' });
        }
    };

    const onApprovalApplication = () => {
        ModalAntd.confirm({
            title: '알림',
            content: '승인 하시겠습니까?',
            onOk: async () => {
                messageApi.open({ type: 'loading', content: '처리 중입니다...', duration: 0, key: 'msg' });

                try {
                    await axios.post(`${process.env.NEXT_PUBLIC_BPT_API_URL}/participant-form/${participantId}/approve`);
                    messageApi.open({
                        type: 'success',
                        content: '처리가 완료되었습니다.',
                        key: 'msg',
                        duration: 1,
                        onClose: () => {
                            //@ts-ignore
                            queryClient.invalidateQueries(['participant-form']);
                            router.back();
                        },
                    });
                } catch (error) {
                    messageApi.open({ type: 'error', content: '다운로드 중 오류가 발생했습니다.', key: 'msg' });
                }
            },
            okText: '승인',
            cancelText: '취소',
        });
    };

    const onDeleteApplication = () => {
        ModalAntd.confirm({
            title: '알림',
            content: '삭제 하시겠습니까?',
            onOk: async () => {
                messageApi.open({ type: 'loading', content: '처리 중입니다...', duration: 0, key: 'msg' });

                try {
                    await axios.post(`${process.env.NEXT_PUBLIC_BPT_API_URL}/participant-form/${participantId}/remove`);
                    messageApi.open({
                        type: 'success',
                        content: '처리가 완료되었습니다.',
                        key: 'msg',
                        duration: 1,
                        onClose: () => {
                            //@ts-ignore
                            queryClient.invalidateQueries(['participant-form']);
                            router.back();
                        },
                    });
                } catch (error) {
                    messageApi.open({ type: 'error', content: '다운로드 중 오류가 발생했습니다.', key: 'msg' });
                }
            },
            okText: '삭제',
            cancelText: '취소',
        });
    };

    //TODO: 드롭 다운 리스트 및 명칭 확인 필요
    const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['선택', '옵션1', '옵션2'];

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '선택' ? currentValue : label}`;
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <>
            {contextHolder}
            <TableTitle title="사업참가자신청서" />
            <div className="border-t border-[#1e2124]">
                {/* 회사 정보 섹션 */}
                <div className="grid grid-cols-[210px_580px_1fr] border-b">
                    <TitleCell title="회사(단체명)" />
                    <div className="flex grow flex-col justify-center gap-2.5 border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                        <div className="flex items-center gap-2.5 self-stretch border-b border-[#e6e8ea] pb-2.5">
                            <div className="flex h-[44px] items-center gap-2.5">
                                <Label text="한글" />
                                <Content text={rawData.korName} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2.5 self-stretch">
                            <div className="flex h-[44px] items-center gap-2.5">
                                <Label text="영문" />
                                <Content text={rawData.engName} />
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="grid grid-cols-[210px_1fr]">
                            <TitleCell title="사업자 번호" />
                            <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                <Content text={rawData.companyNo} />
                            </div>
                        </div>
                        <div className="grid grid-cols-[210px_1fr]">
                            <TitleCell title="법인번호" />
                            <div className="flex h-16 grow items-center bg-white px-6 py-2.5">
                                <Content text="000-00-0000" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 주소 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="주소" />
                    <div className="flex grow flex-col justify-center border-[#cdd1d0] bg-white px-6 py-2.5">
                        <div className="flex items-center gap-2.5 self-stretch border-b border-[#e6e8ea] pb-2.5">
                            <div className="flex h-[44px] items-center gap-2.5">
                                <Label text="우편번호" />
                                <Content text={rawData.zipCode} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2.5 self-stretch border-b border-[#e6e8ea] pb-2.5">
                            <div className="flex h-[44px] items-center gap-2.5">
                                <Label text="한글" />
                                <Content text={rawData.addrKor} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2.5 self-stretch pb-2.5">
                            <div className="flex h-[44px] items-center gap-2.5">
                                <Label text="영문" />
                                <Content text={rawData.addrEng} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 연락처 섹션 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="전화번호" />
                    <div className="flex h-16 grow items-center border-[#cdd1d0] bg-white px-6 py-2.5">
                        <Content text={rawData.telNo} />
                    </div>
                    <TitleCell title="홈페이지" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text={rawData.homepage} />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="대표자명" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text={rawData.repName} />
                    </div>
                    <TitleCell title="직위" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text={rawData.repPosition} />
                    </div>
                </div>

                {/* 등록 및 비용 섹션 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="설립년월일" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text={rawData.establishedDate} />
                    </div>
                    <TitleCell title="자본금" />
                    <div className="flex h-16 grow items-center justify-end  bg-white px-6 py-2.5">
                        <PriceContent price={rawData.capital.toLocaleString()} unit=" 백만원" />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="연간매출액(전전년도)" />
                    <div className="flex h-16 grow items-center justify-end  bg-white px-6 py-2.5">
                        <PriceContent price={rawData.salesPrev.toLocaleString()} unit=" 백만원" />
                    </div>
                    <TitleCell title="예산액(금년도)" />
                    <div className="flex h-16 grow items-center justify-end  bg-white px-6 py-2.5">
                        <PriceContent price={rawData.budgetCur.toLocaleString()} unit=" 백만원" />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="종업원수" />
                    <div className="flex h-16 grow items-center justify-end  bg-white px-6 py-2.5">
                        <PriceContent price={rawData.empCount.toLocaleString()} unit=" 명" />
                    </div>
                </div>

                {/* 체크박스 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title={`가입동기\n(표준화 활동계획)`} />
                    <div className="flex grow flex-col justify-center gap-6 border-solid border-[#cdd1d0] bg-white px-2.5 py-5">
                        <div className="flex items-center gap-9">
                            <Checkbox disabled={true} label="표준화자문/구현지원/멘토링" isChecked={rawData.joinMotivations.find((i) => i === '표준화자문/구현지원/멘토링')} />
                            <Checkbox disabled={true} label="정부사업 프로젝트" isChecked={rawData.joinMotivations.find((i) => i === '정부사업 프로젝트')} />
                            <Checkbox disabled={true} label="위원회이슈 수동참여" isChecked={rawData.joinMotivations.find((i) => i === '위원회이슈 수동참여')} />
                        </div>

                        <div className="flex items-center gap-9">
                            <Checkbox disabled={true} label="당사 개발 표준제안(에디터)/포럼표준" isChecked={rawData.joinMotivations.find((i) => i === '당사 개발 표준제안(에디터)/포럼표준')} />
                            <Checkbox disabled={true} label="3GPP/oneM2M 참여" isChecked={rawData.joinMotivations.find((i) => i === '3GPP/oneM2M 참여')} />
                            <Checkbox disabled={true} label="시험인증 혜택" isChecked={rawData.joinMotivations.find((i) => i === '시험인증 혜택')} />
                        </div>

                        <div className="flex items-center gap-9">
                            <Checkbox disabled={true} label="지인 소개" isChecked={rawData.joinMotivations.find((i) => i === '지인 소개')} />
                            <Checkbox disabled={true} label="표준화 동향 파악" isChecked={rawData.joinMotivations.find((i) => i === '표준화 동향 파악')} />
                            <Checkbox disabled={true} label="특허 관련" isChecked={rawData.joinMotivations.find((i) => i === '특허 관련')} />
                            <Checkbox disabled={true} label="의장단 역할/포럼 사무국 간사역할 수행" isChecked={rawData.joinMotivations.find((i) => i === '의장단 역할/포럼 사무국 간사역할 수행')} />
                        </div>

                        <div className="flex items-center gap-3">
                            <Checkbox disabled={true} label="기타" isChecked={rawData.joinMotivations.find((i) => i === '기타')} />
                            {rawData.joinMotivationDetail && <span>{rawData.joinMotivationDetail}</span>}
                        </div>
                    </div>
                </div>

                {/* 주요사업 섹션 */}
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="주종사업" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text={rawData.mainBusiness} />
                    </div>
                    <TitleCell title="관심PG 및 관심분야" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text={rawData.interestField} />
                    </div>
                </div>
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="사업참가구분" />
                    <div className="flex h-16 grow items-center  bg-white px-6 py-2.5">
                        <Content text={rawData.participationType} />
                    </div>
                </div>
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCell title="국제협력프로그램" />
                    <div className="flex items-center gap-4 p-4">
                        <Checkbox disabled={true} label="미참가" isChecked={rawData.intlCoopProgram === '미참가'} />
                        <Checkbox disabled={true} label="oneM2M" isChecked={rawData.intlCoopProgram === 'oneM2M'} />
                        <Checkbox disabled={true} label="3GPP" isChecked={rawData.intlCoopProgram === '3GPP'} />
                    </div>
                </div>

                {/* 정보통신표준화위원 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="정보통신표준화위원 위원" />
                    <div className="p-4">
                        <div>
                            <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="성명" />
                                    <Content text={rawData.committeeMemberName} />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="부서" />
                                    <Content text={rawData.committeeMemberDept} />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="직위" />
                                    <Content text={rawData.committeeMemberPosition} />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="전화번호" />
                                    <Content text={rawData.committeeMemberTel} />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="E-mail" />
                                    <Content text={rawData.committeeMemberEmail} />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="FAX" />
                                    <Content text="txt" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="연락실무자" />
                    <div className="p-4">
                        <div>
                            <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="성명" />
                                    <Content text={rawData.contactName} />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="부서" />
                                    <Content text={rawData.contactDept} />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="직위" />
                                    <Content text={rawData.contactPosition} />
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="전화번호" />
                                    <Content text={rawData.contactTel} />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="E-mail" />
                                    <Content text={rawData.contactEmail} />
                                </div>
                                <div className="flex grow items-center gap-2.5">
                                    <GrayLabel text="FAX" />
                                    <Content text="txt" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* TTA 내부담당자 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="TTA 내부추천자" />
                    <div className="p-4">
                        <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px]">
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="성명" />
                                <Content text={rawData.recommenderName} />
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="부서" />
                                <Content text={rawData.recommenderDept} />
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="직위" />
                                <Content text={rawData.recommenderPosition} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 세금계산서 발행정보 섹션 */}
                <div className="grid grid-cols-[210px_1fr] border-b">
                    <TitleCell title="세금계산서 발행정보" />
                    <div className="p-4">
                        <div className="mb-2.5 grid grid-cols-[1fr_1fr_1fr] gap-[24px] border-b border-[#cdd1d0] pb-2.5">
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="업종" />
                                <Content text="txt" />
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="업태" />
                                <Content text="txt" />
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="성명" />
                                <Content text={rawData.taxManagerName} />
                            </div>
                        </div>
                        <div className="grid grid-cols-[1fr_1fr_1fr] gap-[24px] ">
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="사업자등록증" width="w-[126px]" />

                                {attachFile && (
                                    //@ts-ignore
                                    <FileDownload name="첨부파일.jpg" file={new File([attachFile.data], rawData.bizLicName, { type: attachFile.headers['content-type'] })} />
                                )}
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="전화번호" />
                                <Content text={rawData.taxManagerTel} />
                            </div>
                            <div className="flex grow items-center gap-2.5">
                                <GrayLabel text="E-mail" />
                                <Content text="txt" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <TableTitle title="업체 배정 부담금" />
            <div className="border-t border-[#1e2124]">
                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCellD title="업체 축약명" />
                    <div className="p-2.5">
                        <Input placeholder="010-1111-1111" value="010-1111-1111" className="h-[44px]" />
                    </div>
                    <TitleCellD title="업태구분" />
                    <div className="grid h-[64px] grid-cols-[1fr] p-2.5">
                        <Dropdown
                            label={labelHandler('선택', businessStatusClassification)}
                            items={COUNT_DROPDOWN_ITEMS_CONDITION_1}
                            currentValue={businessStatusClassification}
                            onChangeValue={(val) => setBusinessStatusClassification(val)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCellD title="분담금액" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="flex-1" />
                        <span className="ml-2">천원</span>
                    </div>
                    <TitleCellD title="출연금액" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="flex-1" />
                        <span className="ml-2">천원</span>
                    </div>
                </div>

                <div className="grid grid-cols-[210px_1fr_210px_1fr] border-b">
                    <TitleCellD title="납입액" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="flex-1" />
                        <span className="ml-2">천원</span>
                    </div>
                    <TitleCellD title="구좌수" />
                    <div className="flex items-center p-2.5">
                        <Input placeholder="0,000" className="flex-1" />
                        <span className="ml-2">구좌</span>
                    </div>
                </div>
            </div>
            <section className="mt-[34px] flex items-center justify-between self-stretch">
                <Button width="w-[140px]" fontWeight="bold" variant="default" onClick={onMoveList}>
                    목록
                </Button>
                <div className="flex items-center gap-3">
                    <Button width="w-[140px]" fontWeight="bold" variant="default" onClick={onPrintApplication}>
                        인쇄
                    </Button>
                    <Button width="w-[140px]" fontWeight="bold" variant="blue" onClick={onRejectApplication}>
                        반려
                    </Button>
                    <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={onDeleteApplication}>
                        삭제
                    </Button>
                    <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onApprovalApplication}>
                        승인
                    </Button>
                </div>
            </section>
            {isPrintModalOpen && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setIsPrintModalOpen(false);
                    }}
                    title={'사업참가신청서'}
                >
                    <PrintModal
                        rawData={rawData}
                        onClose={() => {
                            setIsPrintModalOpen(false);
                        }}
                    />
                </Modal>
            )}
            {isRejectModalOpen && (
                <Modal
                    width="w-[1268px]"
                    onClose={() => {
                        setIsRejectModalOpen(false);
                    }}
                    title={'메일발송'}
                >
                    <EmailModal
                        onGoBack={async () => {
                            setIsRejectModalOpen(false);
                        }}
                        handleReject={handleReject}
                    />
                </Modal>
            )}
        </>
    );
}
