'use client';

import { useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import { RadioInput, SingleFileInput } from '@/components/new_cms/stc/input';
import { RowContainer, TitleLeftTable } from '@/components/new_cms/stc/table';
import { SectionTitle } from '@/components/new_cms/stc/text';
import { useDaumPostcodePopup } from 'react-daum-postcode';

export default function TableSection() {
    const DROPDOWN_ITEMS = ['소속업체명'];
    const [name, setName] = useState('홍길동');
    const [email, setEmail] = useState('email@email.com');
    const [orgName, setOrgName] = useState(``);
    const [postalCode, setPostalCode] = useState('');
    const [address, setAddress] = useState('');

    function onChangeDropdownLabel(label: string, value: string): string {
        return value === `` ? label : value;
    }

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
        setPostalCode(data.zonecode);
        setAddress(fullAddress);
    };
    const onSearchPostalCode = () => postCodeOpen({ onComplete: handlePostCodeComplete });
    const table_data = [
        {
            title: { width: 'w-[210px]', title: `위원종류`, className: `font-semibold`, isRedSub: true },
            content: (
                <RadioInput
                    name="위원종류"
                    options={[
                        { value: '특별위원', label: '특별위원' },
                        { value: '위촉의원', label: '위촉의원' },
                        { value: '당연직위원', label: '당연직위원' },
                    ]}
                    defaultValue="특별위원"
                />
            ),
        },
        {
            title: { width: 'w-[210px]', title: `성명`, className: `font-semibold`, isRedSub: true },
            content: <Input name="성명" className="max-w-[560px]" value={name} onChange={(e) => setName(e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[210px]', title: `E-mail`, className: `font-semibold`, isRedSub: true },
            content: <Input name="E-mail" className="max-w-[560px]" value={email} onChange={(e) => setEmail(e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[210px]', title: `소속업체명`, className: `font-semibold`, isRedSub: true },
            content: (
                <div>
                    <RowContainer className="gap-[10px] p-2.5">
                        <Dropdown
                            className="w-[464px max-w-[464px]"
                            items={DROPDOWN_ITEMS}
                            label={onChangeDropdownLabel('선택', orgName)}
                            currentValue={orgName}
                            onChangeValue={(value) => setOrgName(value)}
                        />
                        <Button width="w-[86px]" variant="navy" fontWeight="bold">
                            검색
                        </Button>
                    </RowContainer>
                    <RowContainer className="items-center gap-[10px] p-2.5" noBorder={true}>
                        <Input name="비회원사일 경우" className="max-w-[442px]" />
                        <p className="text-[15px] font-normal text-[#58616a]">※ 비회원사일 경우</p>
                    </RowContainer>
                </div>
            ),
            contentClassName: `p-0`,
        },
        [
            {
                title: { width: 'w-[210px]', title: `경력`, className: `font-semibold`, isRedSub: true },
                content: <Input name="경력" className="max-w-[560px]" />,
            },
            {
                title: { width: 'w-[210px]', title: `부서`, className: `font-semibold`, isRedSub: true },
                content: <Input name="부서" className="max-w-[560px]" />,
            },
        ],
        [
            {
                title: { width: 'w-[210px]', title: `직책`, className: `font-semibold`, isRedSub: true },
                content: <Input name="직책" className="max-w-[560px]" />,
            },
            {
                title: { width: 'w-[210px]', title: `전문분야`, className: `font-semibold`, isRedSub: true },
                content: <Input name="전문분야" className="max-w-[560px]" />,
            },
        ],
        {
            title: { width: 'w-[210px]', title: `핸드폰`, className: `font-semibold`, isRedSub: true },
            content: (
                <div className="flex items-center gap-2.5">
                    <Input name="핸드폰" className="max-w-[471px]" />
                    <p className="text-[15px] font-normal text-[#58616a]">(위원만 필수)</p>
                </div>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `우편번호`, className: `font-semibold`, isRedSub: true },
            content: (
                <div className="flex items-center gap-2.5">
                    <Input name="우편번호" className="max-w-[400px]" value={postalCode} onChange={(e) => setPostalCode(e.currentTarget.value)} readOnly />
                    <Button width="w-[148px]" variant="navy" fontWeight="bold" onClick={onSearchPostalCode}>
                        우편번호검색
                    </Button>
                </div>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `주소`, className: `font-semibold`, isRedSub: true },
            content: <Input name="주소" value={address} onChange={(e) => setAddress(e.currentTarget.value)} />,
        },
        {
            title: { width: 'w-[210px]', title: `위원회 활동 이력`, className: `font-semibold`, isRedSub: true },
            content: <Input name="위원회 활동 이력" />,
        },
        {
            title: { width: 'w-[210px]', title: `희망활동 위원회`, className: `font-semibold`, isRedSub: true },
            content: <Input name="희망활동 위원회" />,
        },
    ];
    const optional_table_data = [
        {
            title: { width: 'w-[210px]', title: `성명(영문)`, className: `font-semibold` },
            content: <Input name="성명(영문)" />,
        },
        {
            title: { width: 'w-[210px]', title: `전화번호`, className: `font-semibold` },
            content: <Input name="전화번호" />,
        },
        {
            title: { width: 'w-[210px]', title: `내선번호`, className: `font-semibold` },
            content: <Input name="내선번호" />,
        },
        {
            title: { width: 'w-[210px]', title: `의장 사진 파일첨부`, className: `font-semibold` },
            content: <SingleFileInput height="h-[44px]" />,
        },
    ];

    const caption = (
        <>
            신청하신 내역은 귀 사(현대자동차㈜ 남양연구소)의 연락 실무자(박승욱, 이메일 : <span className="text-[#256EF4]">email@email.com</span>, 전화 : 000-0000-0000)에게 전송되오며,{'\n'}
            연락 실무자의 추천을 통해 위원회에서 활동하실 수가 있습니다.
        </>
    );

    return (
        <div>
            <TitleLeftTable variant="gray" data={table_data} className="mb-[20px]" />
            <SectionTitle>선택항목</SectionTitle>
            <TitleLeftTable variant="gray" data={optional_table_data} />
            <p className="mt-2.5 whitespace-pre-wrap text-[15px] font-normal text-[#58616A]">{caption}</p>
        </div>
    );
}
