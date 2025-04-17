import { z } from 'zod';

export const UpdateCmsScheduleSiteFlagSchema = z.object({
    siteNameEng: z.string().min(1, '사이트 이름은 최소 1자 이상이어야 합니다.').max(255, '사이트 이름은 255자 이하이어야 합니다.'),
    showFlag: z.string()
        .min(1, '표출 여부는 필수 입력 항목입니다')
        .regex(/^[YN]$/, '표출 여부는 Y 또는 N만 가능합니다'),
    potShowFlag: z
        .string()
        .min(1, '포털 표출 여부는 필수 입력값입니다')
        .regex(/^[YN]$/, "포털 표출 여부는 'Y' 또는 'N'만 입력 가능합니다"),
});

export type UpdateCmsScheduleSiteFlagType = z.infer<typeof UpdateCmsScheduleSiteFlagSchema>;

export const CreateCmsStdScheduleSchema = z.object({
    title: z.string({
        required_error: '표준화 행사 일정명은 필수 입력값입니다'
    })
        .min(1, '표준화 행사 일정명은 필수 입력값입니다')
        .max(300, '일정명은 1~300 자만 가능합니다.'),
    siteCodeId: z.number()
        .min(2, '사이트 코드는 2 ~ 3 만 가능합니다')
        .max(3, '사이트 코드는 2 ~ 3 만 가능합니다'),
    potShowFlag: z.string()
        .regex(/^[YN]$/, "포털 표출 여부는 'Y' 또는 'N'만 입력 가능합니다"),
    url: z.string({
        required_error: '외부 링크 URL 은 필수 입력 항목입니다'
    })
        .min(1, '외부 링크 URL 은 필수 입력 항목입니다')
        .max(2000, '외부 링크 URL 은 1 ~ 2000자 까지 가능합니다'),
    startDate: z.string({
        required_error: '시작일은 필수 입력 항목입니다'
    })
        .min(1, '시작일은 필수 입력 항목입니다.')
        .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/, '시작일은 yyyy-MM-ddTHH:mm:ss 형식이어야 합니다'),
    endDate: z.string({
        required_error: '종료일은 필수 입력 항목입니다'
    })
        .min(1, '종료일은 필수 입력 항목입니다.')
        .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/, '종료일은 yyyy-MM-ddTHH:mm:ss 형식이어야 합니다'),
    summary: z.string()
        .max(1300, '요약은 1300자 이하만 가능합니다')
        .optional(),
});

export type CreateCmsStdScheduleType = z.infer<typeof CreateCmsStdScheduleSchema>;

export const UpdateCmsStdScheduleDetailSchema = z.object({
    stdScheduleId: z.number()
        .min(1, '표준화 일정 ID는 1 이상이어야 합니다')
        .max(9223372036854775806, '표준화 일정 ID는 9223372036854775806 이하만 가능합니다.'),
    title: z.string({
        required_error: '표준화 행사 일정명은 필수 입력값입니다'
    })
        .min(1, '표준화 행사 일정명은 필수 입력값입니다')
        .max(300, '일정명은 1~300 자만 가능합니다.'),
    siteCodeId: z.number()
        .min(2, '사이트 코드는 2 ~ 3 만 가능합니다')
        .max(3, '사이트 코드는 2 ~ 3 만 가능합니다'),
    potShowFlag: z.string()
        .regex(/^[YN]$/, "포털 표출 여부는 'Y' 또는 'N'만 입력 가능합니다"),
    url: z.string({
        required_error: '외부 링크 URL은 필수 입력값입니다'
    })
        .min(1, '외부 링크 URL 은 필수 입력 항목입니다')
        .max(2000, '외부 링크 URL 은 1 ~ 2000자 까지 가능합니다'),
    startDate: z.string({
        required_error: '시작일은 필수 입력 항목입니다'
    })
        .min(1, '시작일은 필수 입력 항목입니다.')
        .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/, '시작일은 yyyy-MM-ddTHH:mm:ss 형식이어야 합니다'),
    endDate: z.string({
        required_error: '종료일은 필수 입력 항목입니다'
    })
        .min(1, '종료일은 필수 입력 항목입니다.')
        .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/, '종료일은 yyyy-MM-ddTHH:mm:ss 형식이어야 합니다'),
    summary: z.string()
        .max(1300, '요약은 1300자 이하만 가능합니다')
        .optional(),
});

export type UpdateCmsStdScheduleDetailType = z.infer<typeof UpdateCmsStdScheduleDetailSchema>;

export const UpdateCmsStdScheduleDetail_Nositecode2or3_Schema = z.object({
    stdScheduleId: z.number()
        .min(1, '표준화 일정 ID는 1 이상이어야 합니다')
        .max(9223372036854775806, '표준화 일정 ID는 9223372036854775806 이하만 가능합니다.'),
    potShowFlag: z.string({
        required_error: '포털 표출 여부는 필수입니다.'
    })
        .regex(/^[YN]$/, "포털 표출 여부는 'Y' 또는 'N'만 입력 가능합니다"),
});

export type UpdateCmsStdScheduleDetail_Nositecode2or3_Type = z.infer<typeof UpdateCmsStdScheduleDetail_Nositecode2or3_Schema>;