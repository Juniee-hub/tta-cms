'use client';

import LoadingDialog from '@/components/common/form/Loading';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormField from '@/components/new_cms/common/form/FormField';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import Textarea from '@/components/ui/new-cms/Textarea';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message, Select } from 'antd';
import dayjs from 'dayjs';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { Controller, SubmitHandler, useFieldArray, useForm } from 'react-hook-form';
import { z } from 'zod';

interface Props {
    children: React.ReactNode;
}

const FormValuesSchema = z.object({
    // 기본
    title: z.string(),
    place: z.string(),
    content: z.string(),

    // 날짜/시간
    startDate: z.date().nullable(),
    endDate: z.date().nullable(),
    startDateHour: z.string(),
    startDateMinute: z.string(),
    endDateHour: z.string(),
    endDateMinute: z.string(),
    sameDayMeeting: z.boolean(),
    timeUndecided: z.boolean(),

    // 포럼 목록
    forums: z.array(
        z.object({
            name: z.string(),
        })
    ),
});

type FormValues = z.infer<typeof FormValuesSchema>;

const DATE_HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const DATE_MINUTE_OPTIONS = ['00', '30'];
const FORUM_LIST_OPTIONS = ['포럼 목록1', '포럼 목록2', '포럼 목록3'];

const FormSection = ({ children }: Props) => {
    const [messageApi, contextHolder] = message.useMessage();
    const usePath = usePathname();
    const meetingId = usePath?.split('/').slice(-1)[0];
    const router = useRouter();
    const queryClient = useQueryClient();
    const [deleteForum, setDeleteForum] = useState<any>([]);
    const [endCalKey, setEndCalKey] = useState(0);

    // RHF
    const {
        control,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
        reset,
    } = useForm<FormValues>({
        defaultValues: {
            title: '',
            place: '',
            content: '',

            startDate: null,
            endDate: null,
            startDateHour: '00',
            startDateMinute: '00',
            endDateHour: '00',
            endDateMinute: '00',
            sameDayMeeting: false,
            timeUndecided: false,

            forums: [{ name: '' }], // 첫 행 미리 생성 → 처음부터 SearchDropdown 노출
        },
    });

    // 동적 배열: 포럼 목록
    const { fields, append, remove, update } = useFieldArray({
        control,
        name: 'forums',
    });

    // 혹시 외부 defaultValues 영향 등으로 비어 시작할 경우 보정
    useEffect(() => {
        if (fields.length === 0) append({ name: '' });
    }, [fields.length, append]);

    // create/update에 따른 enable
    const dataFetchEnable = !!meetingId && !isNaN(Number(meetingId));
    const { data: rawData } = useQuery({
        queryKey: ['meeting', 'detail', meetingId],
        // NOTE: 예시 코드에 delete 호출이 있었는데 상세 조회 API로 가정
        queryFn: async () => {
            const response = await axios.get(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/meetings/${meetingId}`);
            return response.data.data;
        },
        enabled: dataFetchEnable,
    });

    // ====== 동기화 로직 ======
    // 2) rawData 기반 초기화
    useEffect(() => {
        if (!rawData) return;

        // ---- 날짜/시간 파싱 유틸 ----
        const parseDate = (v?: string | null) => {
            if (!v) return null;
            // 다양한 포맷 대응: "YYYY-MM-DD HH:mm", "YYYY.MM.DD HH:mm", "YYYY-MM-DD"
            const d = dayjs(v, ['YYYY-MM-DD HH:mm', 'YYYY.MM.DD HH:mm', 'YYYY-MM-DD', 'YYYY.MM.DD'], true);
            return d.isValid() ? d.toDate() : null;
        };
        const getHH = (v?: string | null) => {
            const d = parseDate(v);
            return d ? dayjs(d).format('HH') : '00';
        };
        const getMM = (v?: string | null) => {
            const d = parseDate(v);
            return d ? dayjs(d).format('mm') : '00';
        };

        // ---- 포럼 리스트 파싱 ----
        // rawData.forumList의 형태를 유연 대응: ['A','B'] or [{codeName:'A'}, {forumName:'B'}] 등
        const parsedForums: { name: string }[] = Array.isArray(rawData.forumList)
            ? rawData.forumList
                  .map((it: any) => {
                      if (typeof it === 'string') return { name: it };
                      if (typeof it?.codeName === 'string') return { name: it.codeName };
                      if (typeof it?.forumName === 'string') return { name: it.forumName };
                      if (typeof it?.name === 'string') return { name: it.name };
                      return null;
                  })
                  .filter(Boolean)
            : [];

        // 최소 1행 보장
        const forums = parsedForums.length > 0 ? parsedForums : [{ name: '' }];

        // ---- sameDay/timeUndecided 파싱 ----
        const sameDay = rawData.sameDayMeeting === 'Y' || rawData.sameDayMeeting === true;
        const timeUndecided = rawData.timeUndecided === 'Y' || rawData.timeUndecided === true;

        // ---- 값 세팅 ----
        const start = parseDate(rawData.startDate);
        // sameDay이면 endDate는 start와 동일하게 세팅(백엔드가 내려준 endDate가 없을 수도 있음)
        const end = sameDay ? start : parseDate(rawData.endDate);

        reset({
            title: rawData.title ?? '',
            place: rawData.meetingPlace ?? rawData.place ?? '',
            content: rawData.summary ?? rawData.content ?? '',

            startDate: start,
            endDate: end,
            startDateHour: getHH(rawData.startDate),
            startDateMinute: getMM(rawData.startDate),
            endDateHour: getHH(rawData.endDate),
            endDateMinute: getMM(rawData.endDate),

            sameDayMeeting: sameDay,
            timeUndecided: timeUndecided,

            forums,
        });

        // 시간미정이면 시작 시간을 00:00으로 강제
        if (timeUndecided) {
            setValue('startDateHour', '00', { shouldDirty: false });
            setValue('startDateMinute', '00', { shouldDirty: false });
        }
    }, [rawData, reset, setValue]);

    // 날짜 + 시분을 합쳐 dayjs로 만들기
    const toDateTime = (date?: Date | null, hh?: string, mm?: string) => {
        if (!date) return null;
        const H = hh ?? '00';
        const M = mm ?? '00';
        return dayjs(date).hour(Number(H)).minute(Number(M)).second(0).millisecond(0);
    };

    const sameDay = watch('sameDayMeeting');
    const timeUndecided = watch('timeUndecided');
    const startDate = watch('startDate');
    const startDateW = watch('startDate');
    const startHourW = watch('startDateHour');
    const startMinW = watch('startDateMinute');

    const endDateW = watch('endDate');
    const endHourW = watch('endDateHour');
    const endMinW = watch('endDateMinute');

    // 당일회의 체크 시: endDate = startDate, 해제 시 그대로 둠
    useEffect(() => {
        if (sameDay) {
            if (startDate) setValue('endDate', startDate, { shouldDirty: true });
        }
    }, [sameDay, startDate, setValue]);

    // 시간미정 체크 시 시작 시간 00:00으로 고정
    useEffect(() => {
        if (timeUndecided) {
            setValue('startDateHour', '00', { shouldDirty: true });
            setValue('startDateMinute', '00', { shouldDirty: true });
        }
    }, [timeUndecided, setValue]);

    // 종료일이 시작일보다 작지않게
    useEffect(() => {
        const startDT = toDateTime(startDateW, startHourW, startMinW);
        const endDT = toDateTime(endDateW, endHourW, endMinW);
        if (startDT && endDT && endDT.isBefore(startDT)) {
            setValue('endDate', startDateW, { shouldDirty: true });
            setValue('endDateHour', startHourW, { shouldDirty: true });
            setValue('endDateMinute', startMinW, { shouldDirty: true });
            setEndCalKey((k) => k + 1); // 종료 캘린더 표시 복구
        }
    }, [startDateW, startHourW, startMinW, endDateW, endHourW, endMinW, setValue]);

    const { data: filterData, isLoading: filterIsLoading } = useQuery({
        queryKey: ['meeting', 'filter'],
        queryFn: async () => {
            const response = await axios(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/meetings/form/forum-filters`);
            return await response.data.data;
        },
        staleTime: 1000 * 60 * 60 * 24, // 24시간
        gcTime: 1000 * 60 * 60 * 24 * 7, // 7일
    });

    // ====== 삭제 ======
    const handleDelete = async () => {
        if (!meetingId) return;

        try {
            messageApi.open({ type: 'loading', content: '삭제중입니다...', duration: 0, key: 'msg' });
            await axios.post(`${process.env.NEXT_PUBLIC_PORTAL_API_URL}/meetings/delete-meeting/${meetingId}`);

            messageApi.open({
                type: 'success',
                content: '삭제가 완료되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['meeting']);
                    router.back();
                },
            });
        } catch (error) {
            console.error(error);
            messageApi.open({ type: 'error', content: '삭제 중 오류가 발생했습니다.', key: 'msg' });
        }
    };

    // ====== 제출 ======
    const onSubmit: SubmitHandler<FormValues> = async (values, event) => {
        // 필요한 포맷으로 매핑 예시
        const payload = {
            title: values.title,
            meetingPlace: values.place,
            summary: values.content,
            startDate: values.startDate ? `${dayjs(values.startDate).format('YYYY-MM-DD')}T${values.startDateHour}:${values.startDateMinute}` : null,
            endDate: values.endDate ? `${dayjs(values.endDate).format('YYYY-MM-DD')}T${values.endDateHour}:${values.endDateMinute}` : null,
            sameDayMeeting: values.sameDayMeeting ? 'Y' : 'N',
            timeUndecided: values.timeUndecided ? 'Y' : 'N',
            forumList: values.forums.map((f) => f.name),
            ...(dataFetchEnable && { stdScheduleId: Number(meetingId) }),
            ...(dataFetchEnable && { deletedForumList: [...deleteForum] }),
        };

        console.log('submit payload:', payload);

        messageApi.open({ type: 'loading', content: '처리중입니다.', duration: 0, key: 'msg' });
        try {
            const apiUrl = `${process.env.NEXT_PUBLIC_PORTAL_API_URL}/meetings/${dataFetchEnable ? 'update-meeting' : 'create-meeting'}`;
            await axios.post(apiUrl, payload);

            messageApi.open({
                type: 'success',
                content: '성공적으로 적용되었습니다.',
                key: 'msg',
                duration: 1,
                onClose: () => {
                    // @ts-ignore
                    queryClient.invalidateQueries(['meeting']);
                    router.back();
                },
            });
        } catch (e) {
            console.error(e);
            messageApi.open({ type: 'error', content: '에러. 다시 시도해주세요.', key: 'msg' });
        }
    };

    if (filterIsLoading || !filterData)
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" id="release-form" onSubmit={handleSubmit(onSubmit)}>
            {contextHolder}

            {/* 회의명 */}
            <FormField label="회의명" isRequired>
                <Controller name="title" control={control} rules={{ required: '필수 값 입니다.' }} render={({ field }) => <Input {...field} name="title" />} />
                {errors.title && <span className="flex w-52 items-center px-4 text-sm text-red-500">{errors.title.message}</span>}
            </FormField>

            {/* 회의기간 */}
            <FormField label="회의기간" isRequired>
                <div className="flex w-full flex-col gap-3">
                    {/* 시작일시 */}
                    <FormSubField title="시작일시" hasBorder isRequired>
                        <Controller
                            name="startDate"
                            control={control}
                            rules={{ required: '회의 시작일은 필수 값 입니다.' }}
                            render={({ field: { value, onChange } }) => (
                                <InputCalendar name="startDate" width="w-[340px]" defaultValue={value ? dayjs(value).format('YYYY.MM.DD') : undefined} onChange={(date: Date) => onChange(date)} />
                            )}
                        />
                        <Controller
                            name="startDateHour"
                            control={control}
                            render={({ field: { value, onChange } }) => <Dropdown label={value} items={DATE_HOUR_OPTIONS} currentValue={value} width="w-[200px]" onChangeValue={onChange} />}
                        />
                        시
                        <Controller
                            name="startDateMinute"
                            control={control}
                            render={({ field: { value, onChange } }) => <Dropdown label={value} items={DATE_MINUTE_OPTIONS} currentValue={value} width="w-[200px]" onChangeValue={onChange} />}
                        />
                        분
                        <div className="flex gap-6 pl-8">
                            <Controller
                                name="sameDayMeeting"
                                control={control}
                                render={({ field: { value, onChange } }) => <CheckBox id="sameDayMeeting" content="당일회의" isSelected={!!value} onChange={() => onChange(!value)} />}
                            />
                            <Controller
                                name="timeUndecided"
                                control={control}
                                render={({ field: { value, onChange } }) => <CheckBox id="timeUndecided" content="시간미정" isSelected={!!value} onChange={() => onChange(!value)} />}
                            />
                        </div>
                        {errors.startDate && <span className="flex w-52 items-center px-4 text-sm text-red-500">{errors.startDate.message}</span>}
                    </FormSubField>

                    {/* 종료일시 */}
                    <FormSubField title="종료일시">
                        <Controller
                            name="endDate"
                            control={control}
                            render={({ field: { value, onChange } }) => (
                                <InputCalendar
                                    key={endCalKey}
                                    name="endDate"
                                    width="w-[340px]"
                                    defaultValue={value ? dayjs(value).format('YYYY.MM.DD') : undefined}
                                    onChange={(pickedDate: Date) => {
                                        // 후보 종료 시각(선택된 종료 시/분과 합침)
                                        const nextEndDT = toDateTime(pickedDate, endHourW, endMinW);
                                        const startDT = toDateTime(startDateW, startHourW, startMinW);

                                        if (startDT && nextEndDT && nextEndDT.isBefore(startDT)) {
                                            messageApi.open({ type: 'warning', content: '종료일시는 시작일시와 같거나 이후여야 합니다.' });
                                            setEndCalKey((k) => k + 1); // 표시 복구
                                            return;
                                        }
                                        onChange(pickedDate);
                                    }}
                                />
                            )}
                        />
                        <Controller
                            name="endDateHour"
                            control={control}
                            render={({ field: { value, onChange } }) => (
                                <Dropdown
                                    label={value}
                                    items={DATE_HOUR_OPTIONS}
                                    currentValue={value}
                                    width="w-[200px]"
                                    onChangeValue={(nextHour) => {
                                        const nextEndDT = toDateTime(endDateW, nextHour, endMinW);
                                        const startDT = toDateTime(startDateW, startHourW, startMinW);
                                        if (startDT && nextEndDT && nextEndDT.isBefore(startDT)) {
                                            messageApi.open({ type: 'warning', content: '종료일시는 시작일시와 같거나 이후여야 합니다.' });
                                            return; // 차단
                                        }
                                        onChange(nextHour);
                                    }}
                                />
                            )}
                        />
                        시
                        <Controller
                            name="endDateMinute"
                            control={control}
                            render={({ field: { value, onChange } }) => (
                                <Dropdown
                                    label={value}
                                    items={DATE_MINUTE_OPTIONS}
                                    currentValue={value}
                                    width="w-[200px]"
                                    onChangeValue={(nextMin) => {
                                        const nextEndDT = toDateTime(endDateW, endHourW, nextMin);
                                        const startDT = toDateTime(startDateW, startHourW, startMinW);
                                        if (startDT && nextEndDT && nextEndDT.isBefore(startDT)) {
                                            messageApi.open({ type: 'warning', content: '종료일시는 시작일시와 같거나 이후여야 합니다.' });
                                            return; // 차단
                                        }
                                        onChange(nextMin);
                                    }}
                                />
                            )}
                        />
                        분
                    </FormSubField>
                </div>
            </FormField>

            {/* 회의장소 */}
            <FormField label="회의장소" isRequired>
                <Controller name="place" control={control} rules={{ required: '필수 값 입니다.' }} render={({ field }) => <Input {...field} name="place" />} />
            </FormField>

            {/* 내용 */}
            <FormField label="내용" isRequired>
                <Controller name="content" control={control} rules={{ required: '필수 값 입니다.' }} render={({ field }) => <Textarea {...field} name="content" height="h-[210px]" />} />
            </FormField>

            {/* 포럼목록 */}
            <FormField label="포럼목록">
                <div className="flex w-full flex-col gap-3">
                    {fields.map((f, index) => {
                        const path = `forums.${index}.name` as const;
                        const forums = watch('forums') || [];

                        // 전체 옵션 구성 (filterData.forumList -> {value,label})
                        const allOptions = (filterData?.forumList || []).map((it: any) => (typeof it === 'string' ? { value: it, label: it } : { value: it.codeName, label: it.codeName }));

                        // 현재 행을 제외한 선택값 집합
                        const selected = new Set(forums.map((row: { name: string }, i: number) => (i === index ? null : row?.name)).filter(Boolean));

                        // 중복 제거된 옵션 (현재 행에서만 선택되지 않은 것들)
                        const options = allOptions.filter((opt) => !selected.has(opt.value));

                        return (
                            <div key={f.id} className="flex w-full flex-col gap-3">
                                <FormSubField hasBorder>
                                    <Image src="/cms/assets/newIcon/activeForum.svg" alt="active_forum" width={16} height={16} />

                                    <Controller
                                        name={path}
                                        control={control}
                                        rules={{
                                            validate: (v) => (v && v !== '선택') || '포럼을 선택하세요.',
                                        }}
                                        render={({ field, fieldState }) => (
                                            <div className="flex items-center gap-2">
                                                <Select
                                                    className="h-10 w-[470px]"
                                                    placeholder="포럼을 선택하세요"
                                                    value={field.value || undefined}
                                                    onChange={field.onChange}
                                                    allowClear
                                                    showSearch
                                                    options={options}
                                                    optionFilterProp="label"
                                                    // 라벨/값 모두 검색되게
                                                    filterOption={(input, option) =>
                                                        (option?.label ?? '').toString().toLowerCase().includes(input.toLowerCase()) ||
                                                        (option?.value ?? '').toString().toLowerCase().includes(input.toLowerCase())
                                                    }
                                                />
                                                {fieldState.error && <span className="text-sm text-red-500">{fieldState.error.message}</span>}
                                            </div>
                                        )}
                                    />

                                    {index === 0 ? (
                                        <Button type="button" width="w-[64px]" variant="deepBlue" fontWeight="bold" onClick={() => append({ name: '' })}>
                                            추가
                                        </Button>
                                    ) : (
                                        <Button
                                            type="button"
                                            width="w-[64px]"
                                            variant="allRed"
                                            fontWeight="bold"
                                            onClick={() => {
                                                setDeleteForum((prev) => [...prev, watch('forums')[index].name]);
                                                remove(index);
                                            }}
                                        >
                                            삭제
                                        </Button>
                                    )}
                                </FormSubField>
                            </div>
                        );
                    })}
                </div>
            </FormField>

            {children && React.isValidElement(children)
                ? React.cloneElement(children, {
                      // @ts-ignore
                      onDelete: handleDelete,
                  })
                : children}
        </form>
    );
};

export default FormSection;
