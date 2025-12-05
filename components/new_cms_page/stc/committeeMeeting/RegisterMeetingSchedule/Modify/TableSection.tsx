'use client';
import { useState } from 'react';
import { TitleLeftTable } from '@/components/new_cms/stc/table';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import Textarea from '@/components/ui/new-cms/Textarea';
import { SingleFileInput } from '@/components/new_cms/stc/input';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { BottomContainer } from '@/components/new_cms/stc/container';
import Button from '@/components/ui/new-cms/Button';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '@/lib/axios';


interface Props {
    meetingDetail: any
}

export default function TableSection({ meetingDetail }: Props) {
    const router = useRouter()
    const searchParams = useSearchParams();
    const meetingNo = searchParams.get('meetingNo')

    const onChangeDropdownLabel = (label: string, currentValue: string, type?: 'kind' | 'section') => {
        if (!type) {
            return `${currentValue !== label ? currentValue : label}`;
        }

        switch (type) {
            case 'kind':
                return CATE_DROPDOWN_ITEMS.find((item) => item.value === currentValue)?.label ?? '';
            case 'section':
                return TYPE_DROPDOWN_ITEMS.find((item) => item.value === currentValue)?.label ?? '';
        }

    };

    const [formData, setFormData] = useState({
        해당위원회: meetingDetail?.korName,
        회의구분: meetingDetail?.meetingKind,
        회의형태: meetingDetail?.meetingSection,
        회의차수: meetingDetail?.meetingChasu,
        회의시작일자: meetingDetail?.meetingSdate ? new Date(meetingDetail?.meetingSdate) : new Date(),
        회의종료일자: meetingDetail?.meetingEdate ? new Date(meetingDetail?.meetingEdate) : new Date(),
        회의시작시간: meetingDetail?.startTime,
        회의종료시간: meetingDetail?.endTime,
        회의장소: meetingDetail?.meetingPlace,
        회의내용: meetingDetail?.meetingContents,
    });

    function onChangeFormData(key: string, value: any) {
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

    // meetingKind
    const CATE_DROPDOWN_ITEMS = [{
        label: '정기회의',
        value: '1',
    }, {
        label: '임시회의',
        value: '2',
    }, {
        label: 'Workshop',
        value: '3',
    }, {
        label: '임시+Workshop',
        value: '4',
    }, {
        label: '정기+Workshop',
        value: '5',
    }];

    const TYPE_DROPDOWN_ITEMS = [{
        label: '대면회의',
        value: '1',
    }, {
        label: '서면회의',
        value: '2',
    }, {
        label: '원격영상회의',
        value: '3',
    }];


    const table_data = [
        {
            title: { width: `w-[210px]`, title: `해당위원회` },
            content: (
                <Dropdown
                    label={onChangeDropdownLabel('선택', formData.해당위원회)}
                    items={ORG_DROPDOWN_ITEMS}
                    currentValue={formData.해당위원회}
                    onChangeValue={(value) => onChangeFormData('해당위원회', value)}
                    className="max-w-[492px]"
                />
            ),
        },
        {
            title: { width: `w-[210px]`, title: `회의구분` },
            content: (
                <Dropdown
                    label={onChangeDropdownLabel('선택', formData.회의구분, 'kind')}
                    items={CATE_DROPDOWN_ITEMS.map((item) => item.label)}
                    currentValue={CATE_DROPDOWN_ITEMS.find((item) => item.value === formData.회의구분)?.label ?? ''}
                    onChangeValue={(value) => onChangeFormData('회의구분', CATE_DROPDOWN_ITEMS.find((item) => item.label === value)?.value ?? '')}
                    className="max-w-[492px]"
                />
            ),
        },
        {
            title: { width: `w-[210px]`, title: `회의형태` },
            content: (
                <Dropdown
                    label={onChangeDropdownLabel('선택', formData.회의형태, 'section')}
                    items={TYPE_DROPDOWN_ITEMS.map((item) => item.label)}
                    currentValue={TYPE_DROPDOWN_ITEMS.find((item) => item.value === formData.회의형태)?.label ?? ''}
                    onChangeValue={(value) => onChangeFormData('회의형태', TYPE_DROPDOWN_ITEMS.find((item) => item.label === value)?.value ?? '')}
                    className="max-w-[492px]"
                />
            ),
        },
        {
            title: { width: `w-[210px]`, title: `회의차수` },
            content: <Input name="회의차수" className="w-[492px]" value={formData.회의차수} onChange={(e) => onChangeFormData('회의차수', e.currentTarget.value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `회의시작일자` },
            content: <FormInputCalendar name="회의시작일자" defaultValue={formData.회의시작일자?.toString()} onChange={(value) => onChangeFormData('회의시작일자', value)} width="w-[492px]" />,
        },
        {
            title: { width: `w-[210px]`, title: `회의종료일자` },
            content: <FormInputCalendar name="회의종료일자" defaultValue={formData.회의종료일자?.toString()} onChange={(value) => onChangeFormData('회의종료일자', value)} width="w-[492px]" />,
        },
        {
            title: { width: `w-[210px]`, title: `회의시작시간` },
            content: <Input name="회의시작시간" className="w-[492px]" value={formData.회의시작시간} onChange={(e) => onChangeFormData('회의시작시간', e.currentTarget.value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `회의종료시간` },
            content: <Input name="회의종료시간" className="w-[492px]" value={formData.회의종료시간} onChange={(e) => onChangeFormData('회의종료시간', e.currentTarget.value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `회의장소` },
            content: <Input name="회의장소" className="w-[492px]" value={formData.회의장소} onChange={(e) => onChangeFormData('회의장소', e.currentTarget.value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `회의내용` },
            content: <Textarea className="h-[110px] w-[492px]" name="회의내용" value={formData.회의내용} onChange={(e) => onChangeFormData('회의내용', e.currentTarget.value)} />,
        },
        {
            title: { width: `w-[210px]`, title: `파일첨부` },
            content: <SingleFileInput height="h-[44px]" />,
        },
    ];


    const queryClient = useQueryClient();

    const { mutateAsync: updateMeeting } = useMutation({
        mutationFn: async (data) => {
            const url = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/meeting/update`
            const response = await axios.post(url, data)
            return response.data;
        }
    })

    const { mutateAsync: deleteMeeting } = useMutation({
        mutationFn: async () => {
            const url = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/meeting/delete`
            const response = await axios.post(url, {
                meetingNo
            })
            return response.data;
        }
    })


    async function refetch() {
        await queryClient.invalidateQueries({
            queryKey: ['standard', 'meeting', 'list']
        })
    }

    function onClickBackButton() {
        router.push('/stc/committeeMeeting/registerMeetingSchedule');
    }

    async function onClickRegisterButton() {
        if (window.confirm('수정하시겠습니까?')) {
            try {
                await updateMeeting({
                    ...meetingDetail,
                    "meetingSdate": formData.회의시작시간,
                    "meetingEdate": formData.회의종료일자,
                    "meetingKind": Number(formData.회의구분),
                    "meetingChasu": formData.회의차수,
                    "meetingSection": Number(formData.회의형태),
                    "meetingContents": formData.회의내용,
                    // "modDate": "2023-11-15",
                    // "modName": "홍길동",
                    "startTime": formData.회의시작시간,
                    "endTime": formData.회의종료시간,
                    // "meetingStime": "14:00",
                    "meetingPlace": formData.회의장소,
                    // "leader": "김리더",
                    // "lpeCode": "LPE001"
                });
                await refetch();
                alert('수정되었습니다.')
                router.push('/stc/committeeMeeting/registerMeetingSchedule');
            } catch (error) {
                alert('회의 일정 수정정 실패했습니다.')

            }
        }
    }

    async function onClickDeleteButton() {
        if (window.confirm('삭제하시겠습니까?')) {
            try {
                await deleteMeeting();
                await refetch();
                alert('삭제제되었습니다.');
                router.push('/stc/committeeMeeting/registerMeetingSchedule');

            } catch (error) {
                alert('회의 일정 삭제에 실패했습니다.')
            }
        }
    }

    return (
        <>
            <TitleLeftTable data={table_data} variant="gray" className="border-t-[1px] border-t-[#131416]" />
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,
                    mt: `mt-0`,
                    left: (
                        <Button width="w-[120px]" variant="default" onClick={onClickBackButton} fontWeight="bold">
                            뒤로
                        </Button>
                    ),
                    right: (
                        <>
                            {' '}
                            <Button width="w-[120px]" variant="red" onClick={onClickDeleteButton} fontWeight="bold">
                                삭제
                            </Button>
                            <Button width="w-[120px]" variant="navy" onClick={onClickRegisterButton} fontWeight="bold">
                                수정
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
}
