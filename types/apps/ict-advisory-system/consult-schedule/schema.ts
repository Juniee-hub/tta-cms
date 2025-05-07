import { z } from 'zod';

export const CreateCmsScheduleSchema = z.object({

    // 따로 추가한것
    cnsutId: z.number()
        .min(1, '신청주제는 필수 입력값입니다.')
        .refine(val => val !== null, { message: "신청주제는 필수 입력값입니다." }),

    title: z.string().min(1, '자문주제에 대한 값은 필수 입력값입니다').max(300, '자문주제는 300자를 초과할 수 없습니다'),

    stdScheduleStart: z
        .string()
        .min(1, '자문일정에 대한 값은 필수 입력값입니다')
        .refine((date) => !isNaN(Date.parse(date)), {
            message: '유효한 날짜를 선택하세요',
        }),
    // startTime: z.string().min(1, '시작시간에 대한 값은 필수 입력값입니다').max(6, '시작시간은 6자를 초과할 수 없습니다'),

    // endTime: z.string().min(1, '종료시간에 대한 값은 필수 입력값입니다').max(6, '종료시간은 6자를 초과할 수 없습니다'),

    // launchFlag: z.string().min(1, '점심시간 포함여부는 필수 입력값입니다'),

    place: z.string().min(1, '장소는 필수 입력값입니다').max(300, '장소는 300자를 초과할 수 없습니다'),

    expertId: z.preprocess((val) => (typeof val === 'string' ? Number(val) : val), z.number().min(1, '전문가 ID는 필수 입력값입니다')),
    
    potShowFlag: z
        .string()
        .min(1, '표출 여부는 필수 입력값입니다')
        .refine((val) => val === 'Y' || val === 'N', {message: '표출 여부는 Y 또는 N 값만 허용합니다'}),

    type: z.number().min(1, '자문유형은 필수 입력값입니다'),

    cnsutFee: z.number()
});

export const UpdateCmsScheduleSchema = z.object({

    cnsutId: z.number().min(1, '자문ID값은 필수 입력값입니다'),

    scheduleId: z.number().min(1, '일정ID값은 필수 입력값입니다'),
    
    title: z.string().min(1, '자문주제에 대한 값은 필수 입력값입니다').max(300, '자문주제는 300자를 초과할 수 없습니다'),

    stdScheduleStart: z.string().min(1, '자문일정에 대한 값은 필수 입력값입니다'),

    startTime: z.string().min(1, '시작시간에 대한 값은 필수 입력값입니다').max(6, '시작시간은 6자를 초과할 수 없습니다'),

    endTime: z.string().min(1, '종료시간에 대한 값은 필수 입력값입니다').max(6, '종료시간은 6자를 초과할 수 없습니다'),

    lunchFlag: z.string().min(1, '점심시간 포함여부는 필수 입력값입니다'),

    place: z.string().min(1, '장소는 필수 입력값입니다').max(300, '장소는 300자를 초과할 수 없습니다'),

    expertId: z.number().min(1, '전문가 ID는 필수 입력값입니다'),

    potShowFlag: z.string().min(1, '표출 여부는 필수 입력값입니다'),

    type: z.number().min(1, '자문유형은 필수 입력값입니다'),

    cnsutFee: z.number()
});

export type CreateCmsScheduleType = z.infer<typeof CreateCmsScheduleSchema>;
export type UpdateCmsScheduleType = z.infer<typeof UpdateCmsScheduleSchema>;
