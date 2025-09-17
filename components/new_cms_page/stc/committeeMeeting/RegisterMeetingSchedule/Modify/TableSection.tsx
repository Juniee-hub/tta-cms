'use client';
import { useState } from 'react';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import ControlDatePicker from '@/components/new_cms/stc/input/ControlDatePicker';
import Textarea from '@/components/ui/new-cms/Textarea';
import { SingleFileInput } from '@/components/new_cms/stc/input/FileInput';

export default function TableSection() {
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };
    const [formData, setFormData] = useState({
        해당위원회: `운영위원회(CC)`,
        회의구분: `정기회의`,
        회의형태: `대면회의`,
        회의차수: `000`,
        회의시작일자: new Date(),
        회의종료일자: new Date(),
        회의시작시간: `HH:MM`,
        회의종료시간: `HH:MM`,
        회의장소: `미정`,
        회의내용: `000차 운영위원회`,
    });

    function handleChangeFormData(key: string, value: any) {
        setFormData((prev) => ({ ...prev, [key]: value }));
    }

    const ORG_DROPDOWN_ITEMS = [
        '표준총회(TA)',
        '운영위원회(CC)',
        '프로젝트조정위원회(PCG)',
        '전략계획위원회(SPC.)',
        'IPR 전문위원회(WGSPC3)',
        '작업방법 전문위원회(WGSPC5)',
        `정보통신용어표준화위원회\n(WORDSTD)`,
        '통신망 기술위원회(TC2)',
        '광전송 프로젝트그룹(PG201)',
        '전달망 트래픽 볼륨 예측(WG2017)',
        `스마트홈 프로젝트그룹(PG214)`,
        `통신설비 프로젝트그룹(PG216)`,
        `이더넷 프로젝트 그룹(PG218)`,
        `네트워크/서비스품질\n프로젝트그룹(PG221)`,
        `통신망응용 프로젝트그룹(PG224)`,
        `양자통신 프로젝트그룹(PG225)`,
        `ICT 융합 기술위원회(TC4)`,
        `공간정보 프로젝트 그룹(PG409)`,
        `지능형 로봇 프로젝트그룹(PG413)`,
        `지능형 디바이스\n프로젝트그룹(PG415)`,
        `지능형 반도체 프로젝트 그룹(PG417)`,
        `스마트헬스 프로젝트 그룹(PG419)`,
        `공공정보서비스 프로젝트그룹\n(PG423)`,
        `스마트 에너지/환경 프로젝트그룹\n(PG424)`,
        `가시광 융합통신 프로젝트그룹\n(PG425)`,
        `스마트 농축수산 프로젝트그룹\n(PG426)`,
        `스마트 수산양식 프레임워크\n(WG4261)`,
        `지능형 CCTV 프로젝트그룹(PG427)`,
        `드론시스템 프로젝트그룹(PG428)`,
    ];

    const CATE_DROPDOWN_ITEMS = ['정기회의', '임시회의', 'Workshop', '임시+Workshop', '정기+Workshop'];

    const TYPE_DROPDOWN_ITEMS = ['대면회의', '서면회의', '원격영상회의'];

    const table_data = [
        {
            title: { width: `w-[210px]`, title: `해당위원회` },
            content: (
                <Dropdown
                    label={labelHandler('선택', formData.해당위원회)}
                    items={ORG_DROPDOWN_ITEMS}
                    currentValue={formData.해당위원회}
                    onChangeValue={(value) => handleChangeFormData('해당위원회', value)}
                    className="max-w-[492px]"
                />
            ),
        },
        {
            title: { width: `w-[210px]`, title: `회의구분` },
            content: (
                <Dropdown
                    label={labelHandler('선택', formData.회의구분)}
                    items={CATE_DROPDOWN_ITEMS}
                    currentValue={formData.회의구분}
                    onChangeValue={(value) => handleChangeFormData('회의구분', value)}
                    className="max-w-[492px]"
                />
            ),
        },
        {
            title: { width: `w-[210px]`, title: `회의형태` },
            content: (
                <Dropdown
                    label={labelHandler('선택', formData.회의형태)}
                    items={TYPE_DROPDOWN_ITEMS}
                    currentValue={formData.회의형태}
                    onChangeValue={(value) => handleChangeFormData('회의형태', value)}
                    className="max-w-[492px]"
                />
            ),
        },
        {
            title: { width: `w-[210px]`, title: `회의차수` },
            content: <Input name="회의차수" className="w-[492px]" value={formData.회의차수} onChange={(e) => handleChangeFormData('회의차수', e.currentTarget.value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `회의시작일자` },
            content: <ControlDatePicker width="w-[492px]" height="h-[44px]" selected={formData.회의시작일자} onSelect={(value) => handleChangeFormData('회의시작일자', value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `회의종료일자` },
            content: <ControlDatePicker width="w-[492px]" height="h-[44px]" selected={formData.회의종료일자} onSelect={(value) => handleChangeFormData('회의종료일자', value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `회의시작시간` },
            content: <Input name="회의시작시간" className="w-[492px]" value={formData.회의시작시간} onChange={(e) => handleChangeFormData('회의시작시간', e.currentTarget.value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `회의종료시간` },
            content: <Input name="회의종료시간" className="w-[492px]" value={formData.회의종료시간} onChange={(e) => handleChangeFormData('회의종료시간', e.currentTarget.value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `회의장소` },
            content: <Input name="회의장소" className="w-[492px]" value={formData.회의장소} onChange={(e) => handleChangeFormData('회의장소', e.currentTarget.value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `회의내용` },
            content: <Textarea className="h-[110px] w-[492px]" name="회의내용" value={formData.회의내용} onChange={(e) => handleChangeFormData('회의내용', e.currentTarget.value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `파일첨부` },
            content: <SingleFileInput height="h-[44px]" />,
        },
    ];
    return <TitleLeftTable data={table_data} variant="gray" className="border-t-[1px] border-t-[#131416]" />;
}
