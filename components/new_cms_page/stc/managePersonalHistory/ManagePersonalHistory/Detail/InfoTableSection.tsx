'use client';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { TitleLeftTable, DataContent, RowContainer } from '@/components/new_cms/stc/table';
import Input from '@/components/ui/new-cms/Input';
import Checkbox from '@/components/new_cms/common/form/Checkbox';
import Label from '@/components/new_cms/common/form/Label';
import ManagePersonalHistoryModal from '@/components/new_cms/stc/modal/ManagePersonalHistoryModal';
import { useDaumPostcodePopup } from 'react-daum-postcode';

interface Props {
    personalHistoryDetail: any
}
export default function InfoTableSection({ personalHistoryDetail }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [korName, setKorName] = useState(personalHistoryDetail?.korName);
    const [engName, setEngName] = useState(personalHistoryDetail?.engName)
    const [businessParticipants, setBusinessParticipants] = useState(personalHistoryDetail?.comCode);
    const [isIn, setIsIn] = useState(personalHistoryDetail?.joinSection ?? '없음');
    const [notMemberCompany, setNotMemberCompany] = useState(personalHistoryDetail?.comName);
    const [team, setTeam] = useState(personalHistoryDetail?.dept);
    const [position, setPosition] = useState(personalHistoryDetail?.position);
    const [career, setCareer] = useState(personalHistoryDetail?.career);
    const [professionalField, setProfessionalField] = useState(personalHistoryDetail?.subjectPart);
    const [adressCode, setAdressCode] = useState(personalHistoryDetail?.zipcode);
    const [adress, setAdress] = useState(personalHistoryDetail?.address);
    const [email, setEmail] = useState(personalHistoryDetail?.email);
    const styles = { ctn: `flex flex-col gap-[10px] mt-[20px]`, text: `text-[17px] font-medium  text-[#1e2124]` };
    const user = `사용자ID : ${personalHistoryDetail?.userId ?? '-'}, PW : ${personalHistoryDetail?.userPw ?? '-'}`;
    const totalNum = 8;

    // 우편번호 검색
    const postCodeOpen = useDaumPostcodePopup();
    const handlePostCodeComplete = (data: any) => {
        let fullAddress = data.address;
        let extraAddress = '';

        if (data.addressType === 'R') {
            if (data.bname !== '') extraAddress += data.bname;
            if (data.buildingName !== '') extraAddress += extraAddress !== '' ? `, ${data.buildingName}` : data.buildingName;
            fullAddress += extraAddress !== '' ? ` (${extraAddress})` : '';
        }
        setAdressCode(data.zonecode);
        setAdress(fullAddress);
    };
    const onClickSearchAddressButton = () => postCodeOpen({ onComplete: handlePostCodeComplete });
    const onOpenModal = () => {
        setIsModalOpen(true);
    };

    const TABLE_DATA = [
        [
            {
                title: { width: `w-[210px]`, title: `성명` },
                content: (
                    <div className="flex h-full flex-col justify-start gap-[10px]">
                        <RowContainer className="flex items-center gap-[12px]">
                            <Label text="(한글)" width="w-[47px]" />
                            <Input name="성명-(한글)" value={korName} onChange={(e) => setKorName(e.currentTarget.value)} />
                        </RowContainer>
                        <RowContainer className="flex items-center gap-[12px]">
                            <Label text="(영문)" width="w-[47px]" />
                            <Input name="성명-(영문)" value={engName} onChange={(e) => setEngName(e.currentTarget.value)} />
                        </RowContainer>
                    </div>
                ),
            },
            {
                title: { width: `w-[210px]`, title: `업체` },
                content: (
                    <>
                        <RowContainer className="flex items-center gap-[12px]">
                            <Label text="사업참가자" width="w-[65px] min-w-[65px]" className="whitespace-nowrap" />
                            <Input name="사업참가자" value={businessParticipants} onChange={(e) => setBusinessParticipants(e.currentTarget.value)} />
                        </RowContainer>
                        <RowContainer className="flex items-center gap-[12px]">
                            <Label text="참가구분" width="w-[65px] min-w-[65px]" className="whitespace-nowrap" />
                            <Input name="참가구분" value={isIn} onChange={(e) => setIsIn(e.currentTarget.value)} />
                        </RowContainer>
                        <RowContainer className="flex items-center gap-[12px]" noBorder={true}>
                            <Label text="비회원사" width="w-[65px] min-w-[65px]" className="whitespace-nowrap" />
                            <Input name="비회원사" value={notMemberCompany} onChange={(e) => setNotMemberCompany(e.currentTarget.value)} />
                        </RowContainer>
                    </>
                ),
            },
        ],
        [
            {
                title: { width: `w-[210px]`, title: `부서` },
                content: <Input name="부서" value={team} onChange={(e) => setTeam(e.currentTarget.value)} />,
            },
            {
                title: { width: `w-[210px]`, title: `직책` },
                content: <Input name="직책" value={position} onChange={(e) => setPosition(e.currentTarget.value)} />,
            },
        ],
        [
            {
                title: { width: `w-[210px]`, title: `경력` },
                content: (
                    <div className="flex items-center gap-[5px]">
                        <Input name="경력" value={career} onChange={(e) => setCareer(e.currentTarget.value)} className="w-[80px]" />
                        <Label text="년" />
                    </div>
                ),
            },
            {
                title: { width: `w-[210px]`, title: `전문분야` },
                content: <Input name="전문분야" value={professionalField} onChange={(e) => setProfessionalField(e.currentTarget.value)} />,
            },
        ],
        {
            title: { width: `w-[210px]`, title: `주소` },
            content: (
                <>
                    <RowContainer className="flex items-center gap-[12px]">
                        <Label text="우편번호" width="w-[47px] whitespace-nowrap" />
                        <Input name="우편번호" value={adressCode} onChange={(e) => setAdressCode(e.currentTarget.value)} className="w-[363px]" readOnly />
                        <Button width="w-[86px]" fontWeight="bold" variant="navy" onClick={onClickSearchAddressButton}>
                            검색
                        </Button>
                    </RowContainer>
                    <RowContainer className="flex items-center gap-[12px]" noBorder={true}>
                        <Label text="주소" width="w-[47px]" />
                        <Input name="주소" value={adress} onChange={(e) => setAdress(e.currentTarget.value)} />
                    </RowContainer>
                </>
            ),
        },
        [
            {
                title: { width: `w-[210px]`, title: `내선번호` },
                content: <Input name="내선번호" />,
            },
            {
                title: { width: `w-[210px]`, title: `휴대폰` },
                content: (
                    <div className="flex items-center gap-2.5">
                        <Input name="휴대폰" className="w-[444px]" />
                        <Checkbox label="SMS 미수신" />
                    </div>
                ),
            },
        ],
        [
            {
                title: { width: `w-[210px]`, title: `이메일` },
                content: <Input name="이메일" value={email} onChange={(e) => setEmail(e.currentTarget.value)} />,
            },
            {
                title: { width: `w-[210px]`, title: `사용자구분` },
                content: <DataContent>위원</DataContent>,
            },
        ],
        {
            title: { width: `w-[210px]`, title: `업체변경이력저장일` },
            content: (
                <div className="flex items-center gap-[12px]">
                    <Input name="업체변경이력저장일" className="w-[425px]" />
                    <p className="text-[15px] font-normal  text-[#58616a]">
                        <sup className="align-super">*</sup> 업체 변경시만 입력
                    </p>
                </div>
            ),
        },
    ];

    return (
        <>
            <div className={cn(styles.ctn)}>
                <div className="flex w-full justify-between ">
                    <p className={cn(styles.text)}>{user}</p>
                    <div className="flex items-center gap-[12px]">
                        <p className={cn(styles.text)}>위원회 활동이력 : {totalNum}건</p>
                        <Button width="w-[148px]" fontWeight="bold" variant="navy" onClick={onOpenModal}>
                            위원회활동이력 관리
                        </Button>
                    </div>
                </div>
                <TitleLeftTable data={TABLE_DATA} variant="gray" className="border-t-[1px] border-t-[#1e2124]" />
            </div>
            {isModalOpen && <ManagePersonalHistoryModal onClose={setIsModalOpen} />}
        </>
    );
}
