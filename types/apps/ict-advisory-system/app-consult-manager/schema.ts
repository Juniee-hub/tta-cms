import { z } from 'zod';

export const CreateCmsScheduleSchema = z.object({
    cnsutId: z
        .number()
        .min(1, '자문ID값은 필수 입력값입니다')
        .refine((val) => val !== null, { message: '자문ID값을 입력해주세요.' }),

    title: z.string().min(1, '자문주제에 대한 값은 필수 입력값입니다').max(300, '자문주제는 300자를 초과할 수 없습니다'),

    stdScheduleStart: z.string().min(1, '자문일정에 대한 값은 필수 입력값입니다'),

    startTime: z
        .string()
        .min(1, '시작시간에 대한 값은 필수 입력값입니다')
        .max(6, '시작시간은 6자를 초과할 수 없습니다'),
        // .refine((val) => val !== '00:00', { message: '시작시간을 선택해주세요.' }),

    endTime: z
        .string()
        .min(1, '종료시간에 대한 값은 필수 입력값입니다')
        .max(6, '종료시간은 6자를 초과할 수 없습니다'),
        // .refine((val) => val !== '00:00', { message: '종료시간을 선택해주세요.' }),

    launchFlag: z.string().min(1, '점심시간 포함여부는 필수 입력값입니다'),

    place: z.string().min(1, '장소는 필수 입력값입니다').max(300, '장소는 300자를 초과할 수 없습니다'),

    expertId: z.number().min(1, '전문가는 필수 입력값입니다').max(9223372036854775807, '전문가는 필수 입력값입니다'),

    cnsutFee: z.number(),

    type: z.number().min(1, '자문방법은 필수 입력값입니다'),
});

export const UpdateCmsCnsutStatusSchema = z.object({
    cnsutId: z
        .number()
        .min(1, '자문ID값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '자문ID값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '자문ID값은 필수 입력 항목입니다.' }),

    status: z
        .number()
        .min(1, '신청상태값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '신청상태값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '신청상태값은 필수 입력 항목입니다.' }),

    rejctReason: z.string().max(300, '사유는 300자를 초과할 수 없습니다').optional(),
});

export const CreateCnsutMngSchema = z.object({
    cate: z.preprocess((val) => Number(val), z.number().min(1, '자문구분값은 필수 선택값입니다.').max(9223372036854775807, '자문구분값은 필수 선택값입니다.')),

    adminId: z.string().min(1, '관리자는 필수 항목입니다').max(100, '관리자ID값은 100자를 초과할 수 없습니다'),

    adminNotes: z.string().optional(),

    cnsutId: z
        .number()
        .min(1, '자문ID값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '자문ID값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '자문ID값은 필수 입력값입니다.' }),

    approvalDate: z.string().min(1, '승인일은 필수 항목입니다'),
});

export const GetCmsCnsutScheduleUnitSchema = z.object({
    scheduleId: z
        .number()
        .min(1, '일정ID값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '일정ID값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '일정ID값은 필수 입력입니다.' }),

    progressStatus: z
        .number()
        .min(1, '진행 상태값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '진행 상태값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '진행 상태값은 필수 입력입니다.' }),
});

export type CreateCmsScheduleType = z.infer<typeof CreateCmsScheduleSchema>;
export type UpdateCmsCnsutStatusType = z.infer<typeof UpdateCmsCnsutStatusSchema>;
export type CreateCnsutMngType = z.infer<typeof CreateCnsutMngSchema>;
export type GetCmsCnsutScheduleUnitType = z.infer<typeof GetCmsCnsutScheduleUnitSchema>;

export const CreateCmsScheduleReqDTO = z.object({
    cnsutId: z.number().min(1, '자문ID값은 필수 입력값입니다'),

    title: z.string({
        required_error: '자문주제에 대한 값은 필수 입력값입니다',
    })
        .min(1, '자문주제에 대한 값은 필수 입력값입니다')
        .max(300, '자문주제는 300자를 초과할 수 없습니다'),

    stdScheduleStart: z.string({
        required_error: '자문일정에 대한 값은 필수 입력값입니다',
    }).min(1, '자문일정에 대한 값은 필수 입력값입니다'),

    startTime: z.string({
        required_error: '시작시간에 대한 값은 필수 입력값입니다',
    })
        .min(1, '시작시간에 대한 값은 필수 입력값입니다')
        .max(6, '시작시간은 6자를 초과할 수 없습니다'),

    endTime: z.string({
        required_error: '종료시간에 대한 값은 필수 입력값입니다',
    })
        .min(1, '종료시간에 대한 값은 필수 입력값입니다')
        .max(6, '종료시간은 6자를 초과할 수 없습니다'),

    launchFlag: z.string()
        .min(1, '점심시간 포함여부는 필수 입력값입니다').optional(),

    place: z.string({
        required_error: '장소는 필수 입력값입니다',
    })
        .min(1, '장소는 필수 입력값입니다')
        .max(300, '장소는 300자를 초과할 수 없습니다'),

    expertId: z.number().min(1, '전문가는 필수 입력값입니다').max(9223372036854775807, '전문가는 필수 입력값입니다'),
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

    cnsutFee: z.number(),

    type: z.number().min(1, '자문방법은 필수 입력값입니다'),

    // potShowFlag: z.string().min(1, '표출 여부는 필수 입력값입니다'),
});

export const EditApplicationContentSchema = z.object({
    cnsutId: z.number().min(1, '자문ID값은 필수 입력값입니다'),
    applicationTitle: z.string().max(100, '신청목적은 100자 이내로 입력해주세요.'),
    applicationBackground: z.string().max(1000, '자문 신청 배경 및 목적은 1000자 이내로 입력해주세요.'),
    requestDetails: z.string().max(1000, '자문요청사항은 1000자 이내로 입력해주세요.'),
    targetTechStd: z.string().max(1000, '기술/제품/서비스 및 관련 표준은 1000자 이내로 입력해주세요.'),
    ongoingGovProjects: z.string().max(1000, '추진중인 정부사업은 1000자 이내로 입력해주세요.'),
    desiredDateFirst: z.string().min(1, '참석 예정일은 필수 입력값입니다'),
    desiredDateSecond: z.string().min(1, '참석 예정일은 필수 입력값입니다'),
    expectedParticipantsCnt: z.number().min(0, '참석 예정인원은 필수 입력값입니다'),
});

export const EditCnsutExpertsRsltSchema = z.object({
    cnsutId: z.number().min(1, '자문ID값은 필수 입력값입니다'),
    scheduleId: z.number().min(1, '일정ID값은 필수 입력값입니다'),
    title: z.string().max(100, '자문제목은 100자 이내로 입력해주세요.'),
    mainIssue: z.string().max(1000, '주요이슈는 1000자 이내로 입력해주세요.'),
    content: z.string().max(1000, '자문내용은 1000자 이내로 입력해주세요.'),
    
});

export const UpdateCompCnsutRsltSchema = z.object({
    cnsutId: z.number().min(1, '자문ID값은 필수 입력값입니다'),
    scheduleId: z.number().min(1, '일정ID값은 필수 입력값입니다'),
    participantCnt: z.number().min(1, '참석 인원은 필수 입력값입니다'),
    content: z.string().min(1, '자문내용은 필수 입력값입니다'),
    deleteFiles: z.array(z.number()).optional(),
    etcFiles: z.array(z.any()).optional(),
    participantFiles: z.array(z.any()).optional(),
});

export const UpdateExpertsCnsutRsltSchema = z.object({  
    expertRsltId: z.number().min(1, '전문가 자문결과ID값은 필수 입력값입니다'),
    mainIssue: z.string().min(1, '주요이슈는 필수 입력값입니다'),
    etcRslt: z.string().min(1, '기타결과는 필수 입력값입니다'),
    cnsutFee: z.number().min(0, '자문비용은 필수 입력값입니다'),
    content: z.string().min(1, '자문내용은 필수 입력값입니다'),
    deleteFiles: z.array(z.number()).optional(),
    files: z.array(z.any()).optional(),
  
});

export type CreateCmsScheduleReqDTOType = z.infer<typeof CreateCmsScheduleReqDTO>;
export type UpdateCmsScheduleType = z.infer<typeof UpdateCmsScheduleSchema>;
export type EditApplicationContentType = z.infer<typeof EditApplicationContentSchema>;
export type EditCnsutExpertsRsltType = z.infer<typeof EditCnsutExpertsRsltSchema>;
export type UpdateCompCnsutRsltType = z.infer<typeof UpdateCompCnsutRsltSchema>;
export type UpdateExpertsCnsutRsltType = z.infer<typeof UpdateExpertsCnsutRsltSchema>;